import nodemailer from 'nodemailer';

export interface MailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  attachments?: Array<{ filename: string; content: Buffer; contentType?: string }>;
}

export const isMailerConfigured = () =>
  Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

// Never throws: unconfigured or failed sends return { sent: false } so forms still save.
export async function sendMail(opts: MailOptions): Promise<{ sent: boolean; reason?: string }> {
  if (!isMailerConfigured()) return { sent: false, reason: 'not-configured' };
  try {
    const port = Number(process.env.SMTP_PORT || 465);
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transport.sendMail({
      from: `"US Container Solutions" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      ...opts,
    });
    return { sent: true };
  } catch (err) {
    return { sent: false, reason: err instanceof Error ? err.message : 'send-failed' };
  }
}

export const shopInbox = () => process.env.CONTACT_EMAIL || 'contact@uscontainersolutions.com';
