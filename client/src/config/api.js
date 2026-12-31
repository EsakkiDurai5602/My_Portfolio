// Public API Gateway HTTP API endpoint configuration.
// Contains zero secrets — AWS IAM credentials remain strictly on the Lambda execution roles.
const DEFAULT_PUBLIC_API_URL = 'https://fnwbfuwwce.execute-api.ap-southeast-2.amazonaws.com';
const rawBaseUrl = (import.meta.env.VITE_PORTFOLIO_API_URL || DEFAULT_PUBLIC_API_URL).trim();

export const PORTFOLIO_API_BASE_URL = rawBaseUrl.replace(/\/+$/, '');
export const CONTACT_API_URL = PORTFOLIO_API_BASE_URL
  ? `${PORTFOLIO_API_BASE_URL}/contact`
  : '';
export const RESUME_API_URL = PORTFOLIO_API_BASE_URL
  ? `${PORTFOLIO_API_BASE_URL}/resume`
  : '';

export const isServerlessConfigured = () => Boolean(PORTFOLIO_API_BASE_URL);

export async function fetchResumeDownloadUrl() {
  if (!RESUME_API_URL) {
    throw new Error('Resume download endpoint is not configured yet.');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(RESUME_API_URL, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      signal: controller.signal,
    });

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json') ? await response.json() : {};

    if (!response.ok || !data.downloadUrl) {
      throw new Error(
        data.message || 'Unable to generate a secure resume download link right now.'
      );
    }

    return data;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Resume service timed out. Please try again.');
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

export async function submitContactMessage(payload) {
  if (!CONTACT_API_URL) {
    throw new Error('Contact service endpoint is not configured yet.');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(CONTACT_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json') ? await response.json() : {};

    if (!response.ok) {
      const error = new Error(
        data.message || 'Unable to submit your message right now. Please try again.'
      );
      error.status = response.status;
      error.fieldErrors = data.errors || null;
      throw error;
    }

    return data;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Request timed out. Please check your connection and retry.');
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}
