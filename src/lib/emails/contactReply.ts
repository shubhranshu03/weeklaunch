import "server-only";
import { directoryPackages } from "../directories";
import { FREE_QUEUE_DAYS, PREMIUM_PAY, SHARED_QUEUE_DAYS } from "../data";
import { EMAIL_REPLY_TO, sendEmail } from "../email";
import { SITE_URL } from "../site";

// Two emails when someone uses the contact form:
// - to them: an instant answer to the usual questions about their topic
// - to the founder: the message itself; replying to it answers the person

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Anyone can type any name and address into the form, so the automatic reply
// never repeats what they wrote. A first name is used only if it's plain letters.
function safeFirstName(name: string) {
  const first = name.trim().split(/\s+/)[0] ?? "";
  return /^[\p{L}\p{M}'’-]{2,20}$/u.test(first) ? first : "there";
}

function contactAnswer(topic: string): { intro: string; points: string[] } {
  const small = directoryPackages[0];
  const big = directoryPackages[directoryPackages.length - 1];
  switch (topic) {
    case "Advertising":
      return {
        intro: "Here's how ads on IndieShip work:",
        points: [
          "Home page ad: $19 for 1 week, $29 for 2 weeks or $49 for 1 month. A sponsor card near the top of the home page.",
          "Right sidebar ad: $49 a month. On every page for 30 days.",
          "You need a logo, a short headline (up to 60 characters) and a link.",
          `See both and book: ${SITE_URL}/pricing`,
        ],
      };
    case "Launch help":
      return {
        intro: "Here are the answers to the most common launch questions:",
        points: [
          `Free launches go live ${FREE_QUEUE_DAYS} days after you submit, or the first day after that with room.`,
          "Add our badge to the website you listed, or its home page. Your launch is then approved, shows on the home page and gets a dofollow link. We check for it automatically.",
          `Want it sooner? Share it on 3 platforms to cut the wait to ${SHARED_QUEUE_DAYS} days, or go live today with Premium for $${PREMIUM_PAY}.`,
          `See your launches and their dates: ${SITE_URL}/dashboard`,
        ],
      };
    default:
      return {
        intro: "In case it helps while you wait:",
        points: [
          `Launch your product, free or Premium: ${SITE_URL}/submit`,
          `Prices and common questions: ${SITE_URL}/pricing`,
          `Get listed on ${small.count} to ${big.count} directories, done for you, from $${small.price}: ${SITE_URL}/directory-submission`,
        ],
      };
  }
}

export async function sendContactReply(m: {
  id: string;
  name: string;
  email: string;
  topic: string;
}) {
  const { intro, points } = contactAnswer(m.topic);
  const hello = `Hi ${safeFirstName(m.name)},`;
  const got = "Thanks for writing to IndieShip. We got your message.";
  const after =
    "This is an automatic reply. If it doesn't answer your question, there's nothing to do: a person reads every message and will write back. You can also reply to this email to add anything.";
  const text = [
    hello,
    "",
    got,
    "",
    intro,
    ...points.map((p) => `- ${p}`),
    "",
    after,
    "",
    "The IndieShip team",
  ].join("\n");
  const linked = (s: string) =>
    escape(s).replace(
      /https:\/\/[^\s<]+/g,
      (u) => `<a href="${u}" style="color:#7c5cff;">${u}</a>`,
    );
  return sendEmail({
    to: m.email,
    subject: "We got your message",
    text,
    html: `<div style="max-width:520px;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;font-size:15px;line-height:23px;color:#0f172a;">
<p>${escape(hello)}</p><p>${got}</p><p style="margin-bottom:6px;">${escape(intro)}</p>
<ul style="margin-top:0;padding-left:20px;">${points.map((p) => `<li style="margin-bottom:6px;">${linked(p)}</li>`).join("")}</ul>
<p style="color:#64748b;font-size:13px;line-height:20px;">${escape(after)}</p><p>The IndieShip team</p></div>`,
    idempotencyKey: `contact-auto-${m.id}`,
  });
}

export async function sendContactAlert(m: {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  autoReplied: boolean;
}) {
  const lines = [
    `From: ${m.name} <${m.email}>`,
    `Topic: ${m.topic}`,
    "",
    m.message,
    "",
    m.autoReplied
      ? "They already got the automatic reply. Reply to this email to answer them yourself."
      : "No automatic reply was sent. Reply to this email to answer them.",
    `Mark it done: ${SITE_URL}/admin`,
  ];
  return sendEmail({
    to: process.env.ORDER_ALERT_EMAIL || EMAIL_REPLY_TO,
    replyTo: m.email,
    subject: `New message (${m.topic})`,
    text: lines.join("\n"),
    html: `<div style="font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;font-size:14px;line-height:21px;color:#0f172a;white-space:pre-line;">${escape(lines.join("\n"))}</div>`,
    idempotencyKey: `contact-alert-${m.id}`,
  });
}
