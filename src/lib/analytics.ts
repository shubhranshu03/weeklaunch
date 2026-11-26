import "server-only";
import { dayNumber } from "./days";
import { db } from "@/lib/db";

// Launch analytics: product page views and clicks to the maker's website, with
// where visitors came from. Rows live in launch_events (D1 migration 0005);
// until that table exists, tracking quietly does nothing.

export type EventKind = "view" | "click";

const known: [RegExp, string][] = [
  [/(^|\.)google\./, "google"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
  [/(^|\.)(x|twitter)\.com$|^t\.co$/, "x"],
  [/(^|\.)linkedin\.com$|^lnkd\.in$/, "linkedin"],
  [/(^|\.)reddit\.com$/, "reddit"],
  [/(^|\.)producthunt\.com$/, "producthunt"],
  [/(^|\.)news\.ycombinator\.com$/, "hackernews"],
  [/(^|\.)facebook\.com$/, "facebook"],
  [/(^|\.)chatgpt\.com$|(^|\.)openai\.com$/, "chatgpt"],
  [/(^|\.)perplexity\.ai$/, "perplexity"],
  [/(^|\.)claude\.ai$/, "claude"],
];

// A short name for where the visitor came from
export function sourceOf(referrer: string | null, ownHost: string) {
  if (!referrer) return "direct";
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    if (host === ownHost.replace(/^www\./, "")) return "indieship";
    for (const [re, name] of known) if (re.test(host)) return name;
    return host.slice(0, 60);
  } catch {
    return "direct";
  }
}

const BOT =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse/i;
export const isBot = (ua: string | null) => !ua || BOT.test(ua);

export async function recordEvent(
  productId: string,
  kind: EventKind,
  source: string,
) {
  const { error } = await db()
    .from("launch_events")
    .insert({
      product_id: productId,
      kind,
      source,
      day: dayNumber(new Date()),
    });
  return !error;
}

export type LaunchStats = {
  available: boolean;
  days: number[];
  views: number[];
  clicks: number[];
  upvotes: number[];
  totals: { views: number; clicks: number; upvotes: number };
  sources: { source: string; views: number }[];
};

// The last 30 days for one launch
export async function launchStats(productId: string): Promise<LaunchStats> {
  const today = dayNumber(new Date());
  const from = Math.max(1, today - 29);
  const days = Array.from({ length: today - from + 1 }, (_, i) => from + i);
  const idx = (d: number) => d - from;
  const empty = () => days.map(() => 0);
  const admin = db();

  const [events, votes] = await Promise.all([
    admin
      .from("launch_events")
      .select("kind, source, day")
      .eq("product_id", productId)
      .gte("day", from)
      .limit(50000),
    admin
      .from("upvotes")
      .select("created_at")
      .eq("product_id", productId)
      .limit(50000),
  ]);

  const upvotes = empty();
  for (const v of (votes.data ?? []) as { created_at: string }[]) {
    const d = dayNumber(new Date(v.created_at));
    if (d >= from) upvotes[idx(d)]++;
  }

  const views = empty();
  const clicks = empty();
  const bySource = new Map<string, number>();
  for (const e of (events.data ?? []) as {
    kind: EventKind;
    source: string;
    day: number;
  }[]) {
    if (e.day < from || e.day > today) continue;
    if (e.kind === "view") {
      views[idx(e.day)]++;
      bySource.set(e.source, (bySource.get(e.source) ?? 0) + 1);
    } else clicks[idx(e.day)]++;
  }
  const sum = (a: number[]) => a.reduce((n, x) => n + x, 0);
  return {
    available: !events.error,
    days,
    views,
    clicks,
    upvotes,
    totals: { views: sum(views), clicks: sum(clicks), upvotes: sum(upvotes) },
    sources: [...bySource]
      .map(([source, views]) => ({ source, views }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 8),
  };
}
