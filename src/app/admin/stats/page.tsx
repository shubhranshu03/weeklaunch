import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminNav, MiniBars, usd } from "@/components/admin/AdminNav";
import { SiteShell } from "@/components/SiteShell";
import { adminStats, type Series } from "@/lib/adminData";
import { requireAdmin } from "@/lib/adminGuard";

export const metadata: Metadata = {
  title: "Admin: numbers",
  robots: { index: false, follow: false },
};

export default function StatsPage() {
  return (
    <SiteShell>
      <AdminNav active="/admin/stats" />
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        Numbers
      </h1>
      <p className="mt-0.5 text-sm text-slate-500">
        Last 30 days unless it says otherwise. Sample launches are left out.
      </p>
      <Suspense
        fallback={
          <div className="mt-6 h-96 animate-pulse rounded-3xl bg-slate-200/60" />
        }
      >
        <Stats />
      </Suspense>
    </SiteShell>
  );
}

function Card({
  title,
  big,
  sub,
  bars,
  color,
  children,
}: {
  title: string;
  big: string;
  sub: string;
  bars?: number[];
  color?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {title}
      </h2>
      <p className="mt-1 text-3xl font-bold tabular-nums text-slate-900">
        {big}
      </p>
      <p className="text-xs text-slate-500">{sub}</p>
      {bars && (
        <div className="mt-3">
          <MiniBars values={bars} label={title} color={color} />
        </div>
      )}
      {children}
    </section>
  );
}

const n = (x: number) => x.toLocaleString("en-US");
const seriesSub = (s: Series) =>
  `${n(s.last7)} in 7 days · ${n(s.total)} all time`;

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-semibold tabular-nums text-slate-900">{value}</dd>
    </div>
  );
}

async function Stats() {
  await requireAdmin("/admin/stats");
  const s = await adminStats();

  return (
    <div className="mt-5 space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card
          title="Revenue"
          big={usd(s.revenue.last30)}
          sub={`${usd(s.revenue.last7)} in 7 days · ${usd(s.revenue.total)} all time`}
          bars={s.revenue.byDay}
          color="bg-emerald-500"
        >
          <dl className="mt-3 space-y-1 border-t border-slate-100 pt-3">
            <Row label="Sales, all time" value={n(s.revenue.sales)} />
            <Row label="Refunded, all time" value={usd(s.revenue.refunded)} />
          </dl>
        </Card>
        <Card
          title="Sign-ups"
          big={n(s.signups.last30)}
          sub={seriesSub(s.signups)}
          bars={s.signups.byDay}
        />
        <Card
          title="Launches submitted"
          big={n(s.launches.last30)}
          sub={seriesSub(s.launches)}
          bars={s.launches.byDay}
          color="bg-orange-400"
        >
          <dl className="mt-3 space-y-1 border-t border-slate-100 pt-3">
            <Row label="Live now" value={n(s.launches.live)} />
            <Row label="Waiting for review" value={n(s.launches.waiting)} />
            <Row label="Scheduled" value={n(s.launches.scheduled)} />
            <Row label="Premium, all time" value={n(s.launches.premium)} />
          </dl>
        </Card>
        <Card
          title="Product page views"
          big={n(s.traffic.views.last30)}
          sub={`${n(s.traffic.views.last7)} in 7 days · ${n(s.traffic.clicks)} website clicks`}
          bars={s.traffic.views.byDay}
          color="bg-sky-500"
        >
          {!s.traffic.tracking ? (
            <p className="mt-3 text-xs text-amber-700">
              Tracking isn&apos;t switched on yet (database migration 013).
            </p>
          ) : (
            s.traffic.sources.length > 0 && (
              <dl className="mt-3 space-y-1 border-t border-slate-100 pt-3">
                {s.traffic.sources.map((x) => (
                  <Row
                    key={x.source}
                    label={
                      x.source === "direct" ? "Direct or unknown" : x.source
                    }
                    value={n(x.views)}
                  />
                ))}
              </dl>
            )
          )}
          <p className="mt-3 text-xs text-slate-400">
            Counts product pages only. Your site-wide visitors are in your
            analytics tool.
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card
          title="Upvotes"
          big={n(s.community.upvotes.last30)}
          sub={`${n(s.community.upvotes.last7)} in 7 days`}
          bars={s.community.upvotes.byDay}
          color="bg-brand-400"
        />
        <Card
          title="Comments"
          big={n(s.community.comments.last30)}
          sub={`${n(s.community.comments.last7)} in 7 days`}
          bars={s.community.comments.byDay}
          color="bg-brand-400"
        />
        <Card
          title="Reviews"
          big={n(s.community.reviews.last30)}
          sub={`${n(s.community.reviews.last7)} in 7 days`}
          bars={s.community.reviews.byDay}
          color="bg-brand-400"
        />
      </div>
    </div>
  );
}
