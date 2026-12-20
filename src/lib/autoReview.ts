import "server-only";
import { revalidateTag } from "next/cache";
import { findBadge } from "./badgeCheck";
import { dayNumber } from "./days";
import { pingLaunch } from "./indexnow";
import { db } from "@/lib/db";

// Runs on a schedule (every 15 minutes, see worker.ts) so nobody has to open the admin:
//  1. Free launches waiting for review: if the website opens, they're approved.
//     If our badge is on the site, they're also marked badge-verified (home page + dofollow).
//     Sites that don't open, and copies of a website that's already launched, stay
//     waiting for a person to look.
//  2. Recent free launches without the badge: if the maker has added it since, it's
//     found here, even if they never clicked "Verify badge".
// Each run checks only a few sites, to stay well inside the Workers limits per run.

const PER_RUN = 4;
// Approved free launches are re-checked for the badge for this many days around launch
const BADGE_WINDOW_DAYS = 14;

type Row = {
  id: string;
  slug: string;
  website: string;
  status: string;
  plan: string;
  launch_day: number;
  badge_verified_at: string | null;
  created_at: string;
};

export type AutoReviewResult = {
  checked: number;
  approved: string[];
  badgeFound: string[];
  waiting: { slug: string; why: string }[];
};

// One address per site, whatever the www, the trailing slash or the case
function siteKey(url: string) {
  try {
    const u = new URL(url);
    return `${u.hostname.replace(/^www\./, "").toLowerCase()}${u.pathname.replace(/\/+$/, "").toLowerCase()}`;
  } catch {
    return url.trim().toLowerCase();
  }
}

export async function runAutoReview(now = new Date()): Promise<AutoReviewResult> {
  const store = db();
  const today = dayNumber(now);
  const result: AutoReviewResult = { checked: 0, approved: [], badgeFound: [], waiting: [] };

  const { data, error } = await store
    .from("products")
    .select("id, slug, website, status, plan, launch_day, badge_verified_at, created_at")
    .eq("plan", "free")
    .in("status", ["pending_review", "approved"])
    .order("created_at", { ascending: true });
  if (error || !data) return result;
  const rows = data as Row[];

  // Websites that already have a live (approved) launch
  const { data: liveRows } = await store
    .from("products")
    .select("id, website")
    .eq("status", "approved");
  const liveSites = new Map<string, string>();
  for (const r of (liveRows ?? []) as { id: string; website: string }[])
    liveSites.set(siteKey(r.website), r.id);

  // Copies of a website that's already live stay waiting for a person. That
  // check needs no request, so it doesn't use up one of this run's few checks
  // (four old copies used to fill every run and block everything behind them).
  const waiting: Row[] = [];
  for (const r of rows) {
    if (r.status !== "pending_review") continue;
    const other = liveSites.get(siteKey(r.website));
    if (other && other !== r.id)
      result.waiting.push({ slug: r.slug, why: "same website as a live launch" });
    else waiting.push(r);
  }
  // Soonest launch day first, so today's launches are checked before later ones.
  // Launches more than 2 days overdue (their site kept failing) go last, so one
  // broken site can't hold a check every run.
  const overdue = (r: Row) => (r.launch_day < today - 2 ? 1 : 0);
  waiting.sort(
    (a, b) =>
      overdue(a) - overdue(b) ||
      a.launch_day - b.launch_day ||
      a.created_at.localeCompare(b.created_at),
  );
  const noBadge = rows.filter(
    (r) =>
      r.status === "approved" &&
      !r.badge_verified_at &&
      Math.abs(r.launch_day - today) <= BADGE_WINDOW_DAYS,
  );
  // Waiting launches first; the rest take turns, a few per run
  const turn = Math.floor(now.getTime() / (15 * 60 * 1000));
  const rotated = noBadge.length
    ? noBadge.map((_, i) => noBadge[(i + turn * PER_RUN) % noBadge.length])
    : [];
  const batch = [...waiting, ...rotated].slice(0, PER_RUN);

  for (const p of batch) {
    result.checked++;
    // Two new launches for the same website in one run: approve only the first
    if (p.status === "pending_review") {
      const other = liveSites.get(siteKey(p.website));
      if (other && other !== p.id) {
        result.waiting.push({ slug: p.slug, why: "same website as a live launch" });
        continue;
      }
    }
    const check = await findBadge(p.website, p.slug);
    if (check === "unreachable") {
      if (p.status === "pending_review")
        result.waiting.push({ slug: p.slug, why: "website didn't open" });
      continue;
    }
    const approve = p.status === "pending_review";
    const verify = check === "found" && !p.badge_verified_at;
    if (!approve && !verify) continue;

    const { error: saveError } = await store
      .from("products")
      .update({
        ...(approve && { status: "approved" }),
        ...(verify && { badge_verified_at: now.toISOString() }),
      })
      .eq("id", p.id)
      // Only if nobody changed it in the meantime
      .eq("status", p.status);
    if (saveError) continue;

    if (approve) {
      result.approved.push(p.slug);
      liveSites.set(siteKey(p.website), p.id);
    }
    if (verify) result.badgeFound.push(p.slug);
    revalidateTag(`product:${p.slug}`, "max");
    // Live today (or earlier): ask search engines to look
    if (p.launch_day <= today) pingLaunch(p.slug);
  }

  if (result.approved.length || result.badgeFound.length)
    revalidateTag("products", "max");
  return result;
}
