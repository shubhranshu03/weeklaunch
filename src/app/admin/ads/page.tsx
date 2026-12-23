import type { Metadata } from "next";
import { Suspense } from "react";
import { ActionButton } from "@/components/admin/ActionButton";
import { AdForm } from "@/components/admin/AdForm";
import { AdminNav, Chip } from "@/components/admin/AdminNav";
import { SiteShell } from "@/components/SiteShell";
import { endCenterAd } from "@/lib/actions/ads";
import { requireAdmin } from "@/lib/adminGuard";
import { allCenterAds, nextFreeStart } from "@/lib/centerAds";
import { dayLabel, dayNumber, daysAround } from "@/lib/days";
import { HOME_AD_DAYS } from "@/lib/growth";

export const metadata: Metadata = {
  title: "Admin: ads",
  robots: { index: false, follow: false },
};

export default function AdsPage({ searchParams }: PageProps<"/admin/ads">) {
  return (
    <SiteShell>
      <AdminNav active="/admin/ads" />
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        Home page ads
      </h1>
      <p className="mt-0.5 text-sm text-slate-500">
        Check the customer&apos;s site, then add their ad. It comes off by
        itself after its last day.
      </p>
      <Suspense
        fallback={
          <div className="mt-6 h-96 animate-pulse rounded-3xl bg-slate-200/60" />
        }
      >
        <Ads searchParams={searchParams} />
      </Suspense>
    </SiteShell>
  );
}

async function Ads({
  searchParams,
}: {
  searchParams: PageProps<"/admin/ads">["searchParams"];
}) {
  const sp = await searchParams;
  const one = (k: string) => {
    const v = sp[k];
    return (Array.isArray(v) ? v[0] : v) ?? "";
  };
  const from = new URLSearchParams(
    ["brand", "tagline", "link", "days"].flatMap((k) =>
      one(k) ? [[k, one(k)]] : [],
    ),
  ).toString();
  // Signing in again keeps the order's details in the form
  const me = await requireAdmin(`/admin/ads${from ? `?${from}` : ""}`);
  const ads = await allCenterAds();
  if (!ads)
    return (
      <p className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
        Run database migration 0010 (ads) to use this page.
      </p>
    );
  const today = dayNumber(new Date());
  const days = HOME_AD_DAYS.includes(Number(one("days")))
    ? Number(one("days"))
    : 7;

  return (
    <>
      <AdForm
        userId={me.id}
        initial={{
          brand: one("brand"),
          tagline: one("tagline"),
          link: one("link"),
          days,
        }}
        firstFree={Object.fromEntries(
          HOME_AD_DAYS.map((d) => [d, nextFreeStart(ads, d, today)]),
        )}
        dates={daysAround(new Date(), 0, 120).map((d) => ({
          number: d.number,
          label: d.label,
        }))}
      />
      <h2 className="mt-10 text-lg font-semibold tracking-tight text-slate-900">
        All ads
      </h2>
      {ads.length === 0 ? (
        <p className="mt-3 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-sm text-slate-500">
          No ads yet.
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200 bg-white">
          {ads.map((a) => {
            const over = a.endDay < today;
            return (
              <li key={a.id} className="flex flex-wrap items-center gap-3 p-4">
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-1.5 font-semibold text-slate-900">
                    {a.brand}
                    {over ? (
                      <Chip tone="slate">Ended</Chip>
                    ) : a.startDay > today ? (
                      <Chip tone="amber">Scheduled</Chip>
                    ) : (
                      <Chip tone="green">Live</Chip>
                    )}
                  </p>
                  <p className="mt-0.5 break-words text-sm text-slate-600">
                    {a.tagline}
                  </p>
                  <p className="mt-0.5 break-all text-xs text-slate-500">
                    {!over &&
                      `${dayLabel(a.startDay)} to ${dayLabel(a.endDay)} · `}
                    {a.link}
                  </p>
                </div>
                {!over && (
                  <ActionButton
                    action={endCenterAd.bind(null, a.id)}
                    confirm={`Take ${a.brand}'s ad off the site?`}
                    tone="danger"
                  >
                    End now
                  </ActionButton>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
