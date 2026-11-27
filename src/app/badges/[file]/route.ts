import type { NextRequest } from "next/server";
import { awardTitle, getAwardsFor, type Award } from "@/lib/feed";
import { getProduct } from "@/lib/products";
import { BADGE_DEMO_SLUG, BADGE_HEIGHT, BADGE_WIDTH } from "@/lib/badge";

// The "Featured on IndieShip" image makers embed: /badges/<slug>.svg?theme=light
// It shows the launch's live upvote count, and its best award once it wins one.
const looks = {
  light: {
    bg: "#ffffff",
    border: "#e2e8f0",
    ink: "#0f172a",
    sub: "#64748b",
    mark: "#7c5cff",
    glyph: "#ffffff",
    line: "#e2e8f0",
    arrow: "#7c5cff",
  },
  dark: {
    bg: "#0f172a",
    border: "#334155",
    ink: "#ffffff",
    sub: "#94a3b8",
    mark: "#7c5cff",
    glyph: "#ffffff",
    line: "#334155",
    arrow: "#a78bfa",
  },
  brand: {
    bg: "#7c5cff",
    border: "#7c5cff",
    ink: "#ffffff",
    sub: "#e4dcff",
    mark: "#ffffff",
    glyph: "#7c5cff",
    line: "#a48cff",
    arrow: "#ffffff",
  },
};

// 1234 -> "1,234", 12345 -> "12.3k"
const count = (n: number) =>
  n >= 10_000
    ? `${(n / 1000).toFixed(n >= 100_000 ? 0 : 1).replace(/\.0$/, "")}k`
    : n.toLocaleString("en-US");

const order = { month: 0, week: 1, day: 2 } as const;
const best = (awards: Award[]) =>
  [...awards].sort(
    (a, b) => a.rank - b.rank || order[a.period] - order[b.period],
  )[0];

export async function GET(
  req: NextRequest,
  ctx: RouteContext<"/badges/[file]">,
) {
  const { file } = await ctx.params;
  if (!/^[a-z0-9-]{1,60}\.svg$/.test(file))
    return new Response("Not found", { status: 404 });
  const slug = file.slice(0, -4);

  const theme = req.nextUrl.searchParams.get("theme");
  const c = looks[theme === "dark" || theme === "brand" ? theme : "light"];

  // A live launch shows its upvotes; one that isn't live yet says "New".
  // The example on the badges page shows sample numbers.
  let votes: string;
  let label = "FEATURED ON";
  if (slug === BADGE_DEMO_SLUG) {
    votes = "128";
  } else {
    const [product, awards] = await Promise.all([
      getProduct(slug),
      getAwardsFor(slug),
    ]);
    votes = product ? count(product.upvotes) : "New";
    const top = best(awards);
    if (top) label = awardTitle(top).toUpperCase();
  }

  const W = BADGE_WIDTH;
  const H = BADGE_HEIGHT;
  const split = W - 62; // where the upvote box starts
  const mid = split + (W - split) / 2;
  const sans = "-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Featured on IndieShip, ${votes} upvotes">
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="10" fill="${c.bg}" stroke="${c.border}"/>
<rect x="10" y="11" width="32" height="32" rx="9" fill="${c.mark}"/>
<path d="M16.5 6.5v12h8.2zM14.5 9.5v9H9zM6.5 21h19l-2.8 4.5H9.3z" fill="${c.glyph}" transform="translate(10 11)"/>
<text x="52" y="23" fill="${c.sub}" font-family="${sans}" font-size="8" font-weight="700" letter-spacing="0.5">${label}</text>
<text x="51" y="41" fill="${c.ink}" font-family="${sans}" font-size="18" font-weight="800" letter-spacing="-0.3">IndieShip</text>
<line x1="${split}" y1="10" x2="${split}" y2="${H - 10}" stroke="${c.line}"/>
<path d="M${mid} 12l6.5 8h-13z" fill="${c.arrow}"/>
<text x="${mid}" y="40" text-anchor="middle" fill="${c.ink}" font-family="${sans}" font-size="${votes.length > 5 ? 12 : 15}" font-weight="800">${votes}</text>
</svg>`;

  return new Response(svg, {
    headers: {
      "content-type": "image/svg+xml; charset=utf-8",
      // Fresh enough to feel live, light on the server
      "cache-control": "public, max-age=300, s-maxage=300",
      "access-control-allow-origin": "*",
    },
  });
}
