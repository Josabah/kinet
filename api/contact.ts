import { Resend } from 'resend';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const resend = new Resend(process.env.RESEND_API_KEY);

const PROJECT_TYPE_LABELS: Record<string, string> = {
  'web-application': 'Web application',
  'mobile-app': 'Mobile app',
  'ai-product': 'AI product',
  'internal-tool': 'Internal tool',
  mvp: 'MVP',
  'not-sure': 'Not sure yet',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed.' });
  }

  try {
    const body = typeof req.body === 'object' && req.body !== null ? req.body : {};
    const { _hp } = body as Record<string, unknown>;

    if (_hp) {
      return res.status(400).json({ success: false, message: 'Invalid submission.' });
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const projectType = typeof body.projectType === 'string' ? body.projectType.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const existingWebsiteRaw =
      typeof body.existingWebsite === 'string' ? body.existingWebsite.trim() : '';

    if (name.length < 2 || name.length > 120) {
      return res.status(400).json({ success: false, message: 'Please enter your name.' });
    }

    if (!EMAIL_RE.test(email) || email.length > 254) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }

    if (!projectType || !(projectType in PROJECT_TYPE_LABELS)) {
      return res.status(400).json({ success: false, message: 'Please select a valid project type.' });
    }

    if (!message || message.length > 5000) {
      return res.status(400).json({ success: false, message: 'Please include a short project summary.' });
    }

    const safeWebsite = sanitizeUrl(existingWebsiteRaw);
    const from = process.env.CONTACT_EMAIL_FROM ?? 'contact@kinetsolutions.dev';
    const to = process.env.CONTACT_EMAIL_TO ?? 'contact@kinetsolutions.dev';
    const projectLabel = PROJECT_TYPE_LABELS[projectType];

    const htmlMessage = escapeHtml(message).replace(/\r?\n/g, '<br />');
    const websiteRowHtml = safeWebsite
      ? `<p><strong>Existing website:</strong> <a href="${escapeHtml(safeWebsite)}">${escapeHtml(safeWebsite)}</a></p>`
      : existingWebsiteRaw
        ? `<p><strong>Existing website:</strong> ${escapeHtml(existingWebsiteRaw.slice(0, 300))}</p>`
        : '';

    const textLines = [
      'New contact submission',
      `Name: ${name}`,
      `Email: ${email}`,
      `Building: ${projectLabel}`,
      ...(existingWebsiteRaw ? [`Existing website: ${safeWebsite ?? existingWebsiteRaw.slice(0, 300)}`] : []),
      '',
      'Project:',
      message,
    ];

    await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `New inquiry: ${projectLabel}`,
      text: textLines.join('\n'),
      html: `
        <h2>New contact submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Building:</strong> ${escapeHtml(projectLabel)}</p>
        ${websiteRowHtml}
        <p><strong>Project:</strong></p>
        <p>${htmlMessage}</p>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Contact API error:', error);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong on our end. Please try again later.',
    });
  }
}
