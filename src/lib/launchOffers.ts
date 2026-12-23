import "server-only";
import { currentDay, dayKey } from "./days";
import { emailConfigured } from "./email";
import { sendDirectoryOffer, sendWaitOffer } from "./emails/launchOffers";
import { dayLoad, premiumLeft } from "./products";
import { supabaseAdmin } from "./supabase/server";
import { db } from "@/lib/db";

// Runs with the 15-minute job. Each run looks at one 15-minute slot of the past,
// and the next run looks at the slot after it, so every launch falls in exactly
// one slot and gets each email once, with no extra column to remember it
// (Resend's idempotency key also drops a repeat within a day).

const SLOT = 15 * 60_000;
const DAY = 24 * 60 * 60_000;
const PER_RUN = 5;

function slot(now: Date) {
  const end = Math.floor(now.getTime() / SLOT) * SLOT;
  return { start: end - SLOT, end };
}

async function maker(id: string) {
  const { data: account } = await supabaseAdmin().auth.admin.getUserById(id);
  const { data: profile } = await db()
    .from("profiles")
    .select("name")
    .eq("id", id)
    .maybeSingle();
  return { email: account?.user?.email, name: profile?.name ?? "" };
}

// Free launches submitted a day ago (this slot, 24 hours back) that still wait
// more than a day: offer to skip the wait with Premium. Launches going live
// tomorrow get the day-before offer (upgradeOffers.ts) instead.
export async function runWaitOffers(now = new Date()) {
  const sent: string[] = [];
  if (!emailConfigured()) return { sent, skipped: "email not set up" };

  const today = currentDay(now);
  const left = premiumLeft((await dayLoad([today]))[dayKey(today)]);
  if (left === 0) return { sent, skipped: "no Premium spots left today" };

  const { start, end } = slot(now);
  const { data, error } = await db()
    .from("products")
    .select("id, name, maker_id, launch_day, is_sample")
    .eq("plan", "free")
    .in("status", ["pending_review", "approved"])
    .gte("created_at", new Date(start - DAY).toISOString())
    .lt("created_at", new Date(end - DAY).toISOString())
    .gt("launch_day", today.number + 1)
    .limit(PER_RUN);
  if (error || !data) return { sent, skipped: error ? String(error) : "" };

  for (const p of data as {
    id: string;
    name: string;
    maker_id: string | null;
    launch_day: number;
    is_sample: number | boolean | null;
  }[]) {
    if (!p.maker_id || p.is_sample) continue;
    const { email, name } = await maker(p.maker_id);
    if (!email) continue;
    const ok = await sendWaitOffer({
      to: email,
      name,
      launch: { id: p.id, name: p.name, day: p.launch_day },
      spotsLeft: left,
    });
    if (ok) sent.push(p.name);
  }
  return { sent, skipped: "" };
}

// Live launches whose first upvote from someone other than the maker came in
// this slot: offer the directory submission service, unless they've ordered it.
export async function runFirstUpvoteOffers(now = new Date()) {
  const sent: string[] = [];
  if (!emailConfigured()) return { sent, skipped: "email not set up" };

  const { start, end } = slot(now);
  const store = db();
  const { data: votes, error } = await store
    .from("upvotes")
    .select("product_id, user_id")
    .gte("created_at", new Date(start).toISOString())
    .lt("created_at", new Date(end).toISOString())
    .limit(500);
  if (error || !votes) return { sent, skipped: error ? String(error) : "" };

  const byProduct = new Map<string, string[]>();
  for (const v of votes as { product_id: string; user_id: string }[])
    byProduct.set(v.product_id, [
      ...(byProduct.get(v.product_id) ?? []),
      v.user_id,
    ]);

  for (const [productId, voters] of byProduct) {
    if (sent.length >= PER_RUN) break;
    const { data: p } = await store
      .from("products")
      .select("id, name, slug, maker_id, status, is_sample")
      .eq("id", productId)
      .maybeSingle();
    if (!p || !p.maker_id || p.is_sample || p.status !== "approved") continue;
    // The maker upvoting their own launch doesn't count
    if (!voters.some((u) => u !== p.maker_id)) continue;

    // Only the first upvote: none from anyone else before this slot
    const { data: earlier } = await store
      .from("upvotes")
      .select("user_id")
      .eq("product_id", productId)
      .neq("user_id", p.maker_id)
      .lt("created_at", new Date(start).toISOString())
      .limit(1);
    if (earlier && earlier.length > 0) continue;

    // Already ordered (or started an order for) the service
    const { data: orders } = await store
      .from("directory_orders")
      .select("id")
      .eq("user_id", p.maker_id)
      .limit(1);
    if (orders && orders.length > 0) continue;

    const { email, name } = await maker(p.maker_id);
    if (!email) continue;
    const ok = await sendDirectoryOffer({
      to: email,
      name,
      launch: { id: p.id, name: p.name, slug: p.slug },
    });
    if (ok) sent.push(p.name);
  }
  return { sent, skipped: "" };
}
