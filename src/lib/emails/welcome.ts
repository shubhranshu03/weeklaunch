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
    text: "Paste your link and we fill in the rest. Free launches go live 3 days after you submit (approved instantly once our badge is on your site); Premium launches are featured at the top for a week.",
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

// A launch shown at the end of the email, so new makers see what a listing looks like
export type WelcomeProduct = {
  slug: string;
  name: string;
  tagline: string;
  // Two letters and a colour, used when there's no logo image
  glyph: string;
  color: string;
  // Full address of the logo image, if the maker uploaded one
  logoUrl?: string;
};

export function welcomeEmail(name: string, products: WelcomeProduct[] = []) {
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
    ...(products.length
      ? [
          "",
          "Live on IndieShip right now:",
          ...products.map(
            (p) => `- ${p.name}: ${p.tagline} ${SITE_URL}/products/${p.slug}`,
          ),
        ]
      : []),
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

  const productRows = products
    .map((p) => {
      const link = `${SITE_URL}/products/${p.slug}`;
      const logo = p.logoUrl
        ? `<img src="${escape(p.logoUrl)}" width="44" height="44" alt="" style="display:block;width:44px;height:44px;border-radius:11px;border:1px solid #eeeaf8;">`
        : `<div style="width:44px;height:44px;border-radius:11px;background:${escape(p.color)};color:#ffffff;font-weight:700;font-size:15px;line-height:44px;text-align:center;">${escape(p.glyph)}</div>`;
      return `
                <tr>
                  <td style="padding:0 0 10px 0;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e9e6f5;border-radius:14px;">
                      <tr>
                        <td valign="middle" style="padding:12px 0 12px 12px;width:44px;">
                          <a href="${link}" style="text-decoration:none;">${logo}</a>
                        </td>
                        <td valign="middle" style="padding:12px;">
                          <a href="${link}" style="text-decoration:none;font-size:15px;font-weight:600;color:${INK};line-height:21px;">${escape(p.name)}</a>
                          <div style="font-size:13px;color:${MUTED};line-height:19px;margin-top:1px;">${escape(p.tagline)}</div>
                        </td>
                        <td valign="middle" align="right" style="padding:12px 14px 12px 0;white-space:nowrap;">
                          <a href="${link}" style="font-size:13px;font-weight:600;color:${BRAND};text-decoration:none;">View &rarr;</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>`;
    })
    .join("");

  const productBlock = products.length
    ? `
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0 0 0;border-top:1px solid #eeeaf8;">
                <tr>
                  <td style="padding:20px 0 4px 0;font-size:15px;font-weight:600;color:${INK};line-height:22px;">Live on IndieShip right now</td>
                </tr>
                <tr>
                  <td style="padding:0 0 12px 0;font-size:14px;color:${MUTED};line-height:21px;">This is how a launch looks. Yours could be next.</td>
                </tr>${productRows}
              </table>`
    : "";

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
              <a href="${SITE_URL}" style="text-decoration:none;color:${INK};"><img src="${SITE_URL}/apple-icon" width="30" height="30" alt="" style="width:30px;height:30px;border-radius:9px;vertical-align:middle;margin-right:9px;border:0;"><span style="vertical-align:middle;">IndieShip</span></a>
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
              <p style="margin:0 0 4px 0;font-size:14px;line-height:21px;color:${MUTED};">Or <a href="${SITE_URL}" style="color:${BRAND};text-decoration:none;font-weight:600;">see today's launches</a> first.</p>${productBlock}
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
