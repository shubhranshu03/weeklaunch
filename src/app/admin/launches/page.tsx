import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Crown, Home, Pencil, Search, Sparkles, Zap } from "lucide-react";
import { ActionButton } from "@/components/admin/ActionButton";
import { AdminNav, Chip } from "@/components/admin/AdminNav";
import { ProductLogo } from "@/components/ProductRow";
import { SiteShell } from "@/components/SiteShell";
import {
  setFeatured,
  setLaunchVisible,
  setOnHome,
} from "@/lib/actions/admin";
import { adminLaunches, type LaunchFilter } from "@/lib/adminData";
import { requireAdmin } from "@/lib/adminGuard";
import { dayLabel, dayNumber } from "@/lib/days";
import { isFeatured } from "@/lib/featured";

export const metadata: Metadata = {
  title: "Admin: launches",
  robots: { index: false, follow: false },
};

const filters: { id: LaunchFilter; label: string }[] = [
  { id: "live", label: "Live" },
  { id: "scheduled", label: "Scheduled" },
  { id: "review", label: "In review" },
  { id: "unpaid", label: "Unpaid" },
  { id: "removed", label: "Removed" },
  { id: "all", label: "All" },
];

export default function LaunchesPage({
  searchParams,
}: PageProps<"/admin/launches">) {
  return (
    <SiteShell>
      <AdminNav active="/admin/launches" />
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        Launches
      </h1>
      <p className="mt-0.5 text-sm text-slate-500">
        Feature a launch on the home page, take one off the site, or fix its
        details.
      </p>
      <Suspense
        fallback={
          <div className="mt-6 h-96 animate-pulse rounded-3xl bg-slate-200/60" />
        }
      >
        <List searchParams={searchParams} />
      </Suspense>
    </SiteShell>
  );
}

const statusChip = (status: string, day: number, today: number) =>
  status === "approved" ? (
    day <= today ? (
      <Chip tone="green">Live</Chip>
    ) : (
      <Chip tone="slate">Scheduled</Chip>
    )
  ) : status === "pending_review" ? (
    <Chip tone="amber">In review</Chip>
  ) : status === "pending_payment" ? (
    <Chip tone="slate">Unpaid</Chip>
  ) : (
    <Chip tone="rose">Removed</Chip>
  );

async function List({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin("/admin/launches");
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) =>
    (Array.isArray(v) ? v[0] : v) ?? "";
  const filter = (filters.find((f) => f.id === one(sp.show))?.id ??
    "live") as LaunchFilter;
  const q = one(sp.q).slice(0, 80);
  const list = await adminLaunches(filter, q);
  const today = dayNumber(new Date());
  const href = (show: string) =>
    `/admin/launches?show=${show}${q ? `&q=${encodeURIComponent(q)}` : ""}`;

  return (
    <>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {filters.map((f) => (
            <Link
              key={f.id}
              href={href(f.id)}
              aria-current={f.id === filter ? "page" : undefined}
              className={`rounded-full px-3 py-1 text-sm font-medium ${
                f.id === filter
                  ? "bg-brand-500 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:text-slate-900"
              }`}
            >
              {f.label}
            </Link>
          ))}
        </div>
        <form action="/admin/launches" className="relative w-full sm:w-64">
          <input type="hidden" name="show" value={filter} />
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input
            name="q"
            defaultValue={q}
            placeholder="Search name or maker"
            aria-label="Search launches"
            className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-brand-400"
          />
        </form>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        {list.length === 300 ? "First 300" : list.length} launch
        {list.length === 1 ? "" : "es"}
      </p>

      {list.length === 0 ? (
        <p className="mt-3 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-sm text-slate-500">
          No launches here.
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200 bg-white">
          {list.map(({ product: p, status }) => {
            const featured = isFeatured(p, today);
            const live = status === "approved" && p.day <= today;
            return (
              <li key={p.id} className="flex flex-wrap items-center gap-3 p-4">
                <ProductLogo logo={p.logo} name={p.name} />
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-1.5">
                    {status === "approved" ? (
                      <Link
                        href={`/products/${p.slug}`}
                        className="truncate font-semibold text-slate-900 hover:underline"
                      >
                        {p.name}
                      </Link>
                    ) : (
                      <span className="truncate font-semibold text-slate-900">
                        {p.name}
                      </span>
                    )}
                    {p.premium && (
                      <Crown
                        aria-label="Premium"
                        className="size-3.5 text-amber-500"
                      />
                    )}
                    {p.boosted && (
                      <Zap
                        aria-label="Boost"
                        className="size-3.5 text-brand-600"
                      />
                    )}
                    {statusChip(status, p.day, today)}
                    {featured && (
                      <Chip tone="brand">
                        <Sparkles className="mr-1 size-3" />
                        Featured
                        {p.featuredUntil != null && p.featuredUntil >= today
                          ? ` until ${dayLabel(p.featuredUntil, { weekday: false })}`
                          : ""}
                      </Chip>
                    )}
                    {p.sample && <Chip tone="slate">Sample</Chip>}
                  </p>
                  <p className="truncate text-sm text-slate-500">{p.tagline}</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {dayLabel(p.day)} · ▲ {p.upvotes} · {p.comments} comments ·
                    by{" "}
                    {p.maker.handle ? (
                      <Link
                        href={`/admin/users?q=${encodeURIComponent(p.maker.handle)}`}
                        className="hover:underline"
                      >
                        @{p.maker.handle}
                      </Link>
                    ) : (
                      p.maker.name
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap items-start justify-end gap-1.5">
                  {live &&
                    (p.featuredUntil != null && p.featuredUntil >= today ? (
                      <ActionButton action={setFeatured.bind(null, p.id, null)}>
                        Stop featuring
                      </ActionButton>
                    ) : (
                      <ActionButton
                        tone="primary"
                        action={setFeatured.bind(null, p.id, 7)}
                      >
                        <Sparkles className="size-3.5" />
                        Feature 7 days
                      </ActionButton>
                    ))}
                  {/* Free launches reach the home page through their badge, or this */}
                  {!p.premium &&
                    !p.sample &&
                    (status === "approved" || status === "pending_review") &&
                    (p.badgeVerified && live ? (
                      <ActionButton
                        action={setOnHome.bind(null, p.id, false)}
                        confirm={`Take ${p.name} off the home page? It stays on its own page.`}
                      >
                        Hide from home
                      </ActionButton>
                    ) : (
                      <ActionButton
                        tone="primary"
                        action={setOnHome.bind(null, p.id, true)}
                        confirm={`Put ${p.name} on the home page now, without its badge?`}
                      >
                        <Home className="size-3.5" />
                        Show on home
                      </ActionButton>
                    ))}
                  <Link
                    href={`/admin/launches/${p.id}`}
                    className="flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:border-slate-300"
                  >
                    <Pencil className="size-3.5" />
                    Edit
                  </Link>
                  {status === "rejected" ? (
                    <ActionButton
                      action={setLaunchVisible.bind(null, p.id, true)}
                      confirm={`Put ${p.name} back on the site?`}
                    >
                      Restore
                    </ActionButton>
                  ) : status === "approved" || status === "pending_review" ? (
                    <ActionButton
                      tone="danger"
                      action={setLaunchVisible.bind(null, p.id, false)}
                      confirm={`Remove ${p.name} from the site? You can restore it later.`}
                    >
                      Remove
                    </ActionButton>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
