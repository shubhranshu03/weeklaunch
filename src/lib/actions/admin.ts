"use server";

import { revalidateTag, updateTag } from "next/cache";
import { adminStore, logAdmin } from "../adminData";
import { adminForAction } from "../adminGuard";
import { productCategories } from "../data";
import { currentDay, dayNumber } from "../days";
import { pingLaunch } from "../indexnow";

type Result = { ok: true } | { ok: false; error: string };

const denied = { ok: false, error: "Admins only." } as const;
const needsMigration = {
  ok: false,
  error: "Run database migration 014 (admin tools) first.",
} as const;
// A column the migration adds isn't there yet
const missingColumn = (e: { code?: string; message?: string }) =>
  e.code === "PGRST204" ||
  e.code === "42703" ||
  /featured_until|banned_at|no such column/i.test(e.message ?? "");

// Every check in adminGuard: admin email, confirmed account, authenticator code
const admin = adminForAction;

async function launchOf(productId: string) {
  const { data } = await adminStore()
    .from("products")
    .select("*")
    .eq("id", productId)
    .maybeSingle();
  return data as {
    slug: string;
    status: string;
    launch_day: number;
    updated_at?: string | null;
  } | null;
}

async function slugOf(productId: string) {
  return (await launchOf(productId))?.slug ?? null;
}

// Tell search engines about a launch whose page is (or was) live
function pingIfLive(l: { slug: string; launch_day: number } | null) {
  if (l && l.launch_day <= dayNumber(new Date())) pingLaunch(l.slug);
}

function refresh(slug: string | null) {
  // Right away: "max" would keep showing the old page to the next visitors,
  // so a change made here looked like it hadn't worked
  revalidateTag("products", { expire: 0 });
  if (slug) revalidateTag(`product:${slug}`, { expire: 0 });
}

// ─── Launches ───────────────────────────────────────────────

// Feature a live launch on the home page for some days from today, or stop
export async function setFeatured(
  productId: string,
  days: number | null,
): Promise<Result> {
  const me = await admin();
  if (!me) return denied;
  const until =
    days && days > 0 ? dayNumber(new Date()) + Math.min(days, 60) - 1 : null;
  const { error } = await adminStore()
    .from("products")
    .update({ featured_until: until })
    .eq("id", productId);
  if (error)
    return missingColumn(error)
      ? needsMigration
      : { ok: false, error: "Couldn't save that." };
  refresh(await slugOf(productId));
  await logAdmin(
    me,
    days ? "feature" : "unfeature",
    (await slugOf(productId)) ?? productId,
    days ? `${days} days` : "",
  );
  return { ok: true };
}

// Put a free launch on the home page without waiting for its badge: it goes
// live today if it was waiting, and counts as badge-verified. Or take it off
// the home page again (it stays on its own page and in categories).
export async function setOnHome(
  productId: string,
  on: boolean,
): Promise<Result> {
  const me = await admin();
  if (!me) return denied;
  const before = await launchOf(productId);
  if (!before) return { ok: false, error: "Launch not found." };
  if (before.status !== "approved" && before.status !== "pending_review")
    return { ok: false, error: "Restore or pay for this launch first." };
  const today = currentDay(new Date());
  const { error } = await adminStore()
    .from("products")
    .update(
      on
        ? {
            status: "approved",
            badge_verified_at: new Date().toISOString(),
            // A launch still waiting for its day goes live now
            ...(before.launch_day > today.number && {
              launch_day: today.number,
              launch_year: today.year,
              launch_week: Math.floor((today.number - 1) / 7) + 1,
            }),
          }
        : { badge_verified_at: null },
    )
    .eq("id", productId);
  if (error) return { ok: false, error: "Couldn't save that." };
  refresh(before.slug);
  if (on) pingLaunch(before.slug);
  await logAdmin(me, on ? "show on home" : "hide from home", before.slug);
  return { ok: true };
}

// Take a launch off the site, or put it back
export async function setLaunchVisible(
  productId: string,
  visible: boolean,
): Promise<Result> {
  const me = await admin();
  if (!me) return denied;
  const { error } = await adminStore()
    .from("products")
    .update({ status: visible ? "approved" : "rejected" })
    .eq("id", productId)
    .in("status", visible ? ["rejected"] : ["approved", "pending_review"]);
  if (error) return { ok: false, error: "Couldn't save that." };
  refresh(await slugOf(productId));
  // Removed pages answer "not found": search engines should drop them
  pingIfLive(await launchOf(productId));
  await logAdmin(
    me,
    visible ? "restore launch" : "remove launch",
    (await slugOf(productId)) ?? productId,
  );
  return { ok: true };
}

// Fix a launch's text, link, categories or plan
export async function adminEditLaunch(
  productId: string,
  input: {
    name: string;
    tagline: string;
    description: string;
    website: string;
    categories: string[];
    plan: "free" | "premium";
  },
): Promise<Result> {
  const me = await admin();
  if (!me) return denied;
  const name = String(input.name ?? "").trim();
  const tagline = String(input.tagline ?? "").trim();
  const description = String(input.description ?? "").trim();
  const website = String(input.website ?? "").trim();
  const tags = (input.categories ?? []).filter((c) =>
    productCategories.some((p) => p.name === c),
  );
  if (!name || name.length > 40)
    return { ok: false, error: "Name: 1 to 40 characters." };
  if (tagline.length < 10 || tagline.length > 60)
    return { ok: false, error: "Tagline: 10 to 60 characters." };
  if (description.length > 1000)
    return { ok: false, error: "Description: up to 1000 characters." };
  if (!/^https?:\/\/\S+\.\S+/.test(website))
    return { ok: false, error: "Website: a full link, like https://site.com" };
  if (tags.length === 0 || tags.length > 3)
    return { ok: false, error: "Pick one to three categories." };
  if (input.plan !== "free" && input.plan !== "premium")
    return { ok: false, error: "Pick a plan." };

  const before = await launchOf(productId);
  if (!before) return { ok: false, error: "Launch not found." };
  const { error } = await adminStore()
    .from("products")
    .update({
      name,
      tagline,
      description,
      website,
      tags,
      plan: input.plan,
      logo_glyph: name.slice(0, 2).replace(/\s/g, "").toUpperCase() || "W",
      // The sitemap's "last changed" date (once migration 015 has run)
      ...("updated_at" in before && { updated_at: new Date().toISOString() }),
    })
    .eq("id", productId);
  if (error) return { ok: false, error: "Couldn't save the changes." };
  if (before.status === "approved") pingIfLive(before);
  refresh(await slugOf(productId));
  await logAdmin(
    me,
    "edit launch",
    (await slugOf(productId)) ?? productId,
    `plan ${input.plan}`,
  );
  return { ok: true };
}

// ─── Users ──────────────────────────────────────────────────

// Ban a spam account: it can't sign in to do anything, its launches come off
// the site, and its upvotes, comments and reviews are deleted.
export async function banUser(userId: string): Promise<Result> {
  const me = await admin();
  if (!me) return denied;
  if (userId === me.id) return { ok: false, error: "You can't ban yourself." };
  const s = adminStore();

  const { error } = await s
    .from("profiles")
    .update({ banned_at: new Date().toISOString() })
    .eq("id", userId);
  if (error)
    return missingColumn(error)
      ? needsMigration
      : { ok: false, error: "Couldn't ban this account." };

  const { data: theirs } = await s
    .from("comments")
    .select("product_id")
    .eq("user_id", userId);
  await Promise.all([
    s
      .from("products")
      .update({ status: "rejected" })
      .eq("maker_id", userId)
      .in("status", ["approved", "pending_review"]),
    s.from("upvotes").delete().eq("user_id", userId),
    s.from("comments").delete().eq("user_id", userId),
    s.from("reviews").delete().eq("user_id", userId),
  ]);
  for (const pid of new Set(
    ((theirs ?? []) as { product_id: string }[]).map((c) => c.product_id),
  ))
    updateTag(`comments:${pid}`);
  revalidateTag("products", "max");
  await logAdmin(me, "ban", userId);
  return { ok: true };
}

// Let a banned account sign in again. Its launches stay off the site until
// restored one by one on the Launches tab.
export async function unbanUser(userId: string): Promise<Result> {
  const me = await admin();
  if (!me) return denied;
  const { error } = await adminStore()
    .from("profiles")
    .update({ banned_at: null })
    .eq("id", userId);
  if (error)
    return missingColumn(error)
      ? needsMigration
      : { ok: false, error: "Couldn't unban this account." };
  await logAdmin(me, "unban", userId);
  return { ok: true };
}

// ─── Comments and reviews ───────────────────────────────────

export async function adminDeleteComment(
  commentId: string,
  productId: string,
): Promise<Result> {
  const me = await admin();
  if (!me) return denied;
  const { error } = await adminStore()
    .from("comments")
    .delete()
    .eq("id", commentId);
  if (error) return { ok: false, error: "Couldn't delete the comment." };
  updateTag(`comments:${productId}`);
  revalidateTag("products", "max");
  await logAdmin(me, "delete comment", productId, commentId);
  return { ok: true };
}

export async function adminDeleteReview(
  productId: string,
  userId: string,
): Promise<Result> {
  const me = await admin();
  if (!me) return denied;
  const { error } = await adminStore()
    .from("reviews")
    .delete()
    .eq("product_id", productId)
    .eq("user_id", userId);
  if (error) return { ok: false, error: "Couldn't delete the review." };
  updateTag(`reviews:${productId}`);
  refresh(await slugOf(productId));
  await logAdmin(me, "delete review", productId, `by ${userId}`);
  return { ok: true };
}
