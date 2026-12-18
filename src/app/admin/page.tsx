import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight, BadgeCheck, Crown, Zap } from "lucide-react";
import { AdminNav } from "@/components/admin/AdminNav";
import { ProductLogo } from "@/components/ProductRow";
import { DirectoryOrderButtons } from "@/components/DirectoryOrderButtons";
import { MessageButton } from "@/components/MessageButton";
import { ReviewButtons } from "@/components/ReviewButtons";
import { SiteShell } from "@/components/SiteShell";
import { adminLog } from "@/lib/adminData";
import { requireAdmin } from "@/lib/adminGuard";
import { getDirectoryPackage } from "@/lib/directories";
import { toProduct, type ProductRowDb } from "@/lib/products";
import { db } from "@/lib/db";
import { dayLabel } from "@/lib/days";

export const metadata: Metadata = {
  title: "Admin: inbox",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <SiteShell>
      <AdminNav active="/admin" />
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        Review launches
      </h1>
      <p className="mt-0.5 text-sm text-slate-500">
        Every 15 minutes, free launches whose website opens are approved
        automatically, and badges are picked up for the home page. Only launches
        whose site didn&apos;t open, or that copy a live website, wait here.
      </p>
      <Suspense
        fallback={
          <div className="mt-6 h-64 animate-pulse rounded-3xl bg-slate-200/60" />
        }
      >
        <Queue />
      </Suspense>

      <h2 className="mt-10 text-lg font-semibold tracking-tight text-slate-900">
        Directory submission orders
      </h2>
      <p className="mt-0.5 text-sm text-slate-500">
        Paid packages to work on. Send the maker their report, then mark it
        done.
      </p>
      <Suspense
        fallback={
          <div className="mt-4 h-40 animate-pulse rounded-3xl bg-slate-200/60" />
        }
      >
        <DirectoryOrders />
      </Suspense>

      <h2 className="mt-10 text-lg font-semibold tracking-tight text-slate-900">
        Messages
      </h2>
      <p className="mt-0.5 text-sm text-slate-500">
        From the contact page. Reply by email, then mark it done.
      </p>
      <Suspense
        fallback={
          <div className="mt-4 h-40 animate-pulse rounded-3xl bg-slate-200/60" />
        }
      >
        <Messages />
      </Suspense>

      <h2 className="mt-10 text-lg font-semibold tracking-tight text-slate-900">
        Admin activity
      </h2>
      <p className="mt-0.5 text-sm text-slate-500">
        Everything done in the admin area, and blocked attempts to open it.
      </p>
      <Suspense
        fallback={
          <div className="mt-4 h-40 animate-pulse rounded-3xl bg-slate-200/60" />
        }
      >
        <Activity />
      </Suspense>
    </SiteShell>
  );
}

async function Queue() {
  await requireAdmin("/admin");

  const { data } = await db()
    .from("products")
    .select(
      "*, maker:profiles!products_maker_id_fkey(name, handle, avatar_url, verified)",
    )
    .eq("status", "pending_review")
    // Makers who shared on 3 platforms are reviewed first
    .order("shared_at", { ascending: true, nullsFirst: false })
    .order("created_at", { ascending: true });
  const rows = (data ?? []) as ProductRowDb[];
  const queue = rows.map(toProduct);
  const shares = Object.fromEntries(
    rows.map((r) => [r.id, r.share_links ?? []]),
  );

  if (queue.length === 0)
    return (
      <p className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-sm text-slate-500">
        Nothing waiting for review. 🎉
      </p>
    );

  return (
    <ul className="mt-6 space-y-3">
      {queue.map((p) => (
        <li
          key={p.id}
          className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-start gap-3 sm:gap-4">
            <ProductLogo logo={p.logo} name={p.name} />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 font-semibold text-slate-900">
                {p.name}
                {p.premium && <Crown className="size-3.5 text-amber-500" />}
                {p.boosted && <Zap className="size-3.5 text-brand-600" />}
                {!p.premium &&
                  (p.badgeVerified ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-800">
                      <BadgeCheck className="size-3" /> Badge on site
                    </span>
                  ) : (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-800">
                      No badge yet
                    </span>
                  ))}
              </p>
              <p className="text-sm text-slate-500">{p.tagline}</p>
              <p className="mt-1 text-xs text-slate-400">
                {dayLabel(p.day)}, {p.year} · {p.tags.join(", ")} · by{" "}
                {p.maker.name}
                {p.maker.handle && ` (@${p.maker.handle})`}
              </p>
            </div>
            <ReviewButtons productId={p.id} />
          </div>
          {shares[p.id]?.length > 0 && (
            <div className="mt-3 rounded-2xl bg-amber-50 px-4 py-3 text-sm">
              <p className="font-semibold text-amber-900">
                Shared on {shares[p.id].length} posts: check them before
                approving
              </p>
              <ul className="mt-1 space-y-0.5">
                {shares[p.id].map((l) => (
                  <li key={l} className="truncate">
                    <a
                      href={l}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="text-brand-700 hover:underline"
                    >
                      {l.replace(/^https?:\/\/(www\.)?/, "")}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="mt-3 whitespace-pre-line text-sm text-slate-600">
            {p.description}
          </p>
          <Link
            href={p.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:underline"
          >
            {p.website.replace(/^https?:\/\//, "")}
            <ArrowUpRight className="size-3.5" />
          </Link>
          {p.screenshots.length > 0 && (
            <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
              {p.screenshots.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element -- maker-uploaded screenshot
                <img
                  key={src}
                  src={src}
                  alt=""
                  className="h-28 shrink-0 rounded-xl border border-slate-200 object-cover"
                />
              ))}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

async function DirectoryOrders() {
  await requireAdmin("/admin");

  const { data } = await db()
    .from("directory_orders")
    .select("*")
    .in("status", ["paid", "in_progress"])
    .order("created_at", { ascending: true });
  const orders = data ?? [];

  if (orders.length === 0)
    return (
      <p className="mt-4 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-8 text-center text-sm text-slate-500">
        No open orders.
      </p>
    );

  return (
    <ul className="mt-4 space-y-3">
      {orders.map((o) => {
        const pkg = getDirectoryPackage(o.package);
        return (
          <li
            key={o.id}
            className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-slate-900">
                  {o.product_name}{" "}
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700">
                    {pkg?.count} directories · ${pkg?.price}
                  </span>
                </p>
                <p className="text-sm text-slate-500">{o.tagline}</p>
                <p className="mt-1 text-xs text-slate-400">
                  {o.status === "in_progress"
                    ? "In progress"
                    : "Paid, not started"}{" "}
                  ·{" "}
                  {new Date(o.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}{" "}
                  · {o.contact_email}
                </p>
              </div>
              <DirectoryOrderButtons orderId={o.id} status={o.status} />
            </div>
            <p className="mt-3 whitespace-pre-line text-sm text-slate-600">
              {o.description}
            </p>
            {o.notes && (
              <p className="mt-2 text-sm text-slate-500">
                <strong className="text-slate-700">Notes:</strong> {o.notes}
              </p>
            )}
            <Link
              href={o.website}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:underline"
            >
              {o.website.replace(/^https?:\/\//, "")}
              <ArrowUpRight className="size-3.5" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

type Message = {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  handled: boolean;
  created_at: string;
};

async function Messages() {
  await requireAdmin("/admin");

  const { data, error } = await db()
    .from("contact_messages")
    .select("id, name, email, topic, message, handled, created_at")
    .order("handled", { ascending: true })
    .order("created_at", { ascending: false })
    .limit(50);
  if (error)
    return (
      <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
        Messages aren&apos;t set up yet: run migration 009 in Supabase.
      </p>
    );
  const messages = (data ?? []) as Message[];
  if (messages.length === 0)
    return (
      <p className="mt-4 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-sm text-slate-500">
        No messages yet.
      </p>
    );

  return (
    <ul className="mt-4 space-y-3">
      {messages.map((m) => (
        <li
          key={m.id}
          className={`rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 ${
            m.handled ? "opacity-60" : ""
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-semibold text-slate-900">
                {m.name}{" "}
                <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  {m.topic}
                </span>
              </p>
              <a
                href={`mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent(`Re: ${m.topic}`)}`}
                className="text-sm font-medium text-brand-700 hover:underline"
              >
                {m.email}
              </a>
              <p className="text-xs text-slate-400">
                {new Date(m.created_at).toLocaleString("en-US", {
                  dateStyle: "medium",
                  timeStyle: "short",
                  timeZone: "UTC",
                })}{" "}
                UTC
              </p>
            </div>
            <MessageButton id={m.id} handled={m.handled} />
          </div>
          <p className="mt-3 whitespace-pre-line break-words text-sm text-slate-700">
            {m.message}
          </p>
        </li>
      ))}
    </ul>
  );
}

async function Activity() {
  await requireAdmin("/admin");
  const { available, entries } = await adminLog(50);
  if (!available)
    return (
      <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
        The activity log needs database migration 014 (admin tools) first.
      </p>
    );
  if (entries.length === 0)
    return (
      <p className="mt-4 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-8 text-center text-sm text-slate-500">
        Nothing yet.
      </p>
    );
  return (
    <ul className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200 bg-white text-sm">
      {entries.map((e) => (
        <li
          key={e.id}
          className={`flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-4 py-2.5 ${
            e.action === "blocked" ? "bg-rose-50/60" : ""
          }`}
        >
          <span
            className={`font-semibold ${
              e.action === "blocked" ? "text-rose-700" : "text-slate-900"
            }`}
          >
            {e.action === "blocked" ? "Blocked" : e.action}
          </span>
          <span className="min-w-0 truncate text-slate-600">
            {e.target}
            {e.detail && ` · ${e.detail}`}
          </span>
          <span className="ml-auto text-xs text-slate-400">
            {e.email} ·{" "}
            {new Date(e.created_at).toLocaleString("en-US", {
              dateStyle: "medium",
              timeStyle: "short",
              timeZone: "UTC",
            })}{" "}
            UTC
          </span>
        </li>
      ))}
    </ul>
  );
}
