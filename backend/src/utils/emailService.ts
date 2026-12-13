import nodemailer from 'nodemailer';

const smtpHost = process.env.SMTP_HOST;
const smtpPort = Number(process.env.SMTP_PORT || 587);
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const smtpFrom = process.env.SMTP_FROM || smtpUser;

const transporter = smtpHost
  ? nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: process.env.SMTP_SECURE === 'true',
      auth: smtpUser && smtpPass ? { user: smtpUser, pass: smtpPass } : undefined,
    })
  : null;

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

export const sendEmail = async ({
  to,
  subject,
  text,
  heading,
}: {
  to: string;
  subject: string;
  text: string;
  heading: string;
}): Promise<void> => {
  if (!transporter || !smtpUser || !smtpPass || !smtpFrom) {
    console.log(`SMTP not configured. Skipped email to ${to}: ${subject}`);
    return;
  }

  try {
    await transporter.sendMail({
      from: smtpFrom,
      to,
      subject,
      text,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e2e8f0;border-radius:12px;padding:24px">
          <h2 style="color:#0f172a;margin-top:0">${escapeHtml(heading)}</h2>
          <p style="color:#334155;line-height:1.6">${escapeHtml(text).replace(/\n/g, '<br>')}</p>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0">
          <p style="color:#64748b;font-size:12px">AI & Data Programme WorkHub</p>
        </div>
      `,
    });
  } catch (error) {
    console.error(`Failed to send email to ${to}:`, error);
  }
};
