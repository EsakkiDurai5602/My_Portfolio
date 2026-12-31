import crypto from 'node:crypto';
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';
import { isLikelySpam, validateContactInput } from './validation.mjs';
import { buildContactEmail } from './emailTemplate.mjs';

const defaultSesClient = new SESv2Client({});

// Warm-instance in-memory rate limit and duplicate-submission guard
// Complements API Gateway route-level throttling (rate=2 rps, burst=5)
const ipHits = new Map();
const recentFingerprints = new Map();

function getAllowedOrigins() {
  return (process.env.ALLOWED_ORIGINS || 'https://esakkidurai5602.github.io')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
}

function buildHeaders(event) {
  const requestOrigin = event?.headers?.origin || event?.headers?.Origin || '';
  const allowed = getAllowedOrigins();
  const matchedOrigin = allowed.includes(requestOrigin) ? requestOrigin : allowed[0] || '';

  return {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...(matchedOrigin ? { 'Access-Control-Allow-Origin': matchedOrigin } : {}),
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  };
}

function jsonResponse(statusCode, body, event) {
  return {
    statusCode,
    headers: buildHeaders(event),
    body: JSON.stringify(body),
  };
}

function checkRateLimit(clientKey, maxRequests, windowMs, now) {
  const entry = ipHits.get(clientKey);
  if (!entry || now >= entry.resetAt) {
    ipHits.set(clientKey, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (entry.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function isDuplicateSubmission(fingerprint, windowMs, now) {
  const prev = recentFingerprints.get(fingerprint);
  if (prev && now < prev) return true;
  recentFingerprints.set(fingerprint, now + windowMs);
  // Periodically prune expired keys
  if (recentFingerprints.size > 500) {
    for (const [k, exp] of recentFingerprints.entries()) {
      if (now >= exp) recentFingerprints.delete(k);
    }
  }
  return false;
}

export function createHandler({ sesClient = defaultSesClient, nowFn = () => Date.now() } = {}) {
  return async function handler(event) {
    const requestId = event?.requestContext?.requestId || 'local';
    const method = (
      event?.requestContext?.http?.method ||
      event?.httpMethod ||
      ''
    ).toUpperCase();

    if (method === 'OPTIONS') {
      return { statusCode: 204, headers: buildHeaders(event), body: '' };
    }

    if (method && method !== 'POST') {
      return jsonResponse(405, { success: false, message: 'Method not allowed.' }, event);
    }

    // Validate Content-Type header
    const contentType = (
      event?.headers?.['content-type'] ||
      event?.headers?.['Content-Type'] ||
      ''
    ).toLowerCase();
    if (!contentType.includes('application/json')) {
      return jsonResponse(
        415,
        { success: false, message: 'Content-Type must be application/json.' },
        event
      );
    }

    // Enforce strict payload size limit before parsing
    const maxBodyBytes = Number(process.env.MAX_BODY_BYTES || 16384);
    const rawBody = event?.isBase64Encoded
      ? Buffer.from(event.body || '', 'base64').toString('utf8')
      : String(event?.body || '');

    if (Buffer.byteLength(rawBody, 'utf8') > maxBodyBytes) {
      return jsonResponse(
        413,
        { success: false, message: 'Request payload exceeds the maximum allowed size.' },
        event
      );
    }

    let payload;
    try {
      payload = rawBody ? JSON.parse(rawBody) : null;
    } catch {
      return jsonResponse(
        400,
        { success: false, message: 'Malformed JSON request body.' },
        event
      );
    }

    // Honeypot & fast-bot silent drop (never reveals bot detection)
    const spamReason = isLikelySpam(payload);
    if (spamReason) {
      console.info(JSON.stringify({ event: 'contact_spam_dropped', requestId, reason: spamReason }));
      return jsonResponse(
        200,
        {
          success: true,
          message: 'Your message has been submitted successfully. Thank you for contacting me.',
        },
        event
      );
    }

    // Validate & sanitize input server-side
    const { valid, errors, data } = validateContactInput(payload);
    if (!valid) {
      console.info(
        JSON.stringify({
          event: 'contact_validation_failed',
          requestId,
          fields: Object.keys(errors),
        })
      );
      return jsonResponse(
        400,
        {
          success: false,
          message: 'Please correct the highlighted fields and try again.',
          errors,
        },
        event
      );
    }

    // Rate limiting & duplicate-submission guard
    const now = nowFn();
    const sourceIp =
      event?.requestContext?.http?.sourceIp ||
      event?.headers?.['x-forwarded-for']?.split(',')[0]?.trim() ||
      'unknown';
    const maxRequests = Number(process.env.RATE_LIMIT_MAX_REQUESTS || 5);
    const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS || 600000);
    const ipHash = crypto.createHash('sha256').update(sourceIp).digest('hex').slice(0, 12);

    const rate = checkRateLimit(ipHash, maxRequests, windowMs, now);
    if (!rate.allowed) {
      console.warn(JSON.stringify({ event: 'contact_rate_limited', requestId, ipHash }));
      return {
        statusCode: 429,
        headers: {
          ...buildHeaders(event),
          'Retry-After': String(rate.retryAfterSec),
        },
        body: JSON.stringify({
          success: false,
          message: 'Too many requests. Please wait a few minutes before sending another message.',
        }),
      };
    }

    const fingerprint = crypto
      .createHash('sha256')
      .update(`${data.email}|${data.subject}|${data.message}`)
      .digest('hex');

    if (isDuplicateSubmission(fingerprint, windowMs, now)) {
      console.info(JSON.stringify({ event: 'contact_duplicate_blocked', requestId, ipHash }));
      return jsonResponse(
        429,
        {
          success: false,
          message: 'This message was already submitted recently. Please wait before resending.',
        },
        event
      );
    }

    const senderEmail = process.env.SENDER_EMAIL;
    const recipientEmail = process.env.RECIPIENT_EMAIL;
    if (!senderEmail || !recipientEmail) {
      console.error(JSON.stringify({ event: 'contact_misconfigured', requestId }));
      return jsonResponse(
        500,
        { success: false, message: 'Contact service is temporarily unavailable.' },
        event
      );
    }

    const timestampIso = new Date(now).toISOString();
    const { safeSubject, textBody, htmlBody } = buildContactEmail({
      ...data,
      timestampIso,
      source: 'https://esakkidurai5602.github.io/My_Portfolio/',
    });

    try {
      const sesResult = await sesClient.send(
        new SendEmailCommand({
          FromEmailAddress: senderEmail,
          Destination: {
            ToAddresses: [recipientEmail],
          },
          ReplyToAddresses: [data.email],
          Content: {
            Simple: {
              Subject: { Data: safeSubject, Charset: 'UTF-8' },
              Body: {
                Text: { Data: textBody, Charset: 'UTF-8' },
                Html: { Data: htmlBody, Charset: 'UTF-8' },
              },
            },
          },
        })
      );

      // Log operational metadata only — NEVER log private message body contents
      console.info(
        JSON.stringify({
          event: 'contact_ses_accepted',
          requestId,
          ipHash,
          senderDomain: data.email.split('@')[1] || 'unknown',
          messageId: sesResult?.MessageId || null,
        })
      );

      return jsonResponse(
        200,
        {
          success: true,
          message: 'Your message has been submitted successfully. Thank you for contacting me.',
          messageId: sesResult?.MessageId || null,
        },
        event
      );
    } catch (err) {
      // Remove duplicate fingerprint so legitimate users can retry after transient SES error
      recentFingerprints.delete(fingerprint);
      const errName = err?.name || 'SesError';
      console.error(
        JSON.stringify({
          event: 'contact_ses_failed',
          requestId,
          ipHash,
          errorName: errName,
          httpStatus: err?.$metadata?.httpStatusCode || null,
        })
      );

      const isSandboxOrRejection =
        errName === 'MessageRejected' || errName === 'MailFromDomainNotVerifiedException';

      return jsonResponse(
        isSandboxOrRejection ? 502 : 500,
        {
          success: false,
          message: isSandboxOrRejection
            ? 'Email delivery service rejected the request. Please email esakkidurai5600@gmail.com directly.'
            : 'Unable to send your message right now. Please try again later or email directly.',
        },
        event
      );
    }
  };
}

export function resetInMemoryState() {
  ipHits.clear();
  recentFingerprints.clear();
}

export const handler = createHandler();
