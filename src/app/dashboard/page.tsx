import { DirectoryOffer } from "@/components/DirectoryOffer";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  BarChart3,
  Lock,
  BadgeCheck,
  ArrowUpRight,
  CalendarClock,
  CircleCheck,
  CircleX,
  CreditCard,
  Crown,
  Hourglass,
  MessageSquare,
  PencilLine,
  Plus,
  Rocket,
  Send,
  Share2,
  ChevronDown,
  ShieldCheck,
  Triangle,
} from "lucide-react";
import { BadgeStep } from "@/components/BadgeStep";
import { PayButton } from "@/components/PayButton";
import { ProductLogo } from "@/components/ProductRow";
import { ShareKit } from "@/components/ShareKit";
import { SiteShell } from "@/components/SiteShell";
import { SubmitWithoutBoost } from "@/components/SubmitWithoutBoost";
import { isAdmin, requireUser } from "@/lib/auth";
import { getDirectoryPackage } from "@/lib/directories";
import { SITE_URL } from "@/lib/site";
import { db } from "@/lib/db";
import { PREMIUM_PAY, type LaunchStatus, type Product } from "@/lib/data";
import { getCurrentDay, getMakerLaunches } from "@/lib/products";
import { dayLabel } from "@/lib/days";

export const metadata: Metadata = {
  title: "My launches",
  robots: { index: false, follow: false },
};

const statusStyle = {
  pending_payment: {
    label: "Waiting for payment",
    icon: CreditCard,
    className: "bg-amber-100 text-amber-800",
  },
  pending_review: {
    label: "In review",
    icon: Hourglass,
    className: "bg-violet-100 text-violet-800",
  },
  rejected: {
    label: "Not approved",
    icon: CircleX,
    className: "bg-rose-100 text-rose-800",
  },
  live: {
    label: "Live now",
    icon: CircleCheck,
    className: "bg-emerald-100 text-emerald-800",
  },
  scheduled: {
    label: "Scheduled",
    icon: CalendarClock,
    className: "bg-sky-100 text-sky-800",
  },
  past: {
    label: "Launched",
    icon: CircleCheck,
    className: "bg-slate-100 text-slate-700",
  },
};

export default function DashboardPage(props: PageProps<"/dashboard">) {
  return (
    <SiteShell>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            My launches
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            How your products are doing on IndieShip.
          </p>
        </div>
        <Link
          href="/submit"
          className="btn-pop flex h-10 items-center gap-1.5 rounded-xl bg-brand-500 px-4 text-sm font-semibold text-white hover:bg-brand-600"
        >
          <Plus className="size-4" />
          New launch
        </Link>
      </div>
      <>
        <Launches searchParams={props.searchParams} />
      </>
    </SiteShell>
  );
}

async function Launches({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser("/dashboard");
  const [
    launches,
    now,
    { paid, status: payStatus, payment_id, directory, badge, promotion },
    { data: dirOrders },
  ] = await Promise.all([
    getMakerLaunches(user.id),
    getCurrentDay(),
    searchParams,
    db()
      .from("directory_orders")
      .select("id, package, product_name, status, created_at")
      .eq("user_id", user.id)
      .neq("status", "pending_payment")
      .order("created_at", { ascending: false }),
  ]);

  // Checkouts started before the return check land here directly; check them too
  if (typeof payment_id === "string")
    redirect(
      `/api/payments/return?payment_id=${encodeURIComponent(payment_id)}`,
    );

  const phase = (p: Product, status: LaunchStatus) => {
    if (status !== "approved") return status;
    const cmp = p.year - now.year || p.day - now.number;
    return cmp === 0 ? "live" : cmp > 0 ? "scheduled" : "past";
  };

  const live = launches.filter((l) => l.status === "approved");
  const stats = [
    { label: "Launches", value: launches.length, icon: Rocket },
    {
      label: "Upvotes",
      value: live.reduce((n, l) => n + l.product.upvotes, 0),
      icon: Triangle,
    },
    {
      label: "Comments",
      value: live.reduce((n, l) => n + l.product.comments, 0),
      icon: MessageSquare,
    },
  ];

  // Offer Premium for the next free launch that hasn't started yet
  const upgrade = launches.find((l) => {
    const ph = phase(l.product, l.status);
    return (
      !l.product.premium && (ph === "scheduled" || ph === "pending_review")
    );
  });

  return (
    <>
      {directory && (
        <p
          className={`mt-4 flex items-center gap-2 rounded-xl px-3 py-2 text-sm ${
            directory === "failed" || directory === "cancelled"
              ? "bg-rose-50 text-rose-800"
              : "bg-emerald-50 text-emerald-800"
          }`}
        >
          {directory === "failed" || directory === "cancelled" ? (
            <>
              <CircleX className="size-4 shrink-0" />
              The payment didn&apos;t go through, so you weren&apos;t charged.
            </>
          ) : (
            <>
              <CircleCheck className="size-4 shrink-0" />
              Thanks! We&apos;ll start your directory submissions within 2
              working days and email you the report.
            </>
          )}
        </p>
      )}

      {promotion && (
        <p
          className={`mt-4 flex items-center gap-2 rounded-xl px-3 py-2 text-sm ${
            promotion === "failed" || promotion === "cancelled"
              ? "bg-rose-50 text-rose-800"
              : "bg-emerald-50 text-emerald-800"
          }`}
        >
          {promotion === "failed" || promotion === "cancelled" ? (
            <>
              <CircleX className="size-4 shrink-0" />
              The payment didn&apos;t go through, so you weren&apos;t charged.
            </>
          ) : (
            <>
              <CircleCheck className="size-4 shrink-0" />
              Thanks for your order! We&apos;ll email you within one working day
              to get your promotion started.
            </>
          )}
        </p>
      )}

      {badge === "verified" && (
        <p className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          <CircleCheck className="size-4 shrink-0" />
          Badge found, thanks! Your launch is approved, and your link becomes a
          dofollow backlink.
        </p>
      )}
      {badge === "skipped" && (
        <p className="mt-4 flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-sm text-slate-700">
          <CircleCheck className="size-4 shrink-0 text-emerald-600" />
          Your launch is in the review queue. Add the badge any time below to
          get approved right away and turn your link into a dofollow backlink.
        </p>
      )}

      {/* Dodo sends people back here with ?paid=<launch>&status=<result> */}
      {paid &&
        (payStatus === "refunded" ? (
          <p className="mt-4 flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-800">
            <CircleX className="size-4 shrink-0" />
            This payment was refunded, so what it paid for has been removed.
          </p>
        ) : payStatus === "failed" || payStatus === "cancelled" ? (
          <p className="mt-4 flex items-center gap-2 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-800">
            <CircleX className="size-4 shrink-0" />
            The payment didn&apos;t go through, so you weren&apos;t charged. Try
            again with Complete payment below.
          </p>
        ) : (
          <p className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
            <CircleCheck className="size-4 shrink-0" />
            Thanks! Your payment is being confirmed. It can take a minute to
            show here; refresh the page if the status hasn&apos;t changed.
          </p>
        ))}

      {isAdmin(user.email) && (
        <Link
          href="/admin"
          className="mt-4 flex items-center gap-2 rounded-xl bg-slate-900 px-3 py-2 text-sm font-medium text-white"
        >
          <ShieldCheck className="size-4" />
          Review launches waiting for approval
          <ArrowUpRight className="ml-auto size-4" />
        </Link>
      )}

      <dl className="mt-4 grid grid-cols-3 gap-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4"
          >
            <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <s.icon className="size-3.5 shrink-0" />
              <span className="truncate">{s.label}</span>
            </dt>
            <dd className="mt-2 text-xl font-bold tabular-nums tracking-tight text-slate-900 sm:text-2xl">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>

      <h2 className="mb-3 mt-8 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Your products
      </h2>
      {launches.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <p className="font-semibold text-slate-900">No launches yet</p>
          <p className="mt-1 text-sm text-slate-500">
            Submit your product and it shows up here.
          </p>
          <Link
            href="/submit"
            className="btn-pop mt-5 inline-flex h-10 items-center gap-1.5 rounded-xl bg-brand-500 px-4 text-sm font-semibold text-white hover:bg-brand-600"
          >
            <Rocket className="size-4" />
            Launch a product
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200 bg-white">
          {launches.map(({ product: p, status, shareLinks }) => {
            const ph = phase(p, status);
            const st = statusStyle[ph];
            // In review or coming up: worth sharing before launch day
            const canShare = ph === "pending_review" || ph === "scheduled";
            // Free launches without the badge: it puts them on the home page and makes their link dofollow
            const needsBadge =
              !p.premium &&
              !p.badgeVerified &&
              status !== "rejected" &&
              status !== "pending_payment";
            return (
              <li
                key={p.id}
                className="flex flex-wrap items-center gap-3 p-4 sm:gap-4"
              >
                <ProductLogo logo={p.logo} name={p.name} />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 font-semibold text-slate-900">
                    <span className="truncate">{p.name}</span>
                    {p.premium && (
                      <Crown className="size-3.5 shrink-0 text-amber-500" />
                    )}
                  </p>
                  <p className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span
                      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 font-medium ${st.className}`}
                    >
                      <st.icon className="size-3" />
                      {st.label}
                    </span>
                    {dayLabel(p.day)}
                    <span className="flex items-center gap-1">
                      <Triangle className="size-2.5 fill-current" />
                      {p.upvotes}
                    </span>
                  </p>
                </div>
                {/* On phones the button gets its own full-width row under the details */}
                <div className="flex w-full gap-2 empty:hidden sm:w-auto [&>*]:flex-1 sm:[&>*]:flex-none">
                  {status !== "rejected" && (
                    <Link
                      href={`/dashboard/launches/${p.id}`}
                      className="btn-pop flex h-9 items-center justify-center gap-1.5 rounded-lg bg-white px-3 text-xs font-semibold text-slate-900"
                    >
                      <PencilLine className="size-3.5" />
                      Edit
                    </Link>
                  )}
                  {status === "approved" && (
                    <Link
                      href={`/dashboard/launches/${p.id}/analytics`}
                      className="btn-pop flex h-9 items-center justify-center gap-1.5 rounded-lg bg-white px-3 text-xs font-semibold text-slate-900"
                    >
                      {p.premium ? (
                        <BarChart3 className="size-3.5" />
                      ) : (
                        <Lock className="size-3.5" />
                      )}
                      Analytics
                    </Link>
                  )}
                  {status === "pending_payment" && !p.premium && (
                    <SubmitWithoutBoost productId={p.id} />
                  )}
                  {status === "pending_payment" ? (
                    <PayButton
                      productId={p.id}
                      premium={p.premium ?? false}
                      className="btn-pop flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-amber-300 px-3 text-xs font-bold text-slate-900 hover:bg-amber-200 sm:w-auto"
                    >
                      <CreditCard className="size-3.5" />
                      Complete payment
                    </PayButton>
                  ) : status === "approved" ? (
                    <Link
                      href={`/products/${p.slug}`}
                      className="btn-pop flex h-9 items-center justify-center gap-1 rounded-lg bg-amber-300 px-3 text-xs font-bold text-slate-900 hover:bg-amber-200"
                    >
                      View <ArrowUpRight className="size-3.5" />
                    </Link>
                  ) : null}
                </div>
                {needsBadge && (
                  <details className="group w-full rounded-2xl border border-amber-300 bg-amber-50/60 px-4 py-3">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                      <span className="flex items-center gap-2">
                        <BadgeCheck className="size-4 text-amber-600" />
                        Add our badge to show on the home page
                      </span>
                      <ChevronDown className="size-4 shrink-0 text-slate-400 transition group-open:rotate-180" />
                    </summary>
                    <div className="mt-4">
                      <BadgeStep
                        productId={p.id}
                        slug={p.slug}
                        website={p.website}
                      />
                    </div>
                  </details>
                )}
                {canShare && (
                  <details className="group w-full rounded-2xl bg-slate-50 px-4 py-3">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                      <span className="flex items-center gap-2">
                        <Share2 className="size-4 text-brand-600" />
                        {shareLinks.length
                          ? "Shared · in the fast lane"
                          : "Share on 3 platforms, launch sooner"}
                      </span>
                      <ChevronDown className="size-4 shrink-0 text-slate-400 transition group-open:rotate-180" />
                    </summary>
                    <div className="mt-4">
                      <ShareKit
                        productId={p.id}
                        slug={p.slug}
                        name={p.name}
                        tagline={p.tagline}
                        website={p.website}
                        day={p.day}
                        free={!p.premium}
                        siteUrl={SITE_URL}
                        sharedLinks={shareLinks}
                      />
                    </div>
                  </details>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {launches.length > 0 && (dirOrders ?? []).length === 0 && (
        <DirectoryOffer name={launches[0].product.name} className="mt-8" />
      )}

      {(dirOrders ?? []).length > 0 && (
        <>
          <h2 className="mb-3 mt-8 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Directory submissions
          </h2>
          <ul className="divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200 bg-white">
            {(dirOrders ?? []).map((o) => {
              const pkg = getDirectoryPackage(o.package);
              const label =
                o.status === "done"
                  ? "Done · report sent"
                  : o.status === "in_progress"
                    ? "In progress"
                    : o.status === "refunded"
                      ? "Refunded"
                      : "Paid · starting soon";
              return (
                <li key={o.id} className="flex items-center gap-3 p-4">
                  <span className="badge-pop flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-300 text-slate-900">
                    <Send className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-slate-900">
                      {o.product_name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {pkg?.count} directories · {label}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}

      {upgrade && (
        <div className="mt-4 flex flex-wrap items-center gap-4 rounded-3xl bg-gradient-to-br from-brand-500 to-indigo-600 p-5 text-white">
          <span className="badge-pop flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-300 text-slate-900">
            <Crown className="size-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold">
              Upgrade {upgrade.product.name} to Premium
            </span>
            <span className="block text-sm text-white/75">
              Go live today and get featured for 7 days for ${PREMIUM_PAY}.
            </span>
          </span>
          <PayButton
            productId={upgrade.product.id}
            premium
            className="btn-pop flex h-10 items-center gap-1.5 rounded-xl bg-amber-300 px-4 text-sm font-bold text-slate-900 hover:bg-amber-200"
          >
            Upgrade
          </PayButton>
        </div>
      )}
    </>
  );
}
