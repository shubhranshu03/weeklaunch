import "server-only";
import { PREMIUM_CAPACITY, PREMIUM_PAY } from "../data";
import { dayLabel } from "../days";
import { sendEmail } from "../email";
import { SITE_URL } from "../site";

// The day before a free launch goes live: one email offering to go live today
// with Premium instead. Sent once per launch by the 15-minute job (autoReview.ts).

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const BRAND = "#7c5cff";
const INK = "#0f172a";
const MUTED = "#64748b";

export async function sendUpgradeOffer({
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
  const first = name.trim().split(/\s+/)[0] || "there";
  const url = `${SITE_URL}/dashboard`;
  const title = `${launch.name} launches tomorrow. Want to go live today?`;
  const perks = [
    "Live today instead of tomorrow",
    "Featured at the top of the home page for 7 days",
    "PREMIUM tag, Visit button and a blue verified tick",
    "Dofollow backlink, no badge needed",
    "Launch analytics: views, clicks and sources",
  ];
  const intro = `your free launch of ${launch.name} goes live tomorrow, ${dayLabel(launch.day)}. If you'd rather not wait, you can upgrade to Premium and go live today. ${spotsLeft} of ${PREMIUM_CAPACITY} Premium spots are left today.`;

  const text = [
    `Hi ${first},`,
    "",
    intro,
    "",
    `Premium ($${PREMIUM_PAY}, one-time):`,
    ...perks.map((p) => `- ${p}`),
    "",
    `Go live today: ${url}`,
    "",
    `Happy with tomorrow? No need to do anything: ${launch.name} launches as planned.`,
    "",
    "The IndieShip team",
  ].join("\n");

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
          <p style="margin:0 0 10px 0;font-size:14px;font-weight:600;color:${INK};">Premium, $${PREMIUM_PAY} one-time</p>
          <ul style="margin:0 0 20px 0;padding:0 0 0 18px;font-size:14px;line-height:22px;color:${INK};">${perks.map((p) => `<li>${escape(p)}</li>`).join("")}</ul>
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 20px 0;"><tr>
            <td style="border-radius:12px;background:${BRAND};"><a href="${url}" style="display:inline-block;padding:13px 22px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:12px;">Go live today for $${PREMIUM_PAY} &rarr;</a></td>
          </tr></table>
          <p style="margin:0;font-size:13px;line-height:20px;color:${MUTED};">Happy with tomorrow? No need to do anything: ${escape(launch.name)} launches as planned.</p>
          <p style="margin:16px 0 0 0;font-size:14px;color:${INK};">The IndieShip team</p>
        </td></tr>
        <tr><td style="padding:20px 8px 0 8px;font-size:12px;line-height:18px;color:#94a3b8;text-align:center;">
          A one-time reminder because you submitted ${escape(launch.name)} to <a href="${SITE_URL}" style="color:#94a3b8;">indieship.app</a>.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  try {
    return await sendEmail({
      to,
      subject: title,
      text,
      html,
      idempotencyKey: `upgrade-offer-${launch.id}`,
    });
  } catch (e) {
    console.error("Upgrade offer email failed:", e);
    return false;
  }
}
