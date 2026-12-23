"use server";

import { updateTag } from "next/cache";
import { logAdmin } from "../adminData";
import { adminForAction } from "../adminGuard";
import { allCenterAds } from "../centerAds";
import { dayLabel, dayNumber } from "../days";
import { AD_TAGLINE_MAX, HOME_AD_DAYS } from "../growth";
import { ownMedia } from "../media";
import { db } from "@/lib/db";

type Result = { ok: true } | { ok: false; error: string };
const denied = { ok: false, error: "Admins only." } as const;

// Puts a paid ad on the home page. It comes off by itself after its last day.
export async function addCenterAd(input: {
  brand: string;
  tagline: string;
  link: string;
  logoUrl: string | null;
  startDay: number;
  days: number;
}): Promise<Result> {
  // Every admin check: email, confirmed account, authenticator code
  const me = await adminForAction();
  if (!me) return denied;
  const brand = String(input.brand ?? "").trim();
  const tagline = String(input.tagline ?? "").trim();
  const link = String(input.link ?? "").trim();
  const start = Number(input.startDay);
  const days = Number(input.days);
  if (!brand || brand.length > 60)
    return { ok: false, error: "Name: 1 to 60 characters." };
  if (!tagline || tagline.length > AD_TAGLINE_MAX)
    return { ok: false, error: `Tagline: 1 to ${AD_TAGLINE_MAX} characters.` };
  if (!/^https?:\/\/\S+\.\S+/.test(link) || link.length > 200)
    return { ok: false, error: "Website: a full link, like https://site.com" };
  const today = dayNumber(new Date());
  if (!Number.isInteger(start) || start < today || start > today + 180)
    return { ok: false, error: "Pick a start date from today on." };
  if (!HOME_AD_DAYS.includes(days))
    return { ok: false, error: "Pick how long it runs." };
  if (input.logoUrl && !ownMedia(input.logoUrl, me.id))
    return { ok: false, error: "Upload the logo here first." };

  const ads = await allCenterAds();
  if (!ads)
    return { ok: false, error: "Run database migration 0010 (ads) first." };
  const end = start + days - 1;
  const clash = ads.find((a) => a.startDay <= end && a.endDay >= start);
  if (clash)
    return {
      ok: false,
      error: `${clash.brand} already has ${dayLabel(clash.startDay)} to ${dayLabel(clash.endDay)}. Pick another start date.`,
    };

  const { error } = await db().from("center_ads").insert({
    brand,
    tagline,
    link,
    logo_url: input.logoUrl || null,
    start_day: start,
    end_day: end,
  });
  if (error) return { ok: false, error: "Couldn't save the ad." };
  updateTag("ads");
  await logAdmin(me, "add ad", brand, `${days} days from ${dayLabel(start)}`);
  return { ok: true };
}

// Takes an ad off the site now, or cancels one that hasn't started
export async function endCenterAd(id: string): Promise<Result> {
  const me = await adminForAction();
  if (!me) return denied;
  const { error } = await db()
    .from("center_ads")
    .update({ end_day: dayNumber(new Date()) - 1 })
    .eq("id", id);
  if (error) return { ok: false, error: "Couldn't end the ad." };
  updateTag("ads");
  await logAdmin(me, "end ad", id);
  return { ok: true };
}
