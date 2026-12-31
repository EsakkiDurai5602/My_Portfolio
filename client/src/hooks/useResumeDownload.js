import { useCallback, useState } from 'react';
import { fetchResumeDownloadUrl } from '../config/api';

const RESUME_FILENAME = 'Esakki_Durai_Resume.pdf';

export const useResumeDownload = () => {
  const [downloading, setDownloading] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error' | 'info', message: string }

  const triggerDownload = useCallback(async () => {
    if (downloading) return;

    setDownloading(true);
    setStatus(null);

    try {
      const data = await fetchResumeDownloadUrl();
      const targetUrl = data.downloadUrl;
      const filename = data.filename || RESUME_FILENAME;

      // Validate presigned URL strictly uses HTTPS before navigating/triggering download
      const parsed = new URL(targetUrl);
      if (parsed.protocol !== 'https:') {
        throw new Error('Invalid download URL received from the server.');
      }

      const link = document.createElement('a');
      link.href = parsed.toString();
      link.download = filename;
      link.rel = 'noopener noreferrer';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setStatus({
        type: 'success',
        message: 'Resume download started (secure link expires in 60 seconds).',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err.message ||
          'Could not download the resume right now. Please try again in a moment.',
      });
    } finally {
      setDownloading(false);
    }
  }, [downloading]);

  const clearStatus = useCallback(() => setStatus(null), []);

  return { downloading, status, triggerDownload, clearStatus };
};
