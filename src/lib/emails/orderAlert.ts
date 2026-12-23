import "server-only";
import type { Payment } from "dodopayments/resources/payments";
import { EMAIL_REPLY_TO, sendEmail } from "../email";
import { SITE_URL } from "../site";

// Tells the founder a customer paid: a launch, a directory package or a
// promotion. Goes to ORDER_ALERT_EMAIL, or hello@indieship.app (forwarded to
// the founder's inbox). Plain text, so it reads well in any inbox.

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function paidAmount(p: Payment) {
  return `${(p.total_amount / 100).toFixed(2)} ${p.currency}`;
}

export async function sendOrderAlert({
  payment,
  what,
  subject,
  lines,
  adminPath,
}: {
  payment: Payment;
  // Instead of "New order paid: …", when the payment needs a look first
  subject?: string;
  // Short name of the order, like "Premium launch: Acme"
  what: string;
  // Details, one per line
  lines: string[];
  // Where the order is handled in admin
  adminPath: string;
}) {
  const to = process.env.ORDER_ALERT_EMAIL || EMAIL_REPLY_TO;
  const customer = payment.customer?.email
    ? `${payment.customer.name || payment.customer.email} <${payment.customer.email}>`
    : "Unknown customer";
  const link = `${SITE_URL}${adminPath}`;
  const body = [
    ...lines,
    "",
    `Paid: ${paidAmount(payment)}`,
    `Customer: ${customer}`,
    `Dodo payment: ${payment.payment_id}`,
    "",
    `Open in admin: ${link}`,
  ];

  try {
    await sendEmail({
      to,
      subject: subject ?? `New order paid: ${what} (${paidAmount(payment)})`,
      text: body.join("\n"),
      html: `<div style="font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;font-size:14px;line-height:21px;color:#0f172a;">
<p style="margin:0 0 12px 0;font-size:16px;font-weight:600;">${escape(subject ?? `New order paid: ${what}`)}</p>
<p style="margin:0;white-space:pre-line;">${escape(body.slice(0, -1).join("\n"))}</p>
<p style="margin:12px 0 0 0;"><a href="${link}" style="color:#7c5cff;font-weight:600;">Open in admin</a></p>
</div>`,
      // The webhook and the return page can both get here: one email per payment
      idempotencyKey: `order-${subject ? "check" : "paid"}-${payment.payment_id}`,
    });
  } catch (e) {
    console.error("Order alert failed:", e);
  }
}

// The customer's own "thanks, here's what happens next" email, sent once per
// payment next to the founder's alert. Dodo sends the receipt separately.
const BRAND = "#7c5cff";
const INK = "#0f172a";
const MUTED = "#64748b";

export async function sendOrderThanks({
  payment,
  title,
  intro,
  steps,
  cta,
}: {
  payment: Payment;
  // Like "Your Premium launch is paid"
  title: string;
  intro: string;
  // What happens next, in order
  steps: string[];
  cta: { label: string; url: string };
}) {
  const to = payment.customer?.email;
  if (!to) return;
  const first =
    (payment.customer?.name ?? "").trim().split(/\s+/)[0] || "there";

  const text = [
    `Hi ${first},`,
    "",
    intro,
    "",
    "What happens next:",
    ...steps.map((s, i) => `${i + 1}. ${s}`),
    "",
    `${cta.label}: ${cta.url}`,
    "",
    `Paid: ${paidAmount(payment)} (Dodo Payments sends your receipt separately)`,
    "Questions? Just reply to this email.",
    "",
    "The IndieShip team",
  ].join("\n");

  const stepRows = steps
    .map(
      (s, i) => `
          <tr>
            <td valign="top" style="padding:0 12px 12px 0;width:24px;">
              <div style="width:24px;height:24px;border-radius:7px;background:#f4f1ff;color:${BRAND};font-weight:700;font-size:13px;line-height:24px;text-align:center;">${i + 1}</div>
            </td>
            <td valign="top" style="padding:2px 0 12px 0;font-size:14px;line-height:21px;color:${INK};">${escape(s)}</td>
          </tr>`,
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><title>${escape(title)}</title></head>
<body style="margin:0;padding:0;background:#f6f5fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f5fb;">
    <tr><td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">
        <tr><td style="padding:0 4px 20px 4px;font-size:20px;font-weight:700;color:${INK};">
          <span style="display:inline-block;width:26px;height:26px;border-radius:8px;background:${BRAND};vertical-align:middle;margin-right:8px;"></span><span style="vertical-align:middle;">IndieShip</span>
        </td></tr>
        <tr><td style="background:#ffffff;border:1px solid #e9e6f5;border-radius:20px;padding:32px 28px;">
          <h1 style="margin:0 0 8px 0;font-size:22px;line-height:28px;color:${INK};font-weight:700;">${escape(title)}</h1>
          <p style="margin:0 0 20px 0;font-size:15px;line-height:23px;color:${MUTED};">Hi ${escape(first)}, ${escape(intro)}</p>
          <p style="margin:0 0 12px 0;font-size:14px;font-weight:600;color:${INK};">What happens next</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${stepRows}
          </table>
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 20px 0;"><tr>
            <td style="border-radius:12px;background:${BRAND};"><a href="${cta.url}" style="display:inline-block;padding:13px 22px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:12px;">${escape(cta.label)} &rarr;</a></td>
          </tr></table>
          <p style="margin:0;font-size:13px;line-height:20px;color:${MUTED};">Paid: ${escape(paidAmount(payment))}. Dodo Payments sends your receipt separately.<br>Questions? Just reply to this email.</p>
          <p style="margin:16px 0 0 0;font-size:14px;color:${INK};">The IndieShip team</p>
        </td></tr>
        <tr><td style="padding:20px 8px 0 8px;font-size:12px;line-height:18px;color:#94a3b8;text-align:center;">
          You're getting this because you paid for an order on <a href="${SITE_URL}" style="color:#94a3b8;">indieship.app</a>.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  try {
    await sendEmail({
      to,
      subject: title,
      text,
      html,
      idempotencyKey: `order-thanks-${payment.payment_id}`,
    });
  } catch (e) {
    console.error("Order thanks email failed:", e);
  }
}
