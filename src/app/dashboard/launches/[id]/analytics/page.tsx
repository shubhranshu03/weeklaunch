import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowLeft,
  Crown,
  Lock,
  ArrowUpRight,
  ChevronUp,
  Eye,
  MousePointerClick,
} from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { launchStats } from "@/lib/analytics";
import { requireUser } from "@/lib/auth";
import { dayLabel, dayNumber } from "@/lib/days";
import { PREMIUM_PRICE } from "@/lib/data";
import { PayButton } from "@/components/PayButton";
import { db } from "@/lib/db";

export const metadata: Metadata = {
  title: "Launch analytics",
  robots: { index: false, follow: false },
};

export default function AnalyticsPage({
  params,
}: PageProps<"/dashboard/launches/[id]/analytics">) {
  return (
    <SiteShell>
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft className="size-4" />
        My launches
      </Link>
      <Suspense
        fallback={
          <div className="mt-4 h-96 animate-pulse rounded-2xl bg-slate-200/60" />
        }
      >
        <Stats params={params} />
      </Suspense>
    </SiteShell>
  );
}

// A small bar chart: one bar per day
function Bars({
  values,
  days,
  color,
  label,
}: {
  values: number[];
  days: number[];
  color: string;
  label: string;
}) {
  const max = Math.max(1, ...values);
  return (
    <div>
      <div
        role="img"
        aria-label={`${label} per day, last ${days.length} days`}
        className="flex h-28 items-end gap-[3px]"
      >
        {values.map((v, i) => (
          <span
            key={days[i]}
            title={`${dayLabel(days[i])}: ${v}`}
            className={`flex-1 rounded-t-sm ${v ? color : "bg-slate-100"}`}
            style={{ height: `${Math.max(4, (v / max) * 100)}%` }}
          />
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[11px] text-slate-400">
        <span>{dayLabel(days[0], { weekday: false })}</span>
        <span>Today</span>
      </div>
    </div>
  );
}

async function Stats({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser(`/dashboard/launches/${id}/analytics`);
  // Only the maker's own launch; anything else looks like it doesn't exist
  const { data: product } = /^[0-9a-f-]{36}$/.test(id)
    ? await db()
        .from("products")
        .select("id, slug, name, plan, status, launch_day")
        .eq("id", id)
        .eq("maker_id", user.id)
        .maybeSingle<{
          id: string;
          slug: string;
          name: string;
          plan: "free" | "premium";
          status: string;
          launch_day: number;
        }>()
    : { data: null };
  if (!product) notFound();

  // Analytics come with Premium launches
  if (product.plan !== "premium") {
    const notLiveYet =
      product.status !== "rejected" &&
      (product.status !== "approved" ||
        product.launch_day > dayNumber(new Date()));
    return (
      <Locked name={product.name} id={product.id} canUpgrade={notLiveYet} />
    );
  }

  const s = await launchStats(product.id);
  const ctr = s.totals.views
    ? Math.round((s.totals.clicks / s.totals.views) * 1000) / 10
    : 0;

  return (
    <>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            {product.name} analytics
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">Last 30 days</p>
        </div>
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
        >
          View launch page <ArrowUpRight className="size-4" />
        </Link>
      </div>

      {!s.available && (
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Visit tracking isn&apos;t switched on for this site yet, so views,
          clicks and sources show zero. Upvotes are counted already.
        </p>
      )}

      <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { icon: Eye, label: "Page views", value: s.totals.views },
          {
            icon: MousePointerClick,
            label: "Website clicks",
            value: s.totals.clicks,
          },
          { icon: ArrowUpRight, label: "Click rate", value: `${ctr}%` },
          { icon: ChevronUp, label: "New upvotes", value: s.totals.upvotes },
        ].map((x) => (
          <div
            key={x.label}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3"
          >
            <dt className="flex items-center gap-1.5 text-xs text-slate-500">
              <x.icon className="size-3.5" />
              {x.label}
            </dt>
            <dd className="mt-1 text-2xl font-bold tabular-nums text-slate-900">
              {typeof x.value === "number"
                ? x.value.toLocaleString("en-US")
                : x.value}
            </dd>
          </div>
        ))}
      </dl>

      <section className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-slate-900">Page views</h2>
          <div className="mt-3">
            <Bars
              values={s.views}
              days={s.days}
              color="bg-brand-500"
              label="Page views"
            />
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-slate-900">Upvotes</h2>
          <div className="mt-3">
            <Bars
              values={s.upvotes}
              days={s.days}
              color="bg-orange-400"
              label="Upvotes"
            />
          </div>
        </div>
      </section>

      <section className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="text-sm font-semibold text-slate-900">
          Where visitors came from
        </h2>
        {s.sources.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">
            No visits counted yet. Share your launch link to see where people
            come from.
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {s.sources.map((src) => (
              <li key={src.source} className="text-sm">
                <div className="flex justify-between">
                  <span className="font-medium capitalize text-slate-800">
                    {src.source === "direct"
                      ? "Direct or unknown"
                      : src.source === "indieship"
                        ? "IndieShip (inside the site)"
                        : src.source}
                  </span>
                  <span className="tabular-nums text-slate-500">
                    {src.views}
                  </span>
                </div>
                <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <span
                    className="block h-full rounded-full bg-brand-500"
                    style={{
                      width: `${(src.views / s.sources[0].views) * 100}%`,
                    }}
                  />
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

// Free launches see what analytics show, and how to get them
function Locked({
  name,
  id,
  canUpgrade,
}: {
  name: string;
  id: string;
  canUpgrade: boolean;
}) {
  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="relative p-5">
        {/* A blurred preview of the page, so makers see what they get */}
        <div aria-hidden className="pointer-events-none select-none blur-[3px]">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {["Page views", "Website clicks", "Click rate", "New upvotes"].map(
              (l, i) => (
                <div
                  key={l}
                  className="rounded-xl border border-slate-200 px-4 py-3"
                >
                  <p className="text-xs text-slate-500">{l}</p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">
                    {["1,284", "312", "24.3%", "96"][i]}
                  </p>
                </div>
              ),
            )}
          </div>
          <div className="mt-4 flex h-28 items-end gap-[3px]">
            {Array.from({ length: 30 }, (_, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-sm bg-brand-400"
                style={{ height: `${20 + ((i * 37) % 80)}%` }}
              />
            ))}
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center bg-white/60 p-4">
          <div className="max-w-sm rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-lg">
            <span className="mx-auto flex size-11 items-center justify-center rounded-xl bg-amber-300 text-slate-900">
              <Lock className="size-5" />
            </span>
            <h1 className="mt-3 text-lg font-semibold text-slate-900">
              Analytics come with Premium
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              See page views, clicks to your website, upvotes over time and
              where your visitors come from.
            </p>
            {canUpgrade ? (
              <PayButton
                productId={id}
                premium
                className="mx-auto mt-4 flex h-10 items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-700"
              >
                <Crown className="size-4" />
                Upgrade {name} for ${PREMIUM_PRICE}
              </PayButton>
            ) : (
              <>
                <p className="mt-3 text-xs text-slate-500">
                  {name} is already live, so it can&apos;t be upgraded now.
                </p>
                <Link
                  href="/submit"
                  className="mx-auto mt-3 inline-flex h-10 items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-700"
                >
                  <Crown className="size-4" />
                  Launch your next product with Premium
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
