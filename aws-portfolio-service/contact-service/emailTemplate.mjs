import { escapeHtml } from './validation.mjs';

export function buildContactEmail({ name, email, subject, message, timestampIso, source }) {
  const safeSubject = `[Portfolio Contact] ${subject}`;

  const textBody = [
    `New portfolio contact submission`,
    `----------------------------------------`,
    `Name: ${name}`,
    `Email (Reply-To): ${email}`,
    `Subject: ${subject}`,
    `Timestamp (UTC): ${timestampIso}`,
    `Source: ${source}`,
    ``,
    `Message:`,
    message,
    ``,
    `----------------------------------------`,
    `Reply directly to this email to respond to ${name}.`,
  ].join('\n');

  const htmlBody = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f4f8ff;font-family:Inter,Segoe UI,Arial,sans-serif;color:#0b132b;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #dce6f4;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:20px 24px;background:linear-gradient(135deg,#2563eb 0%,#6d28d9 100%);color:#ffffff;">
          <div style="font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;opacity:0.9;">Portfolio Inquiry</div>
          <div style="font-size:20px;font-weight:700;margin-top:4px;">${escapeHtml(subject)}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;background:#f7faff;border:1px solid #e2ecfa;border-radius:12px;">
            <tr>
              <td style="padding:12px 16px;font-size:13px;line-height:1.6;">
                <div><strong>Name:</strong> ${escapeHtml(name)}</div>
                <div><strong>Email (Reply-To):</strong> <a href="mailto:${escapeHtml(email)}" style="color:#2563eb;">${escapeHtml(email)}</a></div>
                <div><strong>Timestamp (UTC):</strong> ${escapeHtml(timestampIso)}</div>
                <div><strong>Source:</strong> ${escapeHtml(source)}</div>
              </td>
            </tr>
          </table>
          <div style="font-size:12px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;color:#64748b;margin-bottom:8px;">Message</div>
          <div style="font-size:15px;line-height:1.65;color:#1e293b;white-space:pre-wrap;">${escapeHtml(message)}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 24px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
          Sent via Esakki Durai Portfolio AWS Serverless Contact Service (API Gateway &rarr; Lambda &rarr; Amazon SES).
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { safeSubject, textBody, htmlBody };
}
