import nodemailer from 'nodemailer';

function getMailer() {
  if (!process.env.SMTP_HOST) return null;
  return nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT||587), secure: false, auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined });
}

export async function sendEmail({ to, subject, text, html }) {
  const mailer = getMailer();
  if (!mailer) { console.log('[mock-email]', { to, subject, text }); return { mocked: true }; }
  return mailer.sendMail({ from: process.env.SMTP_FROM || 'noreply@elitenonveg.local', to, subject, text, html });
}

export async function sendWhatsApp({ to, message }) {
  if (process.env.WHATSAPP_PROVIDER !== 'meta' || !process.env.WHATSAPP_TOKEN) { console.log('[mock-whatsapp]', { to, message }); return { mocked: true }; }
  // Implement Meta WhatsApp Cloud API call here with fetch.
  return { mocked: false, todo: 'Integrate Meta WhatsApp Cloud API' };
}

export async function sendSms({ to, message }) {
  if (process.env.SMS_PROVIDER !== 'twilio' || !process.env.SMS_TOKEN) { console.log('[mock-sms]', { to, message }); return { mocked: true }; }
  // Implement Twilio/MSG91 etc.
  return { mocked: false, todo: 'Integrate SMS provider' };
}
