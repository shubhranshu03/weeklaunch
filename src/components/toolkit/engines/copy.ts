import {
  lc,
  or,
  pick,
  pickMany,
  syllables,
  titleCase,
  words,
  type Field,
  type Registry,
  type V,
} from "../types";

// Launch posts, emails and pitches built from the maker's own details, so
// nothing is made up. "More ideas" switches the wording.

const base: Field[] = [
  { id: "name", label: "Product name", value: "Tidyform" },
  {
    id: "what",
    label: "What it does (start with a verb)",
    value: "turns messy spreadsheets into clean forms",
  },
  { id: "who", label: "Who it's for", value: "small business owners" },
  {
    id: "benefit",
    label: "Main benefit",
    value: "collect data without the copy-paste",
  },
  {
    id: "link",
    label: "Link",
    value: "https://indieship.com/products/tidyform",
  },
];

const d = (v: V) => ({
  name: or(v.name, "My product"),
  what: or(v.what, "makes a hard job simple"),
  who: or(v.who, "busy teams"),
  benefit: or(v.benefit, "save hours every week"),
  link: or(v.link, "https://example.com"),
});

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const engines: Registry = {
  "launch-tweet-generator": {
    shuffle: true,
    fields: base,
    run: (v, seed) => {
      const x = d(v);
      const all = [
        `Today I'm launching ${x.name} 🚀\n\nIt ${x.what}, so ${x.who} can ${x.benefit}.\n\nWould love your feedback (and an upvote!):\n${x.link}`,
        `After months of building, ${x.name} is live.\n\n${cap(x.what)}. Made for ${x.who}.\n\nCheck it out 👇\n${x.link}`,
        `${x.who.replace(/^\w/, (c) => c.toUpperCase())}: tired of doing it the hard way?\n\n${x.name} ${x.what}.\n\nLaunching today: ${x.link}`,
        `I built ${x.name} because I wanted to ${x.benefit}.\n\nNow it's live for every one of the ${x.who} out there.\n\n${x.link}`,
        `New launch: ${x.name}\n\n→ ${cap(x.what)}\n→ Built for ${x.who}\n→ Helps you ${x.benefit}\n\nSupport the launch: ${x.link}`,
        `Shipping day! ${x.name} ${x.what}.\n\nIf you're one of the ${x.who} who wants to ${x.benefit}, this is for you:\n${x.link}`,
      ];
      return {
        items: pickMany(all, 3, seed).map((t) => ({
          label: `${[...t].length}/280 characters`,
          text: t,
        })),
        notes: [
          "Post your link in the first line or a reply, and stay around for an hour to answer replies.",
        ],
      };
    },
  },

  "launch-thread-generator": {
    shuffle: true,
    fields: [
      ...base,
      {
        id: "story",
        label: "Why you built it (one line)",
        value: "I lost a whole Saturday fixing a spreadsheet",
        wide: true,
      },
    ],
    run: (v, seed) => {
      const x = d(v);
      const story = or(v.story, `I kept running into the same problem`);
      const hooks = [
        `I just launched ${x.name}. Here's the story of how ${story.charAt(0).toLowerCase() + story.slice(1)} turned into a product 🧵`,
        `${cap(story)}. So I built ${x.name}, and today it's live. A short thread 🧵`,
        `Launch day for ${x.name}! What it is, why it exists and what's next 🧵`,
      ];
      const thread = [
        pick(hooks, seed),
        `The problem: ${x.who} spend too much time on this. ${cap(story)}.`,
        `The fix: ${x.name} ${x.what}. The goal is simple: help you ${x.benefit}.`,
        `How it works:\n1. Sign up\n2. Connect what you already use\n3. Done. No setup calls, no manual.`,
        `What I learned building it: ship small, talk to users early, and cut every feature nobody asked for.`,
        `It's live now and I'd love your honest feedback.\n\nTry it, upvote it or roast it: ${x.link}`,
      ];
      return {
        items: thread.map((t, i) => ({ label: `Post ${i + 1}`, text: t })),
        notes: [
          "Edit post 4 with your real steps, and add a screenshot or short video to posts 1 and 3.",
        ],
      };
    },
  },

  "linkedin-post-generator": {
    shuffle: true,
    fields: base,
    run: (v, seed) => {
      const x = d(v);
      const openers = [
        `Today is a big day: ${x.name} is officially live.`,
        `I've been quietly building something for the last few months. Today I'm sharing it.`,
        `Every ${x.who.replace(/s$/, "")} I spoke to had the same problem.`,
      ];
      const post = [
        pick(openers, seed),
        "",
        `${x.name} ${x.what}.`,
        "",
        `I built it for ${x.who} who want to ${x.benefit}, without adding another complicated tool to their week.`,
        "",
        "What I learned along the way:",
        "→ Talk to users before writing code",
        "→ Launch earlier than feels comfortable",
        "→ Simple beats clever",
        "",
        `If this sounds useful for you or your team, I'd love your feedback. It's live here: ${x.link}`,
      ].join("\n");
      return {
        items: [{ text: post }],
        notes: [
          'LinkedIn shows about 3 lines before "see more": make the first line count. Many people put the link in the first comment.',
        ],
      };
    },
  },

  "reddit-post-generator": {
    shuffle: true,
    fields: [
      ...base,
      {
        id: "story",
        label: "The problem you had",
        value: "I kept copying data between spreadsheets by hand",
        wide: true,
      },
    ],
    run: (v, seed) => {
      const x = d(v);
      const story = or(v.story, "I kept hitting the same problem at work");
      const titles = [
        `I built a tool because ${story.charAt(0).toLowerCase() + story.slice(1)}. Looking for honest feedback`,
        `${cap(story)}, so I made something to fix it. What would you change?`,
        `Feedback wanted: a simple tool for ${x.who}`,
      ];
      const body = [
        `Hi all, long-time lurker here.`,
        "",
        `${cap(story)}. I looked for an easy fix and couldn't find one that wasn't overkill, so I built ${x.name}. It ${x.what}.`,
        "",
        `It's aimed at ${x.who}. The main idea is to help you ${x.benefit}.`,
        "",
        "I'm not here to sell anything: there's a free version, and I mostly want to know:",
        "- Is this a problem you actually have?",
        "- What's confusing on the first screen?",
        "- What would make you switch from what you use now?",
        "",
        `Link if you want to try it: ${x.link}`,
        "",
        "Thanks for reading, and I'll reply to every comment.",
      ].join("\n");
      return {
        items: [
          { label: "Title", text: pick(titles, seed) },
          { label: "Post", text: body },
        ],
        notes: [
          "Read each subreddit's rules first: many only allow self-promotion on certain days or in a weekly thread.",
        ],
      };
    },
  },

  "launch-email-generator": {
    shuffle: true,
    fields: [
      ...base,
      {
        id: "offer",
        label: "Launch offer (optional)",
        value: "30% off for the first 3 months",
        wide: true,
      },
    ],
    run: (v, seed) => {
      const x = d(v);
      const offer = v.offer.trim();
      const subjects = [
        `${x.name} is live 🚀`,
        `It's here: ${x.name}`,
        `Launch day: meet ${x.name}`,
        `You asked, we built it: ${x.name}`,
      ];
      const body = [
        "Hi {first name},",
        "",
        `Today I'm launching ${x.name}.`,
        "",
        `It ${x.what}, so ${x.who} like you can ${x.benefit}.`,
        "",
        ...(offer
          ? [`As a thank-you for being on this list: ${offer}.`, ""]
          : []),
        "Two ways you can help today:",
        `1. Try it and tell me what you think: ${x.link}`,
        "2. Upvote the launch or share it with one person who'd find it useful.",
        "",
        "Thanks for being here from the start.",
        "",
        "{your name}",
      ].join("\n");
      return {
        items: [
          ...pickMany(subjects, 3, seed).map((s) => ({
            label: "Subject line",
            text: s,
          })),
          { label: "Email", text: body },
        ],
      };
    },
  },

  "cold-email-generator": {
    shuffle: true,
    fields: [
      ...base.slice(0, 4),
      { id: "them", label: "Their company or role", value: "your bakery" },
      {
        id: "proof",
        label: "Proof (optional)",
        value: "used by 40 shops in our first month",
        wide: true,
      },
    ],
    run: (v, seed) => {
      const x = d(v);
      const them = or(v.them, "your team");
      const proof = v.proof.trim();
      const subjects = [
        `Quick idea for ${them}`,
        `${x.name} for ${them}?`,
        `Saving time at ${them}`,
      ];
      const body = [
        "Hi {first name},",
        "",
        `I noticed ${them} and thought of a problem a lot of ${x.who} have: it's hard to ${x.benefit}.`,
        "",
        `I built ${x.name}, which ${x.what}.${proof ? ` It's ${proof}.` : ""}`,
        "",
        "Would it be worth a 10-minute look? If not, no worries at all.",
        "",
        "{your name}",
      ].join("\n");
      return {
        items: [
          { label: "Subject line", text: pick(subjects, seed) },
          { label: "Email", text: body },
        ],
        notes: [
          "Keep cold emails under 120 words, send them one by one, and follow up once after a few days.",
        ],
      };
    },
  },

  "press-release-generator": {
    fields: [
      ...base,
      { id: "city", label: "City", value: "Austin, Texas" },
      { id: "founder", label: "Founder name", value: "Sam Rivera" },
      {
        id: "quote",
        label: "A sentence from the founder",
        value: "I wanted a tool I'd actually enjoy using every day.",
        wide: true,
      },
      {
        id: "price",
        label: "Pricing",
        value: "free to start, paid plans from $9 a month",
        wide: true,
      },
    ],
    run: (v) => {
      const x = d(v);
      const date = new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
      const text = [
        "FOR IMMEDIATE RELEASE",
        "",
        `${x.name} Launches to Help ${titleCase(x.who)} ${titleCase(x.benefit)}`,
        "",
        `${or(v.city, "City")}, ${date} — ${x.name} launched today. It ${x.what}, giving ${x.who} a simpler way to ${x.benefit}.`,
        "",
        `"${or(v.quote, "We built the tool we always wanted.")}" said ${or(v.founder, "the founder")}, founder of ${x.name}.`,
        "",
        `${x.name} is ${or(v.price, "available now")}. It is available at ${x.link}.`,
        "",
        `About ${x.name}`,
        `${x.name} ${x.what}. Learn more at ${x.link}.`,
        "",
        "Media contact",
        `${or(v.founder, "Founder name")} · {email}`,
        "",
        "###",
      ].join("\n");
      return {
        items: [{ text }],
        notes: [
          "Send it with a product screenshot and your logo, and pitch it to niche newsletters and blogs first.",
        ],
      };
    },
  },

  "product-description-generator": {
    shuffle: true,
    fields: [
      ...base.slice(0, 4),
      {
        id: "features",
        label: "Key features (one per line)",
        type: "textarea",
        rows: 4,
        value: "Import any spreadsheet\nShare forms with a link\nExport to CSV",
      },
    ],
    run: (v, seed) => {
      const x = d(v);
      const feats = v.features
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean);
      const opens = [
        `${x.name} ${x.what}.`,
        `Meet ${x.name}: it ${x.what}.`,
        `${cap(x.who)} use ${x.name} to ${x.benefit}.`,
      ];
      const long = [
        pick(opens, seed),
        "",
        `It's built for ${x.who} who want to ${x.benefit} without a learning curve.`,
        ...(feats.length
          ? ["", "What you get:", ...feats.map((f) => `• ${f}`)]
          : []),
        "",
        `Start free and see the difference in your first week.`,
      ].join("\n");
      const short = `${x.name} ${x.what}, so ${x.who} can ${x.benefit}.`;
      return {
        items: [
          { label: `Short · ${[...short].length} characters`, text: short },
          { label: "Full description", text: long },
        ],
      };
    },
  },

  "elevator-pitch-generator": {
    shuffle: true,
    fields: [
      ...base.slice(0, 4),
      {
        id: "problem",
        label: "The problem",
        value: "forms take hours to build",
        wide: true,
      },
      {
        id: "unlike",
        label: "What people use today",
        value: "spreadsheets and email",
      },
    ],
    run: (v, seed) => {
      const x = d(v);
      const problem = or(v.problem, "the old way is slow");
      const unlike = or(v.unlike, "the usual tools");
      const all = [
        `You know how ${problem}? ${x.name} ${x.what}, so ${x.who} can ${x.benefit}. Unlike ${unlike}, it takes minutes to set up.`,
        `For ${x.who} who are fed up because ${problem}, ${x.name} ${x.what}. Unlike ${unlike}, it's built for exactly this job.`,
        `${x.name} helps ${x.who} ${x.benefit}. Today ${problem}, so ${x.name} ${x.what} for you. Think of it as the shortcut ${unlike} never gave you.`,
      ];
      return {
        items: [
          { label: "30-second pitch", text: pick(all, seed) },
          { label: "One-liner", text: `${x.name}: ${x.what} for ${x.who}.` },
        ],
      };
    },
  },

  "value-proposition-generator": {
    shuffle: true,
    fields: [
      ...base.slice(0, 4),
      {
        id: "pain",
        label: "Their biggest frustration",
        value: "copying the same data again and again",
        wide: true,
      },
    ],
    run: (v, seed) => {
      const x = d(v);
      const pain = or(v.pain, "wasting time on busywork");
      const all = [
        `${cap(x.benefit)}, without ${pain}.`,
        `The easiest way for ${x.who} to ${x.benefit}.`,
        `Stop ${pain}. ${x.name} ${x.what}.`,
        `${cap(x.what)} — in minutes, not hours.`,
        `Everything ${x.who} need to ${x.benefit}.`,
      ];
      return {
        items: [
          ...pickMany(all, 3, seed).map((t) => ({
            label: "Headline",
            text: t,
          })),
          {
            label: "Subheadline",
            text: `${x.name} ${x.what}, so you can focus on the work that matters.`,
          },
          {
            label: "Value proposition canvas",
            text: `Customer: ${x.who}\nJob to be done: ${x.benefit}\nPain: ${pain}\nPain reliever: ${x.name} ${x.what}\nGain: more time and less stress`,
          },
        ],
      };
    },
  },

  "feature-benefit-generator": {
    fields: [
      { id: "who", label: "Who it's for", value: "freelancers" },
      {
        id: "features",
        label: "Features (one per line)",
        type: "textarea",
        rows: 6,
        value:
          "Automatic reminders\nOne-click invoices\nDashboard with all clients\nExport to PDF",
      },
    ],
    run: (v) => {
      const who = or(v.who, "you");
      const feats = v.features
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean);
      if (!feats.length) return { error: "List at least one feature." };
      const map = (f: string) => {
        const l = lc(f);
        if (/remind|notif|alert/.test(l))
          return `Never miss a thing: ${who} get a nudge before anything slips.`;
        if (/one-click|instant|fast|quick/.test(l))
          return `Get it done in seconds instead of minutes.`;
        if (/dashboard|overview|all/.test(l))
          return `See everything in one place, so nothing gets lost.`;
        if (/export|pdf|csv|download/.test(l))
          return `Take your data anywhere: share it or keep it for your records.`;
        if (/integrat|connect|sync/.test(l))
          return `Works with the tools ${who} already use, with no double entry.`;
        if (/team|share|collab/.test(l))
          return `Work together without endless email threads.`;
        if (/secure|encrypt|privacy/.test(l))
          return `Your data stays safe and private.`;
        if (/automat|ai/.test(l))
          return `Let it run on its own while ${who} focus on real work.`;
        return `So ${who} spend less time on busywork and more on what matters.`;
      };
      return {
        table: {
          head: ["Feature", "Benefit"],
          rows: feats.map((f) => [f, map(f)]),
        },
        items: [
          {
            label: "As a list",
            text: feats.map((f) => `• ${f} — ${map(f)}`).join("\n"),
          },
        ],
        notes: [
          "Features say what it does; benefits say why people should care. Lead with the benefit on your landing page.",
        ],
      };
    },
  },

  "headline-analyzer": {
    fields: [
      {
        id: "h",
        label: "Your headline",
        value: "How to Launch Your Startup and Get Your First 100 Users",
        wide: true,
      },
    ],
    run: (v) => {
      const h = v.h.trim();
      const w = words(h);
      if (!w.length) return { error: "Type a headline first." };
      const power =
        /\b(free|new|easy|simple|fast|proven|best|secret|now|today|you|your|how|why|without|instantly|stop|never)\b/gi;
      const p = (h.match(power) ?? []).length;
      const hasNum = /\d/.test(h);
      const avgSyl = w.reduce((n, x) => n + syllables(x), 0) / w.length;
      const checks: [boolean, string][] = [
        [
          w.length >= 6 && w.length <= 12,
          `${w.length} word${w.length === 1 ? "" : "s"} (6–12 works best)`,
        ],
        [h.length <= 70, `${h.length} characters (under 70 fits Google)`],
        [
          p >= 1,
          p
            ? `${p} strong word${p > 1 ? "s" : ""}`
            : "No strong words (try: free, how, you, without)",
        ],
        [
          hasNum,
          hasNum ? "Uses a number" : "No number (numbers get more clicks)",
        ],
        [
          /^(how|why|what|\d)/i.test(h) || /\?$/.test(h),
          "Clear format (how-to, list or question)",
        ],
        [avgSyl < 1.8, "Easy words"],
      ];
      const score = Math.round(
        (checks.filter((c) => c[0]).length / checks.length) * 100,
      );
      return {
        stats: [
          {
            label: "Headline score",
            value: `${score}/100`,
            tone: score >= 80 ? "good" : score >= 50 ? "ok" : "bad",
          },
        ],
        items: checks.map(([ok, t]) => ({ text: `${ok ? "✓" : "✗"} ${t}` })),
      };
    },
  },

  "cta-generator": {
    shuffle: true,
    fields: [
      {
        id: "action",
        label: "What should people do",
        value: "start a free trial",
      },
      {
        id: "benefit",
        label: "What they get",
        value: "clean forms in minutes",
      },
    ],
    run: (v, seed) => {
      const a = or(v.action, "get started");
      const b = or(v.benefit, "results today");
      const all = [
        cap(a),
        `${cap(a)} — it's free`,
        `Get ${b}`,
        `Try it free`,
        `Start now, no card needed`,
        `Show me how`,
        `Get ${b} now`,
        `Yes, I want ${b}`,
        `${cap(a)} in 30 seconds`,
        `See it in action`,
        `Join for free`,
        `Claim my spot`,
      ];
      return {
        items: pickMany(all, 8, seed).map((t) => ({ text: t })),
        notes: [
          "Buttons with 2–5 words work best. Start with a verb and say what happens next.",
        ],
      };
    },
  },

  "changelog-generator": {
    fields: [
      { id: "product", label: "Product name", value: "Tidyform" },
      { id: "version", label: "Version", value: "1.4" },
      {
        id: "added",
        label: "New (one per line)",
        type: "textarea",
        rows: 3,
        value: "Dark mode\nExport to CSV",
      },
      {
        id: "improved",
        label: "Improved",
        type: "textarea",
        rows: 3,
        value: "Faster loading on big sheets",
      },
      {
        id: "fixed",
        label: "Fixed",
        type: "textarea",
        rows: 3,
        value: "Dates now show in your time zone",
      },
    ],
    run: (v) => {
      const list = (s: string) =>
        s
          .split("\n")
          .map((x) => x.trim())
          .filter(Boolean);
      const date = new Date().toISOString().slice(0, 10);
      const part = (title: string, s: string) =>
        list(s).length
          ? [`### ${title}`, ...list(s).map((x) => `- ${x}`), ""]
          : [];
      const md = [
        `## ${or(v.product, "Product")} ${v.version.trim()} — ${date}`,
        "",
        ...part("New", v.added),
        ...part("Improved", v.improved),
        ...part("Fixed", v.fixed),
      ]
        .join("\n")
        .trim();
      const post = `What's new in ${or(v.product, "the app")} ${v.version.trim()}:\n\n${[...list(v.added).map((x) => `✨ ${x}`), ...list(v.improved).map((x) => `⚡ ${x}`), ...list(v.fixed).map((x) => `🐛 ${x}`)].join("\n")}`;
      return {
        code: { text: md, label: "Changelog (Markdown)" },
        items: [{ label: "Social post", text: post }],
      };
    },
  },

  "maker-comment-generator": {
    shuffle: true,
    fields: [
      ...base.slice(0, 4),
      {
        id: "story",
        label: "Why you built it",
        value: "I spent too many evenings fixing broken spreadsheets",
        wide: true,
      },
      {
        id: "ask",
        label: "What feedback you want",
        value: "what's confusing in the first 2 minutes",
      },
    ],
    run: (v, seed) => {
      const x = d(v);
      const greet = pick(
        ["Hey makers! 👋", "Hi everyone 👋", "Hello IndieShip! 👋"],
        seed,
      );
      const text = [
        greet,
        "",
        `I'm the maker of ${x.name}. ${cap(or(v.story, "I built it to solve my own problem"))}, so I built a tool that ${x.what}.`,
        "",
        `It's for ${x.who} who want to ${x.benefit}.`,
        "",
        "What it does today:",
        "• {feature 1}",
        "• {feature 2}",
        "• {feature 3}",
        "",
        `I'd love your honest feedback, especially ${or(v.ask, "what you'd improve")}. I'll be here all day answering every comment.`,
        "",
        "Thanks for checking it out! 🙏",
      ].join("\n");
      return {
        items: [{ text }],
        notes: [
          "Post it as the first comment on your launch, the moment it goes live.",
        ],
      };
    },
  },

  "app-store-description-generator": {
    fields: [
      ...base.slice(0, 4),
      {
        id: "features",
        label: "Features (one per line)",
        type: "textarea",
        rows: 5,
        value:
          "Scan any sheet with your camera\nShare forms with a link\nWorks offline",
      },
    ],
    run: (v) => {
      const x = d(v);
      const feats = v.features
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean);
      const subtitle = cap(x.what).slice(0, 30);
      const text = [
        `${x.name} ${x.what}.`,
        "",
        `Made for ${x.who} who want to ${x.benefit}.`,
        "",
        "FEATURES",
        ...feats.map((f) => `• ${f}`),
        "",
        "WHY YOU'LL LOVE IT",
        "• Simple from the first tap",
        "• No account needed to try it",
        "• Built by an independent maker who reads every review",
        "",
        "Questions or ideas? Contact us from the app. We reply to everyone.",
      ].join("\n");
      return {
        items: [
          { label: `Subtitle · ${subtitle.length}/30`, text: subtitle },
          {
            label: `Promotional text · ${Math.min(170, `${cap(x.benefit)} with ${x.name}.`.length)}/170`,
            text: `${cap(x.benefit)} with ${x.name}.`.slice(0, 170),
          },
          { label: "Description", text },
        ],
        notes: [
          'Only the first 3 lines show before "more". Change the three placeholder lines under WHY YOU\'LL LOVE IT to fit your app.',
        ],
      };
    },
  },

  "testimonial-request-generator": {
    shuffle: true,
    fields: [
      { id: "name", label: "Product name", value: "Tidyform" },
      { id: "customer", label: "Customer's first name", value: "Alex" },
      {
        id: "result",
        label: "Result they got (optional)",
        value: "set up their first form in 5 minutes",
        wide: true,
      },
    ],
    run: (v, seed) => {
      const name = or(v.name, "our product");
      const c = or(v.customer, "there");
      const r = v.result.trim();
      const subjects = [
        `Quick favor, ${c}?`,
        `Would you share your experience with ${name}?`,
        `2 minutes to help a small team?`,
      ];
      const body = [
        `Hi ${c},`,
        "",
        `Thanks for using ${name}${r ? `. I saw you ${r}, which made my day` : ""}!`,
        "",
        "Would you be up for sharing a sentence or two about your experience? It really helps other people decide whether it's right for them.",
        "",
        "A few prompts if helpful:",
        "• What were you using before?",
        `• What changed after you started using ${name}?`,
        "• Who would you recommend it to?",
        "",
        "Just reply to this email. I'll show you how it looks before anything goes live.",
        "",
        "Thank you!",
        "{your name}",
      ].join("\n");
      return {
        items: [
          { label: "Subject line", text: pick(subjects, seed) },
          { label: "Email", text: body },
        ],
      };
    },
  },
};
