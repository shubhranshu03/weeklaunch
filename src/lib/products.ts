import "server-only";
import { unstable_cache } from "next/cache";
import {
  FREE_QUEUE_WEEKS,
  PREMIUM_CAPACITY,
  WEEK_CAPACITY,
  type LaunchStatus,
  type Product,
} from "./data";
import type { GetFrom, Platform, PriceModel } from "./platforms";
import { supabaseConfigured } from "./supabase/env";

import {
  currentWeek,
  weekKey,
  weekNumber,
  weeksAround,
  type Week,
} from "./weeks";
import { db } from "@/lib/db";

export type ProductRowDb = {
  id: string;
  slug: string;
  maker_id: string | null;
  maker_name: string;
  name: string;
  tagline: string;
  description: string;
  website: string;
  tags: string[];
  logo_glyph: string;
  logo_from: string;
  logo_to: string;
  logo_fg: string | null;
  logo_url: string | null;
  screenshots: string[];
  highlights: string[] | null;
  share_links?: string[] | null;
  faqs: { q: string; a: string }[] | null;
  plan: "free" | "premium";
  boosted: boolean;
  status: LaunchStatus;
  launch_year: number;
  launch_week: number;
  verified: boolean;
  upvotes_count: number;
  comments_count: number;
  rating_score: number | null;
  rating_count: number;
  created_at: string;
  // Missing until migration 007 has run
  platform?: Platform | null;
  price_model?: PriceModel | null;
  get_from?: GetFrom[] | null;
  apple_silicon?: boolean | null;
  // Missing until migration 008 has run
  badge_verified_at?: string | null;
  // Missing until migration 010 has run
  is_sample?: boolean | null;
  maker?: {
    name: string;
    handle: string;
    avatar_url: string | null;
    verified: boolean;
  } | null;
};

const select =
  "*, maker:profiles!products_maker_id_fkey(name, handle, avatar_url, verified)";

export function toProduct(r: ProductRowDb): Product {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    tagline: r.tagline,
    description: r.description,
    website: r.website,
    tags: r.tags,
    upvotes: r.upvotes_count,
    comments: r.comments_count,
    rating:
      r.rating_score != null
        ? { score: Number(r.rating_score), count: r.rating_count }
        : undefined,
    // A verified maker's tick shows on all of their launches
    verified: r.verified || !!r.maker?.verified,
    premium: r.plan === "premium",
    boosted: r.boosted,
    logo: {
      glyph: r.logo_glyph,
      from: r.logo_from,
      to: r.logo_to,
      fg: r.logo_fg ?? undefined,
      url: r.logo_url ?? undefined,
    },
    screenshots: r.screenshots,
    // Only shown while the launch is Premium
    highlights: r.plan === "premium" ? (r.highlights ?? []) : [],
    faqs: r.plan === "premium" ? (r.faqs ?? []) : [],
    week: r.launch_week,
    year: r.launch_year,
    maker: r.maker
      ? {
          name: r.maker.name || r.maker.handle,
          handle: r.maker.handle,
          avatar: r.maker.avatar_url ?? undefined,
          verified: r.maker.verified,
        }
      : { name: r.maker_name || "A maker" },
    app: {
      platform: r.platform ?? "web",
      priceModel: r.price_model ?? null,
      getFrom: r.get_from ?? [],
      appleSilicon: r.apple_silicon ?? null,
    },
    badgeVerified: !!r.badge_verified_at,
    sample: !!r.is_sample,
  };
}

// Premium launches are pinned first, then the most upvoted
const byRank = (a: Product, b: Product) =>
  Number(b.premium) - Number(a.premium) || b.upvotes - a.upvotes;

// ─── Public, cached reads ───────────────────────────────────

// The week tabs on the home page, worked out fresh every hour
export async function getBoardWeeks(): Promise<Week[]> {
  return unstable_cache(getBoardWeeksUncached, ["getBoardWeeks"], {
    revalidate: 3600,
  })();
}
async function getBoardWeeksUncached(): Promise<Week[]> {
  return weeksAround(new Date(), 4, 3);
}

// The current week; cached like the tabs so pages stay fast
export async function getCurrentWeek() {
  return unstable_cache(getCurrentWeekUncached, ["getCurrentWeek"], {
    revalidate: 3600,
  })();
}
async function getCurrentWeekUncached() {
  return currentWeek(new Date());
}

export async function getBoard(weeks: Week[]) {
  return unstable_cache(getBoardUncached, ["getBoard"], {
    revalidate: 60,
    tags: ["products"],
  })(weeks);
}
async function getBoardUncached(weeks: Week[]) {
  const board: Record<string, Product[]> = {};
  for (const w of weeks) board[weekKey(w)] = [];
  if (!supabaseConfigured) return board;

  const years = [...new Set(weeks.map((w) => w.year))];
  const { data } = await db()
    .from("products")
    .select(select)
    .eq("status", "approved")
    .in("launch_year", years)
    .in(
      "launch_week",
      weeks.map((w) => w.number),
    )
    .limit(1000);

  for (const r of (data ?? []) as ProductRowDb[]) {
    const key = `${r.launch_year}-${r.launch_week}`;
    board[key]?.push(toProduct(r));
  }
  for (const key in board) board[key].sort(byRank);
  return board;
}

export async function getAllProducts(): Promise<Product[]> {
  return unstable_cache(getAllProductsUncached, ["getAllProducts"], {
    revalidate: 60,
    tags: ["products"],
  })();
}
async function getAllProductsUncached(): Promise<Product[]> {
  if (!supabaseConfigured) return [];
  const { data } = await db()
    .from("products")
    .select(select)
    .eq("status", "approved")
    // Launches stay hidden until Monday of their week
    .lte("launch_week", weekNumber(new Date()))
    .order("upvotes_count", { ascending: false })
    .limit(1000);
  return ((data ?? []) as ProductRowDb[]).map(toProduct);
}

export async function getMacApps(): Promise<Product[]> {
  return unstable_cache(getMacAppsUncached, ["getMacApps"], {
    revalidate: 60,
    tags: ["products"],
  })();
}
async function getMacAppsUncached(): Promise<Product[]> {
  return (await getAllProducts()).filter((p) => p.app.platform === "mac");
}

export async function getProduct(slug: string): Promise<Product | null> {
  return unstable_cache(getProductUncached, ["getProduct"], {
    revalidate: 60,
    tags: ["products", `product:${slug}`],
  })(slug);
}
async function getProductUncached(slug: string): Promise<Product | null> {
  if (!supabaseConfigured) return null;
  const { data } = await db()
    .from("products")
    .select(select)
    .eq("slug", slug)
    .eq("status", "approved")
    .lte("launch_week", weekNumber(new Date()))
    .maybeSingle<ProductRowDb>();
  return data ? toProduct(data) : null;
}

// A launch that isn't live yet (in review, or approved for a later week), so its
// shared link can show a "coming soon" page and share card. Only what makers
// would share anyway: name, tagline, logo, week and maker.
export async function getUpcomingLaunch(slug: string) {
  return unstable_cache(getUpcomingLaunchUncached, ["getUpcomingLaunch"], {
    revalidate: 60,
    tags: ["products", `product:${slug}`],
  })(slug);
}
async function getUpcomingLaunchUncached(slug: string) {
  if (!supabaseConfigured) return null;
  const { data } = await db()
    .from("products")
    .select(select)
    .eq("slug", slug)
    .in("status", ["pending_review", "approved"])
    .maybeSingle<ProductRowDb>();
  if (!data) return null;
  const p = toProduct(data);
  return {
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    logo: p.logo,
    week: p.week,
    premium: p.premium,
    maker: p.maker,
    live: data.status === "approved" && p.week <= weekNumber(new Date()),
  };
}

export type PublicMaker = {
  id: string;
  handle: string;
  name: string;
  avatar_url: string | null;
  bio: string;
  location: string;
  website: string;
  x_handle: string;
  verified: boolean;
  created_at: string;
};

// A maker's public profile and their live launches (nothing private like email)
export async function getMaker(handle: string) {
  return unstable_cache(getMakerUncached, ["getMaker"], {
    revalidate: 60,
    tags: ["products", `maker:${handle}`],
  })(handle);
}
async function getMakerUncached(handle: string) {
  if (!supabaseConfigured) return null;
  const database = db();
  const { data: maker } = await database
    .from("profiles")
    .select(
      "id, handle, name, avatar_url, bio, location, website, x_handle, verified, created_at",
    )
    .eq("handle", handle.toLowerCase())
    .maybeSingle<PublicMaker>();
  if (!maker) return null;

  const { data } = await database
    .from("products")
    .select(select)
    .eq("maker_id", maker.id)
    .eq("status", "approved")
    .lte("launch_week", weekNumber(new Date()))
    .order("launch_week", { ascending: false });
  return {
    maker,
    launches: ((data ?? []) as ProductRowDb[]).map(toProduct),
  };
}

// Makers with at least one live launch, for the sitemap
export async function getMakerHandles(): Promise<string[]> {
  return unstable_cache(getMakerHandlesUncached, ["getMakerHandles"], {
    revalidate: 3600,
    tags: ["products"],
  })();
}
async function getMakerHandlesUncached(): Promise<string[]> {
  const products = await getAllProducts();
  return [
    ...new Set(
      products.map((p) => p.maker.handle).filter((h): h is string => !!h),
    ),
  ];
}

// Last week's top 3, for the right column
export async function getLastWeekBest() {
  return unstable_cache(getLastWeekBestUncached, ["getLastWeekBest"], {
    revalidate: 60,
    tags: ["products"],
  })();
}
async function getLastWeekBestUncached() {
  const recent = weeksAround(new Date(), 1, 0);
  // In Week 1 there's no last week yet
  if (recent.length < 2) return { week: recent[0], products: [] };
  const last = recent[0];
  const board = await getBoard([last]);
  // Winners are decided by votes alone: being pinned doesn't make a winner
  const products = board[weekKey(last)]
    .filter((p) => p.upvotes > 0)
    .sort((a, b) => b.upvotes - a.upvotes)
    .slice(0, 3);
  return { week: last, products };
}

export type CommentItem = {
  id: string;
  body: string;
  created_at: string;
  user_id: string;
  author: {
    name: string;
    handle: string;
    avatar_url: string | null;
    verified?: boolean;
  };
};

export async function getComments(productId: string): Promise<CommentItem[]> {
  return unstable_cache(getCommentsUncached, ["getComments"], {
    revalidate: 60,
    tags: [`comments:${productId}`],
  })(productId);
}
async function getCommentsUncached(productId: string): Promise<CommentItem[]> {
  if (!supabaseConfigured) return [];
  const { data } = await db()
    .from("comments")
    .select(
      "id, body, created_at, user_id, author:profiles(name, handle, avatar_url, verified)",
    )
    .eq("product_id", productId)
    .order("created_at", { ascending: false })
    .limit(200);
  return (data ?? []) as unknown as CommentItem[];
}

// ─── Server-only reads (not cached) ─────────────────────────

export type WeekLoad = { premium: number; total: number; boosted: boolean };

// Launches booked per week, free and Premium, and whether its one Boost is
// taken. Rejected launches don't count, and an unpaid checkout only holds its
// spot for an hour. `exceptId` leaves out one launch (the one being paid for).
export async function weekLoad(weeks: Week[], exceptId?: string) {
  const load: Record<string, WeekLoad> = {};
  for (const w of weeks)
    load[weekKey(w)] = { premium: 0, total: 0, boosted: false };
  if (!supabaseConfigured || weeks.length === 0) return load;

  const hourAgo = new Date(Date.now() - 3_600_000).toISOString();
  const years = [...new Set(weeks.map((w) => w.year))];
  const numbers = weeks.map((w) => w.number);
  const admin = db();
  const [{ data: products }, { data: boosts }] = await Promise.all([
    admin
      .from("products")
      .select("id, launch_year, launch_week, plan, boosted, status, created_at")
      .in("launch_year", years)
      .in("launch_week", numbers)
      .neq("status", "rejected")
      // Sample launches never take a real maker's spot
      .eq("is_sample", false),
    // A Boost checkout in progress holds the week's sponsor spot too
    admin
      .from("payments")
      .select("product_id, product:products!inner(launch_year, launch_week)")
      .eq("boost", true)
      .eq("status", "pending")
      .gte("created_at", hourAgo)
      .in("product.launch_year", years)
      .in("product.launch_week", numbers),
  ]);

  for (const r of products ?? []) {
    if (r.id === exceptId) continue;
    const l = load[`${r.launch_year}-${r.launch_week}`];
    if (!l) continue;
    if (r.boosted) l.boosted = true;
    if (r.status === "pending_payment" && r.created_at < hourAgo) continue;
    l.total++;
    if (r.plan === "premium") l.premium++;
  }
  for (const b of (boosts ?? []) as unknown as {
    product_id: string;
    product: { launch_year: number; launch_week: number };
  }[]) {
    if (b.product_id === exceptId) continue;
    const l = load[`${b.product.launch_year}-${b.product.launch_week}`];
    if (l) l.boosted = true;
  }
  return load;
}

// Premium spots still open in a week: limited by both caps
export const premiumLeft = (l: WeekLoad) =>
  Math.max(0, Math.min(PREMIUM_CAPACITY - l.premium, WEEK_CAPACITY - l.total));

// Spots still open in each week, for the "sold out" stamp on the home page.
// Cached for a few minutes so the home page stays fast.
export type WeekSpace = { left: number; premiumLeft: number };
export async function getWeekSpace(weeks: Week[]) {
  return unstable_cache(getWeekSpaceUncached, ["getWeekSpace"], {
    revalidate: 60,
    tags: ["products"],
  })(weeks);
}
async function getWeekSpaceUncached(weeks: Week[]) {
  const load = await weekLoad(weeks);
  const space: Record<string, WeekSpace> = {};
  for (const key in load)
    space[key] = {
      left: Math.max(0, WEEK_CAPACITY - load[key].total),
      premiumLeft: premiumLeft(load[key]),
    };
  return space;
}

// Free launches queue 3 weeks out, or the first later week with room
export async function nextFreeWeek(): Promise<Week | null> {
  const weeks = weeksAround(new Date(), 0, FREE_QUEUE_WEEKS + 12).slice(
    FREE_QUEUE_WEEKS,
  );
  const load = await weekLoad(weeks);
  return weeks.find((w) => load[weekKey(w)].total < WEEK_CAPACITY) ?? null;
}

// Every launch of one maker, any status
export async function getMakerLaunches(userId: string) {
  const { data } = await db()
    .from("products")
    .select(select)
    .eq("maker_id", userId)
    .order("created_at", { ascending: false });
  return ((data ?? []) as ProductRowDb[]).map((r) => ({
    product: toProduct(r),
    status: r.status,
    shareLinks: r.share_links ?? [],
  }));
}
