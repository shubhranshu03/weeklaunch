import "server-only";
import { currentDay, dayKey } from "./days";
import { emailConfigured } from "./email";
import { sendUpgradeOffer } from "./emails/upgradeOffer";
import { dayLoad, premiumLeft } from "./products";
import { supabaseAdmin } from "./supabase/server";
import { db } from "@/lib/db";

// Runs with the 15-minute job: free launches that go live tomorrow get one email
// offering to go live today with Premium. Needs migration 0009 (upgrade_offer_at);
// before it has run, nothing is sent.

const PER_RUN = 5;

export async function runUpgradeOffers(now = new Date()) {
  const sent: string[] = [];
  if (!emailConfigured()) return { sent, skipped: "email not set up" };

  const today = currentDay(now);
  const left = premiumLeft((await dayLoad([today]))[dayKey(today)]);
  // No Premium spot left today: nothing to offer (tomorrow's runs try again
  // only for launches the day after, so this launch just isn't emailed)
  if (left === 0) return { sent, skipped: "no Premium spots left today" };

  const store = db();
  const { data, error } = await store
    .from("products")
    .select("id, name, maker_id, launch_day, upgrade_offer_at")
    .eq("plan", "free")
    .in("status", ["pending_review", "approved"])
    .eq("launch_day", today.number + 1);
  if (error || !data) return { sent, skipped: error ? "needs migration 0009" : "" };

  const due = (
    data as {
      id: string;
      name: string;
      maker_id: string | null;
      launch_day: number;
      upgrade_offer_at: string | null;
    }[]
  )
    .filter((p) => p.maker_id && !p.upgrade_offer_at)
    .slice(0, PER_RUN);

  for (const p of due) {
    // Mark it first, so a slow or failed send is never repeated
    const { data: marked } = await store
      .from("products")
      .update({ upgrade_offer_at: now.toISOString() })
      .eq("id", p.id)
      .eq("launch_day", p.launch_day)
      .select("id")
      .maybeSingle();
    if (!marked) continue;

    const { data: account } = await supabaseAdmin().auth.admin.getUserById(
      p.maker_id!,
    );
    const email = account?.user?.email;
    if (!email) continue;
    const { data: profile } = await store
      .from("profiles")
      .select("name")
      .eq("id", p.maker_id)
      .maybeSingle();

    const ok = await sendUpgradeOffer({
      to: email,
      name: profile?.name ?? "",
      launch: { id: p.id, name: p.name, day: p.launch_day },
      spotsLeft: left,
    });
    if (ok) sent.push(p.name);
  }
  return { sent, skipped: "" };
}
