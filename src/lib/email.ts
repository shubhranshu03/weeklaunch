import "server-only";

// Sends email through Resend (https://resend.com/docs/api-reference/emails/send-email).
// Needs the RESEND_API_KEY secret; without it nothing is sent.
// Mail goes out from hello@indieship.app, and replies reach the same address
// (Cloudflare Email Routing forwards it to the founder's inbox).

export const EMAIL_FROM = "IndieShip <hello@indieship.app>";
export const EMAIL_REPLY_TO = "hello@indieship.app";

export const emailConfigured = () => Boolean(process.env.RESEND_API_KEY);

export type Email = {
  to: string;
  subject: string;
  html: string;
  text: string;
  // Where answers go, when it isn't our own address
  replyTo?: string;
  // Send later instead of now
  sendAt?: Date;
  // The same key within 24 hours sends only once (e.g. two tabs signing in together)
  idempotencyKey?: string;
};

export async function sendEmail(email: Email): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key || !email.to) return false;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...(email.idempotencyKey && { "Idempotency-Key": email.idempotencyKey }),
    },
    body: JSON.stringify({
      from: EMAIL_FROM,
      to: [email.to],
      reply_to: email.replyTo ?? EMAIL_REPLY_TO,
      subject: email.subject,
      html: email.html,
      text: email.text,
      ...(email.sendAt && { scheduled_at: email.sendAt.toISOString() }),
    }),
  });

  if (!res.ok) {
    console.error(
      `Email to ${email.to.replace(/^(.).*@/, "$1***@")} failed: ${res.status} ${await res.text()}`,
    );
    return false;
  }
  return true;
}
