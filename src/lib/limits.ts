import "server-only";
import { FREE_PRODUCTS, PREMIUM_PAY } from "./data";
import { db } from "@/lib/db";
import { dayNumber } from "./days";

export const FREE_USED = `You've used your ${FREE_PRODUCTS === 1 ? "free launch" : `${FREE_PRODUCTS} free products`}. Choose Premium ($${PREMIUM_PAY}) to launch another, and every product after it is free to list.`;

async function activeLaunches(userId: string, exceptId?: string) {
  const { data, error } = await db()
    .from("products")
    .select("id, plan, status, launch_day, created_at")
    .eq("maker_id", userId)
    .neq("status", "rejected");
  // Throw rather than guess: an empty answer would let everyone through
  if (error) throw new Error("Couldn't check this account's launches");
  return (data ?? []).filter((p) => p.id !== exceptId);
}

// Each account gets FREE_PRODUCTS free products. A rejected one doesn't count, and
// nor does an unpaid one whose day has started, as it can't be paid for any more.
// Makers who have paid for a Premium launch list as many free products as they like.
export async function freeLaunchUsed(userId: string, exceptId?: string) {
  const now = dayNumber(new Date());
  const launches = await activeLaunches(userId);
  if (
    launches.some((p) => p.plan === "premium" && p.status !== "pending_payment")
  )
    return false;
  const free = launches.filter(
    (p) =>
      p.id !== exceptId &&
      p.plan === "free" &&
      (p.status !== "pending_payment" || p.launch_day > now),
  );
  return free.length >= FREE_PRODUCTS;
}

// Why this account can't take a spot, or null when it can
export async function launchBlock(
  userId: string,
  launch: { free: boolean; unpaid: boolean },
  exceptId?: string,
) {
  if (launch.free && (await freeLaunchUsed(userId, exceptId))) return FREE_USED;

  // An unpaid checkout holds a spot for an hour, so each account gets one at a time
  if (launch.unpaid) {
    const hourAgo = Date.now() - 3_600_000;
    const holding = (await activeLaunches(userId, exceptId)).some(
      (p) =>
        p.status === "pending_payment" &&
        new Date(p.created_at).getTime() >= hourAgo,
    );
    if (holding)
      return "You already have a launch waiting for payment. Finish paying in My launches, or try again in an hour.";
  }
  return null;
}
