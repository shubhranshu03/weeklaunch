import "server-only";
import { directoryPackages } from "../directories";
import { PREMIUM_CAPACITY, PREMIUM_PAY } from "../data";
import { dayLabel } from "../days";
import { sendEmail } from "../email";
import { SITE_URL } from "../site";

// Two one-time offers sent by the 15-minute job (launchOffers.ts):
// - a day after a free launch is submitted: skip the wait with Premium
// - when a live launch gets its first upvote: the directory submission service

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const BRAND = "#7c5cff";
const INK = "#0f172a";
const MUTED = "#64748b";

type Offer = {
  to: string;
  title: string;
  greeting: string;
  intro: string;
  listTitle: string;
  perks: string[];
  cta: string;
  url: string;
  after: string;
  why: string;
  idempotencyKey: string;
};

async function sendOffer(o: Offer) {
  const text = [
    `Hi ${o.greeting},`,
    "",
    o.intro,
    "",
    `${o.listTitle}:`,
    ...o.perks.map((p) => `- ${p}`),
    "",
    `${o.cta}: ${o.url}`,
    "",
    o.after,
    "",
    "The IndieShip team",
    "",
    o.why,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><title>${escape(o.title)}</title></head>
<body style="margin:0;padding:0;background:#f6f5fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f5fb;">
    <tr><td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">
        <tr><td style="padding:0 4px 20px 4px;font-size:20px;font-weight:700;color:${INK};">
          <span style="display:inline-block;width:26px;height:26px;border-radius:8px;background:${BRAND};vertical-align:middle;margin-right:8px;"></span><span style="vertical-align:middle;">IndieShip</span>
        </td></tr>
        <tr><td style="background:#ffffff;border:1px solid #e9e6f5;border-radius:20px;padding:32px 28px;">
          <h1 style="margin:0 0 8px 0;font-size:22px;line-height:28px;color:${INK};font-weight:700;">${escape(o.title)}</h1>
          <p style="margin:0 0 20px 0;font-size:15px;line-height:23px;color:${MUTED};">Hi ${escape(o.greeting)}, ${escape(o.intro)}</p>
          <p style="margin:0 0 10px 0;font-size:14px;font-weight:600;color:${INK};">${escape(o.listTitle)}</p>
          <ul style="margin:0 0 20px 0;padding:0 0 0 18px;font-size:14px;line-height:22px;color:${INK};">${o.perks.map((p) => `<li>${escape(p)}</li>`).join("")}</ul>
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 20px 0;"><tr>
            <td style="border-radius:12px;background:${BRAND};"><a href="${o.url}" style="display:inline-block;padding:13px 22px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:12px;">${escape(o.cta)} &rarr;</a></td>
          </tr></table>
          <p style="margin:0;font-size:13px;line-height:20px;color:${MUTED};">${escape(o.after)}</p>
          <p style="margin:16px 0 0 0;font-size:14px;color:${INK};">The IndieShip team</p>
        </td></tr>
        <tr><td style="padding:20px 8px 0 8px;font-size:12px;line-height:18px;color:#94a3b8;text-align:center;">
          ${escape(o.why)} <a href="${SITE_URL}" style="color:#94a3b8;">indieship.app</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  try {
    return await sendEmail({
      to: o.to,
      subject: o.title,
      text,
      html,
      idempotencyKey: o.idempotencyKey,
    });
  } catch (e) {
    console.error("Launch offer email failed:", e);
    return false;
  }
}

const firstName = (name: string) => name.trim().split(/\s+/)[0] || "there";

// A day after a free launch is submitted, while it still waits for its day
export function sendWaitOffer({
  to,
  name,
  launch,
  spotsLeft,
}: {
  to: string;
  name: string;
  launch: { id: string; name: string; day: number };
  spotsLeft: number;
}) {
  return sendOffer({
    to,
    title: `Skip the wait: put ${launch.name} live today`,
    greeting: firstName(name),
    intro: `${launch.name} is in the free queue and goes live on ${dayLabel(launch.day)}. With Premium it goes live today instead. ${spotsLeft} of ${PREMIUM_CAPACITY} Premium spots are left today.`,
    listTitle: `Premium, $${PREMIUM_PAY} one-time`,
    perks: [
      "Live today, no wait",
      "Featured at the top of the home page for 7 days",
      "PREMIUM tag, Visit button and a blue verified tick",
      "Dofollow backlink, no badge needed",
      "Launch analytics: views, clicks and sources",
    ],
    cta: `Go live today for $${PREMIUM_PAY}`,
    url: `${SITE_URL}/dashboard`,
    after: `Happy to wait? No need to do anything: ${launch.name} launches on ${dayLabel(launch.day)} as planned.`,
    why: `A one-time note because you submitted ${launch.name} to`,
    idempotencyKey: `wait-offer-${launch.id}`,
  });
}

// When a live launch gets its first upvote from someone else
export function sendDirectoryOffer({
  to,
  name,
  launch,
}: {
  to: string;
  name: string;
  launch: { id: string; name: string; slug: string };
}) {
  const [small, , big] = directoryPackages;
  return sendOffer({
    to,
    title: `${launch.name} got its first upvote`,
    greeting: firstName(name),
    intro: `someone just upvoted ${launch.name} on IndieShip (${SITE_URL}/products/${launch.slug}). While people are noticing it, you can get it listed in more places without spending your weekend on forms.`,
    listTitle: "Our directory submission service",
    perks: [
      `${small.count} directories for $${small.price}, up to ${big.count} for $${big.price}`,
      "Submitted by hand, strongest directories first",
      "A report with every live link",
      "Your details are filled in from your launch",
    ],
    cta: "See the packages",
    url: `${SITE_URL}/directory-submission#order`,
    after: "Not for you right now? No need to do anything. Congrats on the upvote!",
    why: `A one-time note because ${launch.name} launched on`,
    idempotencyKey: `directory-offer-${launch.id}`,
  });
}
