import {
  int,
  lc,
  or,
  pct,
  pickMany,
  sentences,
  syllables,
  words,
  type Registry,
} from "../types";

const sample =
  "IndieShip is a daily launch platform for indie makers. Launch your product, collect upvotes and reviews, and get found by people looking for new tools. Every launch gets its own page with a backlink, and the best products of the day, week and month win awards.";

// Common words left out of keyword counts
const stop = new Set(
  "a an and are as at be but by for from has have i in is it its of on or our so that the their them they this to was we were will with you your can not do does just than then there these those what when which who why how all any into more most also very".split(
    " ",
  ),
);

const json = (x: unknown) => JSON.stringify(x, null, 2);
const script = (x: unknown) =>
  `<script type="application/ld+json">\n${json(x)}\n</script>`;

const lines = (s: string) =>
  s
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

function slugify(s: string, sep = "-", keepStop = true) {
  const base = s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/[\s-]+/)
    .filter(Boolean)
    .filter((w) => keepStop || !stop.has(w));
  return base.join(sep);
}

export const engines: Registry = {
  "word-counter": {
    fields: [
      {
        id: "text",
        label: "Your text",
        type: "textarea",
        rows: 10,
        value: sample,
      },
    ],
    run: (v) => {
      const w = words(v.text);
      const s = sentences(v.text);
      const paras = v.text.split(/\n\s*\n/).filter((p) => p.trim()).length;
      return {
        stats: [
          { label: "Words", value: int(w.length) },
          { label: "Characters", value: int(v.text.length) },
          { label: "Sentences", value: int(s.length) },
          { label: "Paragraphs", value: int(paras) },
          {
            label: "Reading time",
            value: w.length
              ? `${Math.max(1, Math.round(w.length / 238))} min`
              : "0 min",
            hint: "At 238 words a minute",
          },
          {
            label: "Speaking time",
            value: w.length
              ? `${Math.max(1, Math.round(w.length / 150))} min`
              : "0 min",
          },
        ],
      };
    },
  },

  "character-counter": {
    fields: [
      {
        id: "text",
        label: "Your text",
        type: "textarea",
        rows: 6,
        value: "Launch your product on IndieShip and get found every day.",
      },
    ],
    run: (v) => {
      const n = [...v.text].length;
      const limits: [string, number][] = [
        ["Page title (Google)", 60],
        ["Meta description", 160],
        ["X post", 280],
        ["Launch tagline", 60],
        ["LinkedIn headline", 220],
        ["Instagram caption", 2200],
        ["App Store subtitle", 30],
        ["SMS", 160],
      ];
      return {
        stats: [
          { label: "Characters", value: int(n) },
          {
            label: "Without spaces",
            value: int(v.text.replace(/\s/g, "").length),
          },
          { label: "Words", value: int(words(v.text).length) },
        ],
        table: {
          head: ["Where", "Limit", "Left"],
          rows: limits.map(([where, max]) => [
            where,
            String(max),
            n <= max ? String(max - n) : `${n - max} over`,
          ]),
        },
      };
    },
  },

  "keyword-density-checker": {
    fields: [
      {
        id: "text",
        label: "Your page text",
        type: "textarea",
        rows: 10,
        value: sample,
      },
      {
        id: "focus",
        label: "Focus keyword (optional)",
        value: "launch",
        wide: true,
      },
    ],
    run: (v) => {
      const w = words(v.text)
        .map((x) => x.toLowerCase().replace(/[^\p{L}\p{N}'-]/gu, ""))
        .filter(Boolean);
      if (!w.length) return { error: "Paste some text first." };
      const count = (list: string[]) => {
        const m = new Map<string, number>();
        for (const k of list) m.set(k, (m.get(k) ?? 0) + 1);
        return [...m].sort((a, b) => b[1] - a[1]);
      };
      const one = count(w.filter((x) => !stop.has(x) && x.length > 2)).slice(
        0,
        10,
      );
      const two = count(
        w
          .slice(1)
          .map((x, i) => `${w[i]} ${x}`)
          .filter((p) => !p.split(" ").some((x) => stop.has(x))),
      )
        .filter(([, n]) => n > 1)
        .slice(0, 6);
      const focus = lc(v.focus);
      const focusN = focus
        ? (
            lc(v.text).match(
              new RegExp(
                `\\b${focus.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
                "g",
              ),
            ) ?? []
          ).length
        : 0;
      const density = (focusN * focus.split(/\s+/).length * 100) / w.length;
      return {
        stats: [
          { label: "Words", value: int(w.length) },
          ...(focus
            ? [
                {
                  label: `"${focus}"`,
                  value: `${focusN}× · ${pct(density, 2)}`,
                  tone: (density > 3
                    ? "bad"
                    : density >= 0.5
                      ? "good"
                      : "ok") as "good" | "ok" | "bad",
                },
              ]
            : []),
        ],
        table: {
          head: ["Keyword", "Times", "Density"],
          rows: [...one, ...two].map(([k, n]) => [
            k,
            String(n),
            pct((n * k.split(" ").length * 100) / w.length, 2),
          ]),
        },
        notes: [
          "Write for people first. Around 0.5–2% for your main keyword usually reads naturally; much higher looks like stuffing.",
        ],
      };
    },
  },

  "readability-checker": {
    fields: [
      {
        id: "text",
        label: "Your text",
        type: "textarea",
        rows: 10,
        value: sample,
      },
    ],
    run: (v) => {
      const w = words(v.text);
      const s = Math.max(1, sentences(v.text).length);
      if (!w.length) return { error: "Paste some text first." };
      const syl = w.reduce((n, x) => n + syllables(x), 0);
      const ease = 206.835 - 1.015 * (w.length / s) - 84.6 * (syl / w.length);
      const grade = 0.39 * (w.length / s) + 11.8 * (syl / w.length) - 15.59;
      const long = sentences(v.text).filter((x) => words(x).length > 25).length;
      const level =
        ease >= 80
          ? "Very easy"
          : ease >= 60
            ? "Plain English"
            : ease >= 50
              ? "Fairly hard"
              : ease >= 30
                ? "Hard"
                : "Very hard";
      return {
        stats: [
          {
            label: "Reading ease",
            value: String(Math.round(ease)),
            hint: level,
            tone: ease >= 60 ? "good" : ease >= 45 ? "ok" : "bad",
          },
          {
            label: "Grade level",
            value: Math.max(0, grade).toFixed(1),
            hint: "US school grade",
          },
          { label: "Words per sentence", value: (w.length / s).toFixed(1) },
          {
            label: "Long sentences",
            value: String(long),
            hint: "Over 25 words",
            tone: long ? "ok" : "good",
          },
        ],
        notes: [
          "Aim for a reading ease of 60 or more for product pages and launch posts.",
          "Shorter sentences and everyday words raise the score fastest.",
        ],
      };
    },
  },

  "title-tag-checker": {
    fields: [
      {
        id: "title",
        label: "Page title",
        value: "IndieShip — Launch your product. Get found every day.",
        wide: true,
      },
      { id: "keyword", label: "Main keyword", value: "launch your product" },
      { id: "url", label: "Page address", value: "https://indieship.com" },
    ],
    run: (v) => {
      const t = v.title.trim();
      const n = [...t].length;
      const k = lc(v.keyword);
      const at = k ? lc(t).indexOf(k) : -1;
      const checks: [boolean, string][] = [
        [n >= 30 && n <= 60, `Length ${n} characters (aim for 30–60)`],
        [
          !k || at >= 0,
          k
            ? at >= 0
              ? "Includes your keyword"
              : "Doesn't include your keyword"
            : "No keyword given",
        ],
        [at >= 0 && at <= 20, "Keyword near the start"],
        [!/[A-Z]{6,}/.test(t), "No shouting in capitals"],
        [!/(\b\w+\b).*\b\1\b.*\b\1\b/i.test(t), "No word repeated three times"],
      ];
      return {
        stats: [
          {
            label: "Score",
            value: `${checks.filter((c) => c[0]).length}/${checks.length}`,
            tone: checks.every((c) => c[0]) ? "good" : "ok",
          },
        ],
        preview: {
          label: "Google preview",
          style: {
            background: "#fff",
            color: "#1a0dab",
            textAlign: "left",
            fontFamily: "Arial, sans-serif",
            fontWeight: "400",
            fontSize: "20px",
            justifyContent: "flex-start",
          },
          text: n > 60 ? `${[...t].slice(0, 57).join("")}...` : t,
        },
        items: checks.map(([ok, label]) => ({
          text: `${ok ? "✓" : "✗"} ${label}`,
        })),
      };
    },
  },

  "meta-description-generator": {
    shuffle: true,
    fields: [
      { id: "name", label: "Product or page name", value: "IndieShip" },
      {
        id: "what",
        label: "What it does",
        value: "launch your product and get found every day",
      },
      { id: "who", label: "Who it's for", value: "indie makers and startups" },
      { id: "cta", label: "Call to action", value: "Launch for free" },
    ],
    run: (v, seed) => {
      const name = or(v.name, "Our product");
      const what = or(v.what, "do more in less time");
      const who = or(v.who, "teams");
      const cta = or(v.cta, "Try it free");
      const all = [
        `${name} helps ${who} ${what}. ${cta} today.`,
        `Looking for a way to ${what}? ${name} is built for ${who}. ${cta}.`,
        `${cta}: ${name} lets ${who} ${what}, without the hassle.`,
        `${name} — the simple way for ${who} to ${what}. ${cta} in minutes.`,
        `Join ${who} who use ${name} to ${what}. Free to start. ${cta}.`,
        `${name} makes it easy to ${what}. Made for ${who}. ${cta} now.`,
      ];
      return {
        items: pickMany(all, 4, seed).map((t) => ({
          label: `${[...t].length} characters`,
          text: t,
        })),
        notes: [
          "Keep it between 120 and 160 characters so Google shows it in full.",
        ],
      };
    },
  },

  "slug-generator": {
    fields: [
      {
        id: "title",
        label: "Title",
        value: "10 Best Places to Launch Your Startup in 2026!",
        wide: true,
      },
      {
        id: "sep",
        label: "Separator",
        type: "select",
        value: "-",
        options: [
          ["-", "Hyphens (recommended)"],
          ["_", "Underscores"],
        ],
      },
      {
        id: "short",
        label: "Remove small words (a, the, to…)",
        type: "checkbox",
        value: "",
      },
    ],
    run: (v) => {
      const s = slugify(v.title, v.sep || "-", v.short !== "1");
      return {
        code: { text: s || "your-title-here", label: "URL slug" },
        stats: [
          {
            label: "Length",
            value: `${s.length} characters`,
            tone: s.length <= 60 ? "good" : "ok",
          },
        ],
        notes: [
          "Use hyphens, lowercase and a few clear words. Don't change a slug after the page is live unless you add a redirect.",
        ],
      };
    },
  },

  "robots-txt-generator": {
    fields: [
      {
        id: "site",
        label: "Your website",
        value: "https://example.com",
        wide: true,
      },
      {
        id: "block",
        label: "Folders to keep out of search (one per line)",
        type: "textarea",
        rows: 4,
        value: "/admin\n/dashboard\n/api",
      },
      {
        id: "ai",
        label: "AI crawlers",
        type: "select",
        value: "allow",
        options: [
          ["allow", "Allow AI search and assistants"],
          ["training", "Allow AI search, block AI training"],
          ["block", "Block all AI crawlers"],
        ],
      },
    ],
    run: (v) => {
      const site = v.site.trim().replace(/\/$/, "");
      const block = lines(v.block).map((p) =>
        p.startsWith("/") ? p : `/${p}`,
      );
      const out = [
        "User-agent: *",
        ...(block.length ? block.map((p) => `Disallow: ${p}`) : ["Disallow:"]),
        "",
      ];
      const training = [
        "GPTBot",
        "Google-Extended",
        "CCBot",
        "Applebot-Extended",
        "ClaudeBot",
      ];
      const search = [
        "OAI-SearchBot",
        "ChatGPT-User",
        "PerplexityBot",
        "Claude-SearchBot",
        "Claude-User",
      ];
      if (v.ai !== "allow")
        for (const bot of v.ai === "block"
          ? [...training, ...search]
          : training)
          out.push(`User-agent: ${bot}`, "Disallow: /", "");
      if (site) out.push(`Sitemap: ${site}/sitemap.xml`);
      return {
        code: {
          text: out.join("\n"),
          label: "robots.txt",
          download: "robots.txt",
        },
        notes: [
          "Put this file at the root of your site, for example example.com/robots.txt.",
          "Blocking AI search crawlers also keeps you out of AI answers, which can cost you visitors.",
        ],
      };
    },
  },

  "faq-schema-generator": {
    fields: [
      {
        id: "faqs",
        label: "Questions and answers",
        type: "textarea",
        rows: 10,
        hint: "A question on one line, its answer on the next, then a blank line",
        value:
          "Is it free to launch?\nYes. Every account gets one free launch.\n\nHow long does a launch stay live?\nYour product page stays live for good, with a backlink.",
      },
    ],
    run: (v) => {
      const pairs = v.faqs
        .split(/\n\s*\n/)
        .map((b) => lines(b))
        .filter((l) => l.length >= 2)
        .map(([q, ...a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a.join(" ") },
        }));
      if (!pairs.length)
        return { error: "Add at least one question with its answer." };
      return {
        stats: [{ label: "Questions", value: String(pairs.length) }],
        code: {
          label: "Paste into your page's HTML",
          text: script({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: pairs,
          }),
        },
        notes: [
          "The same questions and answers must be visible on the page. Test it with Google's Rich Results Test.",
        ],
      };
    },
  },

  "software-schema-generator": {
    fields: [
      { id: "name", label: "App name", value: "IndieShip" },
      { id: "url", label: "Website", value: "https://indieship.com" },
      {
        id: "desc",
        label: "Description",
        type: "textarea",
        rows: 3,
        value: "A daily launch platform for indie makers and startups.",
      },
      {
        id: "category",
        label: "Category",
        type: "select",
        value: "BusinessApplication",
        options: [
          ["BusinessApplication", "Business"],
          ["DeveloperApplication", "Developer"],
          ["DesignApplication", "Design"],
          ["FinanceApplication", "Finance"],
          ["ProductivityApplication", "Productivity"],
          ["EducationalApplication", "Education"],
          ["MultimediaApplication", "Multimedia"],
        ],
      },
      { id: "os", label: "Runs on", value: "Web" },
      {
        id: "price",
        label: "Starting price",
        type: "number",
        value: "0",
        prefix: "$",
      },
      {
        id: "rating",
        label: "Average rating (optional)",
        type: "number",
        value: "",
      },
      { id: "count", label: "Number of ratings", type: "number", value: "" },
    ],
    run: (v) => {
      const data: Record<string, unknown> = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: v.name.trim(),
        url: v.url.trim(),
        description: v.desc.trim(),
        applicationCategory: v.category,
        operatingSystem: v.os.trim() || "Web",
        offers: {
          "@type": "Offer",
          price: String(Number(v.price) || 0),
          priceCurrency: "USD",
        },
      };
      if (Number(v.rating) && Number(v.count))
        data.aggregateRating = {
          "@type": "AggregateRating",
          ratingValue: v.rating,
          ratingCount: v.count,
        };
      return {
        code: { label: "Paste into your page's HTML", text: script(data) },
        notes: ["Only add a rating if real reviews are shown on the page."],
      };
    },
  },

  "breadcrumb-schema-generator": {
    fields: [
      {
        id: "crumbs",
        label: "Pages from home to this page",
        type: "textarea",
        rows: 5,
        hint: "Name | address, one per line",
        value:
          "Home | https://example.com\nBlog | https://example.com/blog\nHow to launch | https://example.com/blog/how-to-launch",
      },
    ],
    run: (v) => {
      const items = lines(v.crumbs)
        .map((l) => l.split("|").map((x) => x.trim()))
        .filter(([n, u]) => n && u)
        .map(([name, item], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item,
        }));
      if (!items.length)
        return {
          error: "Add at least one line like: Home | https://example.com",
        };
      return {
        code: {
          label: "Paste into your page's HTML",
          text: script({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: items,
          }),
        },
      };
    },
  },

  "utm-builder": {
    fields: [
      {
        id: "url",
        label: "Page address",
        value: "https://example.com/pricing",
        wide: true,
      },
      {
        id: "source",
        label: "Source",
        value: "indieship",
        hint: "Where the link is: newsletter, x, indieship",
      },
      {
        id: "medium",
        label: "Medium",
        value: "referral",
        hint: "email, social, cpc, referral",
      },
      { id: "campaign", label: "Campaign", value: "launch-day" },
      { id: "content", label: "Content (optional)", value: "" },
    ],
    run: (v) => {
      let u: URL;
      try {
        u = new URL(v.url.trim());
      } catch {
        return { error: "Enter a full address, starting with https://" };
      }
      const set = (k: string, val: string) =>
        val.trim() &&
        u.searchParams.set(
          k,
          slugify(val, "_").replace(/_/g, "-") || val.trim(),
        );
      set("utm_source", v.source);
      set("utm_medium", v.medium);
      set("utm_campaign", v.campaign);
      set("utm_content", v.content);
      return {
        code: { text: u.toString(), label: "Tracking link" },
        notes: [
          "Use the same lowercase names every time, or your analytics will split one source into several.",
        ],
      };
    },
  },

  "heading-checker": {
    fields: [
      {
        id: "html",
        label: "Your page's HTML",
        type: "textarea",
        rows: 10,
        value:
          "<h1>Launch your product</h1>\n<h2>Why launch here</h2>\n<h3>Daily awards</h3>\n<h2>Pricing</h2>\n<h4>Free plan</h4>",
      },
    ],
    run: (v) => {
      const hs = [...v.html.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)].map(
        (m) => ({
          level: Number(m[1]),
          text: m[2]
            .replace(/<[^>]+>/g, "")
            .replace(/\s+/g, " ")
            .trim(),
        }),
      );
      if (!hs.length)
        return { error: "No headings found. Paste HTML with <h1>–<h6> tags." };
      const h1 = hs.filter((h) => h.level === 1).length;
      const skips = hs.filter(
        (h, i) => i > 0 && h.level > hs[i - 1].level + 1,
      ).length;
      return {
        stats: [
          {
            label: "H1 headings",
            value: String(h1),
            tone: h1 === 1 ? "good" : "bad",
            hint: "Use exactly one",
          },
          {
            label: "Skipped levels",
            value: String(skips),
            tone: skips ? "ok" : "good",
          },
          { label: "Headings", value: String(hs.length) },
        ],
        code: {
          label: "Outline",
          text: hs
            .map(
              (h) =>
                `${"  ".repeat(h.level - 1)}H${h.level}  ${h.text || "(empty)"}`,
            )
            .join("\n"),
        },
        notes: [
          "Clear headings help both Google and AI assistants understand and quote your page.",
        ],
      };
    },
  },

  "long-tail-keyword-generator": {
    shuffle: true,
    fields: [
      { id: "seed", label: "Main keyword", value: "invoice app" },
      { id: "who", label: "Audience (optional)", value: "freelancers" },
    ],
    run: (v, seed) => {
      const k = lc(v.seed) || "your product";
      const who = lc(v.who);
      const all = [
        `best ${k}`,
        `free ${k}`,
        `${k} for ${who || "small business"}`,
        `${k} alternatives`,
        `how to choose a ${k}`,
        `${k} pricing`,
        `${k} vs spreadsheet`,
        `simple ${k}`,
        `${k} for beginners`,
        `open source ${k}`,
        `${k} with free plan`,
        `top ${k} 2026`,
        `${k} reviews`,
        `${k} for mac`,
        `${k} that works offline`,
        `cheap ${k}`,
        `${k} for teams`,
        `what is the easiest ${k}`,
        `${k} without subscription`,
        `${k} for ${who || "startups"} free`,
        `is there a free ${k}`,
        `${k} comparison`,
      ];
      const list = pickMany(all, 12, seed);
      return {
        items: [{ label: "Keyword ideas", text: list.join("\n") }],
        table: {
          head: ["Keyword", "Intent"],
          rows: list.map((x) => [
            x,
            /best|top|vs|alternatives|comparison|reviews/.test(x)
              ? "Comparing"
              : /how|what|is there/.test(x)
                ? "Learning"
                : /pricing|cheap|free/.test(x)
                  ? "Ready to buy"
                  : "Looking",
          ]),
        },
        notes: [
          "Questions like these are what people type into AI assistants too. Answer them on your site in plain words.",
        ],
      };
    },
  },

  "sitemap-generator": {
    fields: [
      {
        id: "urls",
        label: "Your page addresses (one per line)",
        type: "textarea",
        rows: 8,
        value:
          "https://example.com/\nhttps://example.com/pricing\nhttps://example.com/blog\nhttps://example.com/blog/first-post",
      },
      {
        id: "freq",
        label: "How often they change",
        type: "select",
        value: "weekly",
        options: [
          ["daily", "Daily"],
          ["weekly", "Weekly"],
          ["monthly", "Monthly"],
        ],
      },
    ],
    run: (v) => {
      const today = new Date().toISOString().slice(0, 10);
      const urls = lines(v.urls).filter((u) => /^https?:\/\//.test(u));
      if (!urls.length)
        return { error: "Add full addresses starting with https://" };
      const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls.map(
          (u) =>
            `  <url>\n    <loc>${esc(u)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${v.freq}</changefreq>\n  </url>`,
        ),
        "</urlset>",
      ].join("\n");
      return {
        stats: [{ label: "Pages", value: String(urls.length) }],
        code: { text: xml, label: "sitemap.xml", download: "sitemap.xml" },
        notes: [
          "Upload it to your site's root, add it to robots.txt, and submit it in Google Search Console.",
        ],
      };
    },
  },

  "llms-txt-generator": {
    fields: [
      { id: "name", label: "Site or product name", value: "IndieShip" },
      { id: "site", label: "Website", value: "https://indieship.com" },
      {
        id: "summary",
        label: "One-sentence summary",
        value:
          "A daily launch platform where indie makers launch products and get found.",
        wide: true,
      },
      {
        id: "pages",
        label: "Important pages",
        type: "textarea",
        rows: 6,
        hint: "Title | address | short note, one per line",
        value:
          "Pricing | https://indieship.com/pricing | Free and Premium launches\nFree tools | https://indieship.com/tools | Calculators and generators for founders\nBlog | https://indieship.com/blog | Launch guides",
      },
      {
        id: "details",
        label: "Extra details for AI assistants (optional)",
        type: "textarea",
        rows: 3,
        value: "",
      },
    ],
    run: (v) => {
      const pages = lines(v.pages)
        .map((l) => l.split("|").map((x) => x.trim()))
        .filter(([t, u]) => t && u)
        .map(([t, u, note]) => `- [${t}](${u})${note ? `: ${note}` : ""}`);
      const text = [
        `# ${or(v.name, "Your site")}`,
        "",
        `> ${or(v.summary, "What your site is, in one sentence.")}`,
        "",
        v.details.trim(),
        v.details.trim() ? "" : "",
        "## Pages",
        "",
        ...pages,
        "",
        v.site.trim() ? `Website: ${v.site.trim()}` : "",
      ]
        .join("\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
      return {
        code: { text, label: "llms.txt", download: "llms.txt" },
        notes: [
          "Put it at your site's root (example.com/llms.txt). It gives AI assistants a clean summary of your site and its key pages.",
        ],
      };
    },
  },

  "ai-search-readiness-checker": {
    fields: [
      {
        id: "html",
        label: "Your page's HTML",
        type: "textarea",
        rows: 12,
        hint: "Open your page, view the source, and paste it here",
        value:
          '<title>Acme — invoices for freelancers</title>\n<meta name="description" content="Send invoices in seconds.">\n<h1>Invoices for freelancers</h1>\n<p>Acme helps freelancers send invoices and get paid faster.</p>\n<h2>How much does Acme cost?</h2>\n<p>Acme is free for up to 5 clients.</p>',
      },
    ],
    run: (v) => {
      const h = v.html;
      const text = h
        .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ");
      const paras = [...h.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(
        (m) => words(m[1].replace(/<[^>]+>/g, " ")).length,
      );
      const questions = [
        ...h.matchAll(/<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/gi),
      ].filter((m) => m[1].includes("?")).length;
      const checks: [boolean, string, string][] = [
        [
          /<title>[^<]{10,}<\/title>/i.test(h),
          "Page title",
          "Add a clear <title> that says what the page is about.",
        ],
        [
          /name=["']description["']/i.test(h),
          "Meta description",
          "Add a meta description that sums up the page.",
        ],
        [
          (h.match(/<h1[\s>]/gi) ?? []).length === 1,
          "One H1 heading",
          "Use exactly one <h1> that names the topic.",
        ],
        [
          (h.match(/<h2[\s>]/gi) ?? []).length >= 2,
          "Sections with H2 headings",
          "Split the page into sections with <h2> headings.",
        ],
        [
          questions >= 1,
          "Question headings",
          "Add headings phrased as questions people ask, answered right below.",
        ],
        [
          /application\/ld\+json/i.test(h),
          "Structured data",
          "Add JSON-LD schema (FAQ, Product or Organization).",
        ],
        [
          paras.length > 0 && paras.filter((n) => n > 80).length === 0,
          "Short paragraphs",
          "Keep paragraphs under about 80 words so they can be quoted.",
        ],
        [
          words(text).length >= 300,
          "Enough content",
          "Pages under 300 words rarely get cited. Answer the topic fully.",
        ],
        [
          /<(ul|ol|table)[\s>]/i.test(h),
          "Lists or tables",
          "Use lists or tables for steps, features and comparisons.",
        ],
        [
          !/noindex/i.test(h),
          "Indexable",
          "Remove noindex so search engines and AI tools can read the page.",
        ],
      ];
      const passed = checks.filter((c) => c[0]).length;
      return {
        stats: [
          {
            label: "AI search score",
            value: `${passed * 10}/100`,
            tone: passed >= 8 ? "good" : passed >= 5 ? "ok" : "bad",
          },
          { label: "Words", value: int(words(text).length) },
          { label: "Question headings", value: String(questions) },
        ],
        items: checks.map(([ok, name, fix]) => ({
          text: ok ? `✓ ${name}` : `✗ ${name}: ${fix}`,
        })),
      };
    },
  },
};
