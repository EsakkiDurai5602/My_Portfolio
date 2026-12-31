// RFC-friendly email regex supporting '+' subaddressing and modern TLDs (.dev, .cloud, .tech, etc.)
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function stripHeaderInjection(str) {
  return String(str ?? '').replace(/[\r\n\x00-\x1F\x7F]+/g, ' ').trim();
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateContactInput(payload) {
  const errors = {};

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { valid: false, errors: { body: 'Invalid request payload.' }, data: null };
  }

  const name = stripHeaderInjection(payload.name);
  const email = stripHeaderInjection(payload.email).toLowerCase();
  const subject = stripHeaderInjection(payload.subject);
  const message = String(payload.message ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim();

  if (!name) errors.name = 'Full name is required.';
  else if (name.length < 2 || name.length > 80) {
    errors.name = 'Name must be between 2 and 80 characters.';
  }

  if (!email) errors.email = 'Email address is required.';
  else if (email.length > 120 || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!subject) errors.subject = 'Subject is required.';
  else if (subject.length < 3 || subject.length > 120) {
    errors.subject = 'Subject must be between 3 and 120 characters.';
  }

  if (!message) errors.message = 'Message is required.';
  else if (message.length < 10 || message.length > 3000) {
    errors.message = 'Message must be between 10 and 3000 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors, data: null };
  }

  return {
    valid: true,
    errors: {},
    data: { name, email, subject, message },
  };
}

export function isLikelySpam(payload) {
  if (!payload || typeof payload !== 'object') return false;
  // Hidden honeypot field: real users never fill `website`
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return 'honeypot';
  }
  // Optional fast-bot timing heuristic (< 700ms between mount and submit)
  if (typeof payload.elapsedMs === 'number' && payload.elapsedMs >= 0 && payload.elapsedMs < 700) {
    return 'too_fast';
  }
  return false;
}
