import { toolkit } from "./toolkit";

// When the free tools' pages last changed (for the sitemap)
export const TOOLS_UPDATED = "2026-11-27";

export type ToolCategory =
  "launch" | "copy" | "seo" | "calculators" | "branding" | "developer";

export const toolCategories: {
  id: ToolCategory;
  name: string;
  blurb: string;
  seoTitle: string;
}[] = [
  {
    id: "launch",
    name: "Launch planning",
    blurb: "Plan your launch day, check your copy and get your listing ready.",
    seoTitle: "Free product launch tools",
  },
  {
    id: "copy",
    name: "Marketing copy generators",
    blurb:
      "Launch posts, emails, pitches and descriptions, written from your details in seconds.",
    seoTitle: "Free marketing copy generators for startups",
  },
  {
    id: "seo",
    name: "SEO and AI search",
    blurb:
      "Get found on Google and in AI answers: counters, checkers, schema and file generators.",
    seoTitle: "Free SEO tools and AI search tools",
  },
  {
    id: "calculators",
    name: "SaaS and startup calculators",
    blurb:
      "MRR, churn, LTV, CAC, runway, pricing and more, with the formulas explained.",
    seoTitle: "Free SaaS metrics and startup calculators",
  },
  {
    id: "branding",
    name: "Branding and design",
    blurb: "Names, domains, colors, contrast, gradients and favicons.",
    seoTitle: "Free branding and design tools for startups",
  },
  {
    id: "developer",
    name: "Developer utilities",
    blurb:
      "Format, encode, convert and generate the small things every build needs.",
    seoTitle: "Free developer tools online",
  },
];

export type Tool = {
  slug: string;
  name: string;
  category: ToolCategory;
  // Short line for cards and llms.txt
  summary: string;
  // Search-focused title and description for the tool page
  seoTitle: string;
  seoDescription: string;
  icon:
    | "checklist"
    | "tagline"
    | "meta"
    | "badge"
    | "name"
    | "checker"
    | "planner"
    | "calculator"
    | "search"
    | "megaphone"
    | "palette"
    | "code"
    | "clock";
};

const builtIn: Tool[] = [
  {
    slug: "launch-checklist",
    category: "launch",
    name: "Product Launch Checklist",
    summary:
      "A step-by-step checklist for before, during and after your product launch. Saves your progress.",
    seoTitle: "Free Product Launch Checklist (2026) — 40 steps",
    seoDescription:
      "Free interactive product launch checklist for startups and indie makers: 40 steps for before, during and after launch day. Tick items off and your progress is saved.",
    icon: "checklist",
  },
  {
    slug: "tagline-generator",
    category: "copy",
    name: "Startup Tagline Generator",
    summary:
      "Turn what your product does into ready-to-use taglines that fit launch directories.",
    seoTitle: "Free Startup Tagline Generator for Your Product",
    seoDescription:
      "Generate short, clear taglines for your startup or SaaS in seconds. Free, no sign-up. Every tagline is checked against the 60-character limit launch directories use.",
    icon: "tagline",
  },
  {
    slug: "meta-tag-generator",
    category: "seo",
    name: "Meta Tag Generator & Share Preview",
    summary:
      "Write your page title and description, see how they look on Google, X and LinkedIn, and copy the HTML.",
    seoTitle: "Free Meta Tag Generator & Social Preview",
    seoDescription:
      "Free meta tag generator: preview your page on Google, X (Twitter) and LinkedIn, check title and description length, and copy ready-to-paste HTML meta tags.",
    icon: "meta",
  },
  {
    slug: "startup-name-generator",
    category: "branding",
    name: "Startup Name Generator",
    summary:
      "Type a few keywords and get brandable names for your startup, each with a quick domain check.",
    seoTitle: "Free Startup Name Generator — brandable ideas",
    seoDescription:
      "Generate brandable startup and SaaS name ideas from your keywords. Free, no sign-up, with a one-click .com domain check for every name.",
    icon: "name",
  },
  {
    slug: "launch-copy-checker",
    category: "launch",
    name: "Launch Copy Checker",
    summary:
      "Score your tagline and description out of 100 and get simple tips to make them clearer.",
    seoTitle: "Free Tagline & Product Description Checker",
    seoDescription:
      "Check your product tagline and description before you launch. Get a score out of 100 with tips on length, clarity, buzzwords and audience. Free, no sign-up.",
    icon: "checker",
  },
  {
    slug: "launch-date-planner",
    category: "launch",
    name: "Launch Date Planner",
    summary:
      "Pick your launch day and get a dated, step-by-step plan you can copy or add to your calendar.",
    seoTitle: "Free Product Launch Timeline & Date Planner",
    seoDescription:
      "Pick your launch date and get a day-by-day product launch timeline, from 4 weeks before to 2 weeks after. Copy it or add it to your calendar. Free.",
    icon: "planner",
  },
  {
    slug: "launch-badge",
    category: "launch",
    name: "Launch Badge Generator",
    summary:
      "Pick a style and copy a 'Featured on IndieShip' badge for your website.",
    seoTitle: "Launch Badge Generator",
    seoDescription:
      "Free 'Featured on IndieShip' badges with live upvotes for your website in light, dark and violet styles.",
    icon: "badge",
  },
];

// The 7 hand-built tools, then the toolkit's (one shared page each)
export const tools: Tool[] = [
  ...builtIn,
  ...toolkit.map(
    ({ slug, name, category, summary, seoTitle, seoDescription, icon }) => ({
      slug,
      name,
      category,
      summary,
      seoTitle,
      seoDescription,
      icon,
    }),
  ),
];

export const toolsIn = (category: ToolCategory) =>
  tools.filter((t) => t.category === category);

export function toolHref(t: Tool) {
  // The badge tool lives on the existing badges page
  return t.slug === "launch-badge" ? "/badges" : `/tools/${t.slug}`;
}
