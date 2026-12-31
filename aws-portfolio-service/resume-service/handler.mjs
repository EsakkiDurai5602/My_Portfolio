import { S3Client, GetObjectCommand, HeadObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl as defaultGetSignedUrl } from '@aws-sdk/s3-request-presigner';

const defaultS3Client = new S3Client({});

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
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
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

export function createHandler({
  s3Client = defaultS3Client,
  signUrl = defaultGetSignedUrl,
} = {}) {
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

    if (method && method !== 'GET') {
      return jsonResponse(405, { success: false, message: 'Method not allowed.' }, event);
    }

    const bucket = process.env.RESUME_BUCKET_NAME;
    const key = process.env.RESUME_OBJECT_KEY || 'resume/Esakki_Durai_Resume.pdf';
    const filename = process.env.RESUME_DOWNLOAD_FILENAME || 'Esakki_Durai_Resume.pdf';
    const ttlSeconds = Math.min(
      300,
      Math.max(30, Number(process.env.PRESIGNED_URL_TTL_SECONDS || 60))
    );

    if (!bucket) {
      console.error(JSON.stringify({ event: 'resume_misconfigured', requestId }));
      return jsonResponse(
        500,
        { success: false, message: 'Resume download service is temporarily unavailable.' },
        event
      );
    }

    // Confirm the object exists & is readable before generating a presigned URL
    let head;
    try {
      head = await s3Client.send(
        new HeadObjectCommand({
          Bucket: bucket,
          Key: key,
        })
      );
    } catch (err) {
      const code = err?.$metadata?.httpStatusCode;
      const errName = err?.name || 'S3Error';
      console.warn(
        JSON.stringify({
          event: 'resume_head_failed',
          requestId,
          errorName: errName,
          httpStatus: code || null,
        })
      );

      // Note: With strictly s3:GetObject-only IAM policy (no ListBucket),
      // S3 responds with 403 when the target key does not exist.
      if (errName === 'NotFound' || errName === 'NoSuchKey' || code === 404 || code === 403) {
        return jsonResponse(
          404,
          {
            success: false,
            message:
              'The latest resume PDF is not yet uploaded to secure storage. Please try again later or email esakkidurai5600@gmail.com.',
          },
          event
        );
      }

      return jsonResponse(
        500,
        { success: false, message: 'Unable to access resume storage right now.' },
        event
      );
    }

    try {
      const getCommand = new GetObjectCommand({
        Bucket: bucket,
        Key: key,
        ResponseContentType: 'application/pdf',
        ResponseContentDisposition: `attachment; filename="${filename}"`,
      });

      const downloadUrl = await signUrl(s3Client, getCommand, { expiresIn: ttlSeconds });

      console.info(
        JSON.stringify({
          event: 'resume_presigned_issued',
          requestId,
          ttlSeconds,
          sizeBytes: head?.ContentLength ?? null,
        })
      );

      return jsonResponse(
        200,
        {
          success: true,
          downloadUrl,
          filename,
          contentType: 'application/pdf',
          sizeBytes: head?.ContentLength ?? null,
          expiresInSeconds: ttlSeconds,
        },
        event
      );
    } catch (err) {
      console.error(
        JSON.stringify({
          event: 'resume_presign_failed',
          requestId,
          errorName: err?.name || 'SignError',
        })
      );
      return jsonResponse(
        500,
        { success: false, message: 'Failed to create a secure resume download link.' },
        event
      );
    }
  };
}

export const handler = createHandler();
