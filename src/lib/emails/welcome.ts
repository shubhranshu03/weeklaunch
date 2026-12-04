import "server-only";
import { SITE_URL } from "../site";

// The welcome email a new maker gets a few minutes after signing up.
// Plain tables and inline styles, so it looks the same in Gmail, Outlook and phones.

const BRAND = "#7c5cff";
const INK = "#0f172a";
const MUTED = "#64748b";

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const firstName = (name: string) => name.trim().split(/\s+/)[0] || "there";

const steps = [
  {
    title: "Launch your product",
    text: "Paste your link and we fill in the rest. Free launches get a spot in the queue; Premium launches go live on the day you pick.",
  },
  {
    title: "Add your launch badge",
    text: "Put the IndieShip badge on your site. It shows visitors you launched, and gives you a backlink Google and AI assistants can follow.",
  },
  {
    title: "Upvote and comment",
    text: "Back other makers on the day they launch. The community notices, and returns the favour on yours.",
  },
];

export function welcomeEmail(name: string) {
  const first = firstName(name);
  const submit = `${SITE_URL}/submit`;
  const settings = `${SITE_URL}/settings`;

  const subject = `Welcome to IndieShip, ${first}!`;

  const text = [
    `Hi ${first},`,
    "",
    "Thanks for joining IndieShip, the daily launch platform for indie makers.",
    "Here's how to get the most out of it:",
    "",
    ...steps.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`),
    "",
    `Launch your product: ${submit}`,
    `See today's launches: ${SITE_URL}`,
    "",
    "Questions? Just reply to this email.",
    "",
    "The IndieShip team",
    "",
    `You're getting this because you created an IndieShip account. Email settings: ${settings}`,
  ].join("\n");

  const stepRows = steps
    .map(
      (s, i) => `
          <tr>
            <td valign="top" style="padding:0 14px 18px 0;width:28px;">
              <div style="width:28px;height:28px;border-radius:8px;background:#f4f1ff;color:${BRAND};font-weight:700;font-size:14px;line-height:28px;text-align:center;">${i + 1}</div>
            </td>
            <td valign="top" style="padding:0 0 18px 0;">
              <div style="font-size:15px;font-weight:600;color:${INK};line-height:22px;">${s.title}</div>
              <div style="font-size:14px;color:${MUTED};line-height:21px;margin-top:2px;">${s.text}</div>
            </td>
          </tr>`,
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escape(subject)}</title>
</head>
<body style="margin:0;padding:0;background:#f6f5fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">Your launch page is one link away.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f5fb;">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">
          <tr>
            <td style="padding:0 4px 20px 4px;font-size:20px;font-weight:700;color:${INK};letter-spacing:-0.3px;">
              <span style="display:inline-block;width:26px;height:26px;border-radius:8px;background:${BRAND};vertical-align:middle;margin-right:8px;"></span><span style="vertical-align:middle;">IndieShip</span>
            </td>
          </tr>
          <tr>
            <td style="background:#ffffff;border:1px solid #e9e6f5;border-radius:20px;padding:32px 28px;">
              <h1 style="margin:0 0 8px 0;font-size:24px;line-height:30px;color:${INK};font-weight:700;letter-spacing:-0.4px;">Welcome aboard, ${escape(first)}!</h1>
              <p style="margin:0 0 24px 0;font-size:15px;line-height:23px;color:${MUTED};">Thanks for joining IndieShip, the daily launch platform for indie makers. Here's how to get the most out of it:</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${stepRows}
              </table>
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 20px 0;">
                <tr>
                  <td style="border-radius:12px;background:${BRAND};">
                    <a href="${submit}" style="display:inline-block;padding:13px 22px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:12px;">Launch your product &rarr;</a>
                  </td>
                </tr>
              </table>
              <p style="margin:0 0 4px 0;font-size:14px;line-height:21px;color:${MUTED};">Or <a href="${SITE_URL}" style="color:${BRAND};text-decoration:none;font-weight:600;">see today's launches</a> first.</p>
              <p style="margin:20px 0 0 0;font-size:14px;line-height:21px;color:${MUTED};">Questions? Just reply to this email.</p>
              <p style="margin:16px 0 0 0;font-size:14px;line-height:21px;color:${INK};">The IndieShip team</p>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 8px 0 8px;font-size:12px;line-height:18px;color:#94a3b8;text-align:center;">
              You're getting this because you created an IndieShip account.<br>
              <a href="${settings}" style="color:#94a3b8;">Email settings</a> &middot; <a href="${SITE_URL}" style="color:#94a3b8;">indieship.app</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, html, text };
}
