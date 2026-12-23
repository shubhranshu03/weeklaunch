import "server-only";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import { db } from "@/lib/db";
import { dayNumber } from "./days";

// A paid sponsor card near the top of the home page feed
export type CenterAd = {
  id: string;
  brand: string;
  tagline: string;
  link: string;
  logoUrl: string | null;
  // Launch-day numbers; the ad shows from startDay to endDay, both included
  startDay: number;
  endDay: number;
};

type Row = {
  id: string;
  brand: string;
  tagline: string;
  link: string;
  logo_url: string | null;
  start_day: number;
  end_day: number;
};

const toAd = (r: Row): CenterAd => ({
  id: r.id,
  brand: r.brand,
  tagline: r.tagline,
  link: r.link,
  logoUrl: r.logo_url,
  startDay: r.start_day,
  endDay: r.end_day,
});

// The ad showing today, or null (also before migration 0010 has run)
export const getCenterAd = cache(async (): Promise<CenterAd | null> => {
  return unstable_cache(getCenterAdUncached, ["getCenterAd"], {
    revalidate: 60,
    tags: ["ads"],
  })();
});
async function getCenterAdUncached(): Promise<CenterAd | null> {
  const today = dayNumber(new Date());
  const { data, error } = await db()
    .from("center_ads")
    .select("*")
    .lte("start_day", today)
    .gte("end_day", today)
    .order("start_day", { ascending: false })
    .limit(1);
  if (error || !data?.length) return null;
  return toAd(data[0] as Row);
}

// Every ad for the admin page, newest first; null before the migration
export async function allCenterAds(): Promise<CenterAd[] | null> {
  const { data, error } = await db()
    .from("center_ads")
    .select("*")
    .order("start_day", { ascending: false })
    .limit(100);
  return error ? null : ((data ?? []) as Row[]).map(toAd);
}

// The first day from today with `days` free days in a row
export function nextFreeStart(ads: CenterAd[], days: number, today: number) {
  let start = today;
  for (const a of [...ads].sort((x, y) => x.startDay - y.startDay))
    if (a.endDay >= start && a.startDay < start + days) start = a.endDay + 1;
  return start;
}
