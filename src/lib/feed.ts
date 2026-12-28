import "server-only";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import type { Product } from "./data";
import {
  dayLabel,
  dayNumber,
  monthRange,
  periodRange,
  weekRange,
  type Period,
  type Range,
} from "./days";
import { isFeatured } from "./featured";
import { getAllProducts } from "./products";

// ─── Awards ─────────────────────────────────────────────────
// #1–#3 of each finished day, week and month, among launches of that period,
// by votes (a launch needs at least one vote to place). Today's, this week's
// and this month's places aren't final, so they show as live ranks instead.

export type Award = {
  period: Period;
  rank: 1 | 2 | 3;
  from: number;
  label: string;
};

const periodName = { day: "Day", week: "Week", month: "Month" } as const;
export const awardTitle = (a: Award) =>
  `#${a.rank} Product of the ${periodName[a.period]}`;

// Most votes first; on a tie the earlier submission places higher
const byVotes = (a: Product, b: Product) => b.upvotes - a.upvotes;

function podium(products: Product[]) {
  return products
    .filter((p) => p.upvotes > 0)
    .sort(byVotes)
    .slice(0, 3);
}

function inRange(products: Product[], r: Range) {
  return products.filter((p) => p.day >= r.from && p.day <= r.to);
}

export function computeAwards(all: Product[], today: number) {
  // Sample launches never win an award
  const products = all.filter((p) => !p.sample);
  const awards = new Map<string, Award[]>();
  const add = (p: Product, a: Award) =>
    awards.set(p.slug, [...(awards.get(p.slug) ?? []), a]);

  const seen = new Set<string>();
  for (const period of ["day", "week", "month"] as const) {
    for (const p of products) {
      const r = periodRange(period, p.day);
      const key = `${period}-${r.from}`;
      // Only finished periods, and each one once
      if (r.to >= today || seen.has(key)) continue;
      seen.add(key);
      podium(inRange(products, r)).forEach((w, i) =>
        add(w, {
          period,
          rank: (i + 1) as 1 | 2 | 3,
          from: r.from,
          label: r.label,
        }),
      );
    }
  }
  return awards;
}

// ─── Home feed ──────────────────────────────────────────────

// A paid launch is featured (pinned, marked "Featured") for its first 7 days
export { FEATURE_DAYS, isFeatured } from "./featured";

export type FeedSection = {
  title: string;
  hint: string;
  products: Product[];
  // A ranking by votes (Today, This week…), shown as "top 4" with numbers
  ranked?: boolean;
};

export type HomeFeed = {
  today: number;
  todayLabel: string;
  // Live launches of today: featured first, then by votes
  launches: Product[];
  // Earlier launches under today's, so the list always shows at least
  // HOME_MIN_LAUNCHES products, the latest to join the home page first
  more: Product[];
  top: FeedSection[];
  recent: Product[];
  trending: Product[];
  // What the Trending list covers (it widens on quiet weeks)
  trendingHint: string;
  featured: Product[];
  // Today's Boost: the sponsor card in the feed
  boosted: Product | null;
  // Final awards by product slug
  awards: Record<string, Award[]>;
  stats: { launches: number; makers: number; votes: number };
  // Real launches per day over the last 30 days, oldest first, and their upvotes
  pulse: { byDay: number[]; launches: number; votes: number };
};

// The home page lists at least this many launches: today's, then earlier ones
export const HOME_MIN_LAUNCHES = 20;

// Premium launches, and free ones whose badge is verified
export const onHomePage = (p: Product) =>
  p.premium || !!p.badgeVerified || p.sample;

// The day a launch joined the home page: its launch day, or later if its badge
// was verified (or an admin put it there) after that. Without this an older
// launch put on the home page never showed: 20 newer ones came first.
export const homeDay = (p: Product) => Math.max(p.day, p.badgeDay ?? 0);

// Read once per request, however many parts of the page ask (each cached read
// is a round trip to R2 and D1)
export const getHomeFeed = cache(async (): Promise<HomeFeed> => {
  return unstable_cache(getHomeFeedUncached, ["getHomeFeed"], {
    revalidate: 60,
    tags: ["products"],
  })();
});
async function getHomeFeedUncached(): Promise<HomeFeed> {
  const everything = await getAllProducts();
  const today = dayNumber(new Date());
  // Free launches join the home page lists once their IndieShip badge is
  // verified; until then they're on their own page, categories and search
  const all = everything.filter(onHomePage);

  const day = (n: number) => all.filter((p) => p.day === n);
  const week = weekRange(today);
  const month = monthRange(today);
  const top = (list: Product[], n: number) =>
    [...list].sort(byVotes).slice(0, n);

  const launches = day(today).sort(
    (a, b) =>
      Number(isFeatured(b, today)) - Number(isFeatured(a, today)) ||
      byVotes(a, b),
  );

  const sections: FeedSection[] = [
    { title: "Today", hint: dayLabel(today), products: top(day(today), 4) },
    {
      title: "Yesterday",
      hint: dayLabel(today - 1),
      products: top(day(today - 1), 3),
    },
    {
      title: "This week",
      hint: week.label,
      products: top(inRange(all, week), 3),
    },
    {
      title: "This month",
      hint: month.label,
      products: top(inRange(all, month), 3),
    },
  ]
    .filter((s) => s.products.length > 0)
    .map((s) => ({ ...s, ranked: true }));

  // A quiet day (or the first days of a new week or month) shouldn't leave
  // the home page empty: show the newest launches and the all-time best
  const live = all.filter((p) => p.day <= today);
  const newest = [...live]
    .sort((a, b) => b.day - a.day || byVotes(a, b))
    .slice(0, 5);
  if (!sections.some((s) => s.title === "Today") && newest.length)
    sections.splice(Math.min(1, sections.length), 0, {
      title: "Latest launches",
      hint: "Newest first",
      products: newest,
    });
  if (sections.length < 3 && live.length)
    sections.push({
      title: "Top launches of all time",
      hint: "Most upvoted ever",
      products: top(live, 5),
      ranked: true,
    });

  // Most votes among launches of the last 7 days; on a quiet week, the last
  // 30 days, then all time, so the list is never empty
  const within = (days: number) =>
    all.filter((p) => !p.sample && p.upvotes > 0 && today - p.day < days);
  const [trending, trendingHint] =
    within(7).length >= 3
      ? [top(within(7), 8), "Most upvoted launches of the last 7 days"]
      : within(30).length >= 3
        ? [top(within(30), 8), "Most upvoted launches of the last 30 days"]
        : [top(within(Infinity), 8), "Most upvoted launches"];
  const recent = [...all]
    .sort((a, b) => b.day - a.day || byVotes(a, b))
    .slice(0, 30);
  const more = live
    .filter((p) => p.day < today && !p.sample)
    .sort((a, b) => homeDay(b) - homeDay(a) || b.day - a.day || byVotes(a, b))
    .slice(0, Math.max(0, HOME_MIN_LAUNCHES - launches.length));

  return {
    today,
    todayLabel: dayLabel(today),
    launches,
    more,
    top: sections,
    recent,
    trending,
    trendingHint,
    // Premium launches for their first 7 days, newest first
    featured: all
      .filter((p) => isFeatured(p, today))
      .sort((a, b) => b.day - a.day || byVotes(a, b)),
    // A Boost shows for 7 days from its launch day
    boosted:
      all
        .filter((p) => p.boosted && p.day <= today && today - p.day < 7)
        .sort((a, b) => b.day - a.day)[0] ?? null,
    awards: Object.fromEntries(computeAwards(everything, today)),
    pulse: (() => {
      const real = everything.filter(
        (p) => !p.sample && p.day <= today && today - p.day < 30,
      );
      return {
        byDay: Array.from(
          { length: 30 },
          (_, i) => real.filter((p) => p.day === today - 29 + i).length,
        ),
        launches: real.length,
        votes: real.reduce((n, p) => n + p.upvotes, 0),
      };
    })(),
    // Real numbers only: sample launches (made-up demo data) are left out
    stats: (() => {
      const real = everything.filter((p) => !p.sample);
      return {
        launches: real.length,
        makers: new Set(real.map((p) => p.maker.handle ?? p.maker.name)).size,
        votes: real.reduce((n, p) => n + p.upvotes, 0),
      };
    })(),
  };
}

// Final awards of one launch, for its page
export async function getAwardsFor(slug: string): Promise<Award[]> {
  return unstable_cache(getAwardsForUncached, ["getAwardsFor"], {
    revalidate: 60,
    tags: ["products"],
  })(slug);
}
async function getAwardsForUncached(slug: string): Promise<Award[]> {
  const all = await getAllProducts();
  return computeAwards(all, dayNumber(new Date())).get(slug) ?? [];
}

// ─── Hall of Fame ───────────────────────────────────────────

export type FameEntry = { award: Award; product: Product };

// Every #1–#3 of every finished month, week and day, newest first
export const getHallOfFame = cache(async () => {
  return unstable_cache(getHallOfFameUncached, ["getHallOfFame"], {
    revalidate: 60,
    tags: ["products"],
  })();
});
async function getHallOfFameUncached() {
  const all = await getAllProducts();
  const awards = computeAwards(all, dayNumber(new Date()));
  const bySlug = new Map(all.map((p) => [p.slug, p]));
  const entries: FameEntry[] = [];
  for (const [slug, list] of awards)
    for (const award of list)
      entries.push({ award, product: bySlug.get(slug)! });
  const sorted = (period: Period) =>
    entries
      .filter((e) => e.award.period === period)
      .sort(
        (a, b) => b.award.from - a.award.from || a.award.rank - b.award.rank,
      );
  return { month: sorted("month"), week: sorted("week"), day: sorted("day") };
}
