import "server-only";
import { dayLabel } from "../days";
import { EMAIL_REPLY_TO, sendEmail } from "../email";
import { SITE_URL } from "../site";

// Tells the founder a free launch is waiting for review in admin. Goes to
// ORDER_ALERT_EMAIL, or hello@indieship.app (forwarded to the founder's inbox).

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function sendSubmissionAlert(launch: {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  website: string;
  day: number;
  maker: { name: string; email: string | null | undefined };
}) {
  const to = process.env.ORDER_ALERT_EMAIL || EMAIL_REPLY_TO;
  const review = `${SITE_URL}/admin`;
  const page = `${SITE_URL}/products/${launch.slug}`;
  const maker = launch.maker.email
    ? `${launch.maker.name || launch.maker.email} <${launch.maker.email}>`
    : launch.maker.name || "Unknown maker";
  const lines = [
    `${launch.name}: ${launch.tagline}`,
    "",
    `Website: ${launch.website}`,
    `Maker: ${maker}`,
    `Launch day: ${dayLabel(launch.day)} (free queue)`,
    `Page: ${page}`,
    "",
    "It shows on the home page once its badge is verified.",
    "",
    `Approve or reject: ${review}`,
  ];

  try {
    await sendEmail({
      to,
      subject: `New free launch to review: ${launch.name}`,
      text: lines.join("\n"),
      html: `<div style="font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;font-size:14px;line-height:21px;color:#0f172a;">
<p style="margin:0 0 12px 0;font-size:16px;font-weight:600;">New free launch to review: ${escape(launch.name)}</p>
<p style="margin:0;white-space:pre-line;">${escape(lines.slice(0, -1).join("\n"))}</p>
<p style="margin:12px 0 0 0;"><a href="${review}" style="color:#7c5cff;font-weight:600;">Approve or reject in admin</a></p>
</div>`,
      // One email per launch, even if the request is retried
      idempotencyKey: `free-launch-${launch.id}`,
    });
  } catch (e) {
    // An alert that fails must never stop the maker's submission
    console.error("Submission alert failed:", e);
  }
}
