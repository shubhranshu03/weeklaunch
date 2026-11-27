import "server-only";
import { dayNumber } from "./days";
import { toProduct, type ProductRowDb } from "./products";
import { db } from "./db";
import { supabaseAdmin } from "./supabase/server";

// Everything the admin pages read, in one place. Rows are fetched and counted
// here (the site is small); the database only filters and sorts.

// The app's data. Sign-in accounts (emails) always come from Supabase Auth.
const store = () => db();

type Any = Record<string, unknown>;
const rows = <T = Any>(r: { data: unknown }) => (r.data ?? []) as T[];

const DAY_MS = 86_400_000;
// Day number of a timestamp, on the same calendar as launch days
const dayOf = (iso: string) => dayNumber(new Date(iso));

// ─── Numbers ────────────────────────────────────────────────

export type Series = {
  total: number;
  last7: number;
  last30: number;
  byDay: number[];
};

function series(days: number[], today: number): Series {
  const byDay = Array.from({ length: 30 }, () => 0);
  let last7 = 0;
  let last30 = 0;
  for (const d of days) {
    const ago = today - d;
    if (ago < 0 || ago >= 30) continue;
    byDay[29 - ago]++;
    last30++;
    if (ago < 7) last7++;
  }
  return { total: days.length, last7, last30, byDay };
}

// Money in cents, per day for the last 30 days
function money(items: { day: number; cents: number }[], today: number) {
  const byDay = Array.from({ length: 30 }, () => 0);
  let total = 0;
  let last7 = 0;
  let last30 = 0;
  for (const { day, cents } of items) {
    total += cents;
    const ago = today - day;
    if (ago < 0 || ago >= 30) continue;
    byDay[29 - ago] += cents;
    last30 += cents;
    if (ago < 7) last7 += cents;
  }
  return { total, last7, last30, byDay };
}

// "Paid: 49.00 USD" in a paid promotion message
const paidCents = (message: string) => {
  const m = /Paid: ([\d.]+) /.exec(message);
  return m ? Math.round(Number(m[1]) * 100) : 0;
};

export async function adminStats() {
  const today = dayNumber(new Date());
  const since = new Date(Date.now() - 31 * DAY_MS).toISOString();
  const s = store();

  const [
    profiles,
    products,
    payments,
    orders,
    promos,
    events,
    votes,
    comments,
    reviews,
  ] = await Promise.all([
    s.from("profiles").select("created_at").limit(100000),
    s
      .from("products")
      .select("status, plan, launch_day, created_at, is_sample")
      .limit(100000),
    s
      .from("payments")
      .select("status, amount_cents, premium, boost, updated_at")
      .limit(100000),
    s
      .from("directory_orders")
      .select("status, amount_cents, updated_at")
      .limit(100000),
    s
      .from("contact_messages")
      .select("message, created_at")
      .like("message", "PAID promotion order%")
      .limit(10000),
    s
      .from("launch_events")
      .select("kind, source, day")
      .gte("day", today - 29)
      .limit(200000),
    s
      .from("upvotes")
      .select("created_at")
      .gte("created_at", since)
      .limit(100000),
    s
      .from("comments")
      .select("created_at")
      .gte("created_at", since)
      .limit(100000),
    s
      .from("reviews")
      .select("created_at")
      .gte("created_at", since)
      .limit(100000),
  ]);

  const real = rows<{
    status: string;
    plan: string;
    launch_day: number;
    created_at: string;
    is_sample?: boolean | null;
  }>(products).filter((p) => !p.is_sample);

  const pay = rows<{
    status: string;
    amount_cents: number;
    premium: boolean;
    boost: boolean;
    updated_at: string;
  }>(payments);
  const dirs = rows<{
    status: string;
    amount_cents: number;
    updated_at: string;
  }>(orders);
  const promo = rows<{ message: string; created_at: string }>(promos);

  const earned = [
    ...pay
      .filter((p) => p.status === "succeeded")
      .map((p) => ({ day: dayOf(p.updated_at), cents: p.amount_cents })),
    ...dirs
      .filter((o) => ["paid", "in_progress", "done"].includes(o.status))
      .map((o) => ({ day: dayOf(o.updated_at), cents: o.amount_cents })),
    ...promo.map((m) => ({
      day: dayOf(m.created_at),
      cents: paidCents(m.message),
    })),
  ];
  const refunded =
    pay
      .filter((p) => p.status === "refunded")
      .reduce((n, p) => n + p.amount_cents, 0) +
    dirs
      .filter((o) => o.status === "refunded")
      .reduce((n, o) => n + o.amount_cents, 0);

  const ev = rows<{ kind: string; source: string; day: number }>(events);
  const sources = new Map<string, number>();
  for (const e of ev)
    if (e.kind === "view")
      sources.set(e.source, (sources.get(e.source) ?? 0) + 1);

  return {
    today,
    signups: series(
      rows<{ created_at: string }>(profiles).map((p) => dayOf(p.created_at)),
      today,
    ),
    launches: {
      ...series(
        real.map((p) => dayOf(p.created_at)),
        today,
      ),
      live: real.filter((p) => p.status === "approved" && p.launch_day <= today)
        .length,
      waiting: real.filter((p) => p.status === "pending_review").length,
      scheduled: real.filter(
        (p) => p.status === "approved" && p.launch_day > today,
      ).length,
      premium: real.filter(
        (p) => p.plan === "premium" && p.status !== "pending_payment",
      ).length,
    },
    revenue: {
      ...money(earned, today),
      refunded,
      sales: earned.length,
    },
    traffic: {
      views: series(
        ev.filter((e) => e.kind === "view").map((e) => e.day),
        today,
      ),
      clicks: ev.filter((e) => e.kind === "click").length,
      sources: [...sources]
        .map(([source, views]) => ({ source, views }))
        .sort((a, b) => b.views - a.views)
        .slice(0, 8),
      tracking: !events.error,
    },
    community: {
      upvotes: series(
        rows<{ created_at: string }>(votes).map((v) => dayOf(v.created_at)),
        today,
      ),
      comments: series(
        rows<{ created_at: string }>(comments).map((c) => dayOf(c.created_at)),
        today,
      ),
      reviews: series(
        rows<{ created_at: string }>(reviews).map((r) => dayOf(r.created_at)),
        today,
      ),
    },
  };
}
export type AdminStats = Awaited<ReturnType<typeof adminStats>>;

// ─── Launches ───────────────────────────────────────────────

export type LaunchFilter =
  "live" | "scheduled" | "review" | "unpaid" | "removed" | "all";

export async function adminLaunches(filter: LaunchFilter, q: string) {
  const today = dayNumber(new Date());
  const { data } = await store()
    .from("products")
    .select(
      "*, maker:profiles!products_maker_id_fkey(name, handle, avatar_url, verified)",
    )
    .order("created_at", { ascending: false })
    .limit(5000);
  const raw = (data ?? []) as (ProductRowDb & { is_sample?: boolean | null })[];
  const query = q.trim().toLowerCase();
  return raw
    .filter((r) => {
      const live = r.status === "approved" && r.launch_day <= today;
      const keep =
        filter === "all" ||
        (filter === "live" && live) ||
        (filter === "scheduled" &&
          r.status === "approved" &&
          r.launch_day > today) ||
        (filter === "review" && r.status === "pending_review") ||
        (filter === "unpaid" && r.status === "pending_payment") ||
        (filter === "removed" && r.status === "rejected");
      return (
        keep &&
        (!query ||
          r.name.toLowerCase().includes(query) ||
          r.slug.includes(query) ||
          (r.maker?.handle ?? "").includes(query))
      );
    })
    .slice(0, 300)
    .map((r) => ({
      product: toProduct(r),
      status: r.status,
      makerId: r.maker_id,
    }));
}

export async function adminLaunch(id: string) {
  const { data } = await store()
    .from("products")
    .select(
      "*, maker:profiles!products_maker_id_fkey(name, handle, avatar_url, verified)",
    )
    .eq("id", id)
    .maybeSingle();
  if (!data) return null;
  const r = data as ProductRowDb;
  return { product: toProduct(r), status: r.status, makerId: r.maker_id };
}

// ─── Users ──────────────────────────────────────────────────

// Sign-in emails by account id
async function emails() {
  const out = new Map<string, string>();
  const auth = supabaseAdmin().auth.admin;
  for (let page = 1; page <= 20; page++) {
    const { data, error } = await auth.listUsers({ page, perPage: 1000 });
    if (error || !data) break;
    for (const u of data.users) out.set(u.id, u.email ?? "");
    if (data.users.length < 1000) break;
  }
  return out;
}

export async function adminUsers(q: string) {
  const s = store();
  const [profiles, products, mail] = await Promise.all([
    s
      .from("profiles")
      // Every column: banned_at only exists once migration 014 has run
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20000),
    s.from("products").select("maker_id, status, plan").limit(100000),
    emails(),
  ]);
  const launches = new Map<string, { total: number; premium: number }>();
  for (const p of rows<{
    maker_id: string | null;
    status: string;
    plan: string;
  }>(products)) {
    if (!p.maker_id) continue;
    const c = launches.get(p.maker_id) ?? { total: 0, premium: 0 };
    c.total++;
    if (p.plan === "premium" && p.status !== "pending_payment") c.premium++;
    launches.set(p.maker_id, c);
  }
  const query = q.trim().toLowerCase();
  const list = rows<{
    id: string;
    handle: string;
    name: string;
    avatar_url: string | null;
    verified: boolean;
    created_at: string;
    banned_at?: string | null;
  }>(profiles).map((p) => ({
    ...p,
    email: mail.get(p.id) ?? "",
    launches: launches.get(p.id) ?? { total: 0, premium: 0 },
  }));
  return {
    total: list.length,
    banned: list.filter((u) => u.banned_at).length,
    // banned_at is missing until migration 014 has run
    canBan:
      !profiles.error &&
      (list.length === 0 || "banned_at" in (profiles.data as Any[])[0]),
    users: list
      .filter(
        (u) =>
          !query ||
          u.handle.includes(query) ||
          u.name.toLowerCase().includes(query) ||
          u.email.toLowerCase().includes(query),
      )
      .slice(0, 300),
  };
}

// ─── Comments and reviews ───────────────────────────────────

export async function adminComments() {
  const { data } = await store()
    .from("comments")
    .select("id, product_id, user_id, body, created_at")
    .order("created_at", { ascending: false })
    .limit(150);
  return rows<{
    id: string;
    product_id: string;
    user_id: string;
    body: string;
    created_at: string;
  }>({
    data,
  });
}

export async function adminReviews() {
  const { data } = await store()
    .from("reviews")
    .select("product_id, user_id, rating, body, created_at")
    .order("created_at", { ascending: false })
    .limit(150);
  return rows<{
    product_id: string;
    user_id: string;
    rating: number;
    body: string;
    created_at: string;
  }>({
    data,
  });
}

// Names for the products and people a list mentions
export async function lookup(productIds: string[], userIds: string[]) {
  const s = store();
  const [products, profiles] = await Promise.all([
    productIds.length
      ? s
          .from("products")
          .select("id, slug, name")
          .in("id", [...new Set(productIds)])
      : { data: [] },
    userIds.length
      ? s
          .from("profiles")
          .select("*")
          .in("id", [...new Set(userIds)])
      : { data: [] },
  ]);
  return {
    products: new Map(
      rows<{ id: string; slug: string; name: string }>(products).map((p) => [
        p.id,
        p,
      ]),
    ),
    people: new Map(
      rows<{
        id: string;
        handle: string;
        name: string;
        banned_at?: string | null;
      }>(profiles).map((p) => [p.id, p]),
    ),
  };
}

// ─── Payments ───────────────────────────────────────────────

export type PaymentLine = {
  id: string;
  kind: "Launch" | "Directories" | "Promotion";
  what: string;
  productId: string | null;
  userId: string | null;
  email: string;
  cents: number;
  currency: string;
  status: string;
  providerId: string | null;
  at: string;
};

export async function adminPayments() {
  const s = store();
  const [payments, orders, promos] = await Promise.all([
    s
      .from("payments")
      .select(
        "id, user_id, product_id, premium, boost, amount_cents, currency, status, provider_payment_id, created_at, updated_at",
      )
      .order("created_at", { ascending: false })
      .limit(500),
    s
      .from("directory_orders")
      .select(
        "id, user_id, package, product_name, contact_email, amount_cents, currency, status, provider_payment_id, created_at, updated_at",
      )
      .neq("status", "pending_payment")
      .order("created_at", { ascending: false })
      .limit(500),
    s
      .from("contact_messages")
      .select("id, email, message, created_at")
      .like("message", "PAID promotion order%")
      .order("created_at", { ascending: false })
      .limit(500),
  ]);

  const lines: PaymentLine[] = [
    ...rows<Any>(payments).map((p) => ({
      id: String(p.id),
      kind: "Launch" as const,
      what:
        [p.premium && "Premium", p.boost && "Boost"]
          .filter(Boolean)
          .join(" + ") || "Launch",
      productId: (p.product_id as string) ?? null,
      userId: (p.user_id as string) ?? null,
      email: "",
      cents: Number(p.amount_cents),
      currency: String(p.currency ?? "USD"),
      status: String(p.status),
      providerId: (p.provider_payment_id as string) ?? null,
      at: String(p.created_at),
    })),
    ...rows<Any>(orders).map((o) => ({
      id: String(o.id),
      kind: "Directories" as const,
      what: `${o.package} directories · ${o.product_name}`,
      productId: null,
      userId: (o.user_id as string) ?? null,
      email: String(o.contact_email ?? ""),
      cents: Number(o.amount_cents),
      currency: String(o.currency ?? "USD"),
      status: o.status === "refunded" ? "refunded" : "succeeded",
      providerId: (o.provider_payment_id as string) ?? null,
      at: String(o.created_at),
    })),
    ...rows<Any>(promos).map((m) => {
      const text = String(m.message);
      return {
        id: String(m.id),
        kind: "Promotion" as const,
        what: /for (.+?) \(/.exec(text)?.[1] ?? "Promotion",
        productId: null,
        userId: null,
        email: String(m.email ?? ""),
        cents: paidCents(text),
        currency: / ([A-Z]{3})\n/.exec(text)?.[1] ?? "USD",
        status: "succeeded",
        providerId: /Dodo payment: (\S+)/.exec(text)?.[1] ?? null,
        at: String(m.created_at),
      };
    }),
  ].sort((a, b) => b.at.localeCompare(a.at));

  const sum = (status: string) =>
    lines.filter((l) => l.status === status).reduce((n, l) => n + l.cents, 0);
  return {
    lines,
    totals: {
      paid: sum("succeeded"),
      refunded: sum("refunded"),
      failed: lines.filter((l) => l.status === "failed").length,
      pending: lines.filter((l) => l.status === "pending").length,
    },
  };
}

// For the admin actions: the same data store
export const adminStore = store;

// ─── Activity log ───────────────────────────────────────────

// Records an admin action (or a blocked attempt). Never stops the action:
// before migration 014 the table doesn't exist and this quietly does nothing.
export async function logAdmin(
  user: { id: string; email: string },
  action: string,
  target: string,
  detail = "",
) {
  try {
    await store()
      .from("admin_log")
      .insert({
        user_id: user.id,
        email: user.email.slice(0, 200),
        action: action.slice(0, 40),
        target: target.slice(0, 200),
        detail: detail.slice(0, 500),
      });
  } catch {
    // Logging must not break the admin area
  }
}

export async function adminLog(limit = 50) {
  const { data, error } = await store()
    .from("admin_log")
    .select("id, user_id, email, action, target, detail, created_at")
    .order("created_at", { ascending: false })
    .limit(limit);
  return {
    available: !error,
    entries: rows<{
      id: string;
      email: string;
      action: string;
      target: string;
      detail: string;
      created_at: string;
    }>({ data }),
  };
}
