import Link from "next/link";
import { ArrowRight, Award, Send, TrendingUp } from "lucide-react";
import { Masthead } from "@/components/paper/Masthead";
import { ProductLogo } from "@/components/ProductRow";
import { directoryPackages } from "@/lib/directories";
import { getHallOfFame, getHomeFeed, type HomeFeed as Feed } from "@/lib/feed";
import { getSidebarAds, type SidebarAd } from "@/lib/sidebarAds";
import { BrowseNav } from "./BrowseNav";
import { AdvertiseTile, SideTile, SponsorStrip, type Tile } from "./SideTiles";

const fmt = (n: number) => n.toLocaleString("en-US");

// The frame of the home and browse pages: sponsor tiles (or strips on smaller
// screens), the top bar, the Browse column on the left and the widgets on the
// right. The page's own content goes in the middle.
export async function BrowseShell({ children }: { children: React.ReactNode }) {
  const [feed, ads, fame] = await Promise.all([
    getHomeFeed(),
    getSidebarAds(),
    getHallOfFame(),
  ]);

  // Side columns on very wide screens: sponsors first, then featured launches
  const seen = new Set<string>();
  const tiles: Tile[] = [
    ...Object.values(ads).map((ad) => ({ kind: "ad" as const, ad })),
    ...[...feed.featured, ...feed.recent.filter((p) => p.premium)]
      .filter((p) => !seen.has(p.slug) && seen.add(p.slug))
      .map((product) => ({ kind: "product" as const, product })),
  ].slice(0, 9);
  // Same number on each side (up to 4), each ending with "Advertise here"
  // A lone sponsor goes on the right
  const perSide = Math.min(4, Math.floor(tiles.length / 2));
  const left = tiles.filter((_, i) => i % 2 === 0).slice(0, perSide);
  const right =
    tiles.length === 1
      ? tiles
      : tiles.filter((_, i) => i % 2 === 1).slice(0, perSide);
  const sponsor = Object.values(ads)[0];

  return (
    <>
      {/* Below 1440px the sponsors scroll in a strip above the bar and along the bottom */}
      <SponsorStrip tiles={tiles} />
      <Masthead />
      <SponsorStrip tiles={[...tiles].reverse()} bottom />

      <div>
        {/* Wide screens: sponsor columns pinned to the window on both sides */}
        <SideRail tiles={left} label="Sponsors" side="left" advertise />
        <SideRail
          tiles={right}
          label="Featured launches"
          side="right"
          // A lone sponsor stands alone, so each side shows one card
          advertise={tiles.length !== 1}
        />

        <div className={`min-w-0 ${center}`}>
          <div className="pb-6 pt-4 lg:grid lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-4 lg:pt-6 xl:grid-cols-[200px_minmax(0,1fr)_minmax(240px,250px)]">
            <aside className="hidden xl:col-start-1 xl:row-start-1 xl:block">
              <div className="no-scrollbar sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pb-6">
                <BrowseNav />
              </div>
            </aside>

            <main className="min-w-0 lg:col-start-1 lg:row-start-1 xl:col-start-2">
              <div className="mb-3 lg:hidden">
                <PulseBar feed={feed} />
              </div>
              {children}
            </main>

            <aside className="mt-8 lg:col-start-2 lg:row-start-1 lg:mt-0 xl:col-start-3">
              {/* Stays in view while the feed scrolls; scrolls on its own if taller than the window */}
              <div className="no-scrollbar flex flex-col gap-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pb-6">
                {sponsor && <SponsorCard ad={sponsor} />}
                <div className="hidden lg:block">
                  <Pulse feed={feed} />
                </div>
                <DirectoriesCard />
                <FameCard entries={fame.day.slice(0, 3)} />
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}

// What shows while the frame's data loads
export function BrowseShellFallback() {
  return (
    <>
      <Masthead />
      <div className="mx-auto mt-6 h-[600px] w-full max-w-[1248px] animate-pulse rounded-2xl bg-slate-100" />
    </>
  );
}

export // Width of the middle column, shared by the bar, the page and the footer strip
const center =
  "mx-auto w-full px-4 min-[1440px]:max-w-[min(1248px,calc(100vw-424px))] min-[1440px]:px-0";

// The sponsor column on each side of wide screens. It's pinned to the window
// (it never scrolls away) and fills the space beside the middle column.
function SideRail({
  tiles,
  label,
  side,
  advertise = false,
}: {
  tiles: Tile[];
  label: string;
  side: "left" | "right";
  advertise?: boolean;
}) {
  return (
    <aside
      aria-label={label}
      className={`fixed bottom-0 top-16 z-30 hidden w-[max(188px,calc((100vw-1248px)/2-24px))] overflow-hidden min-[1440px]:flex ${
        side === "left" ? "left-0" : "right-0"
      }`}
    >
      <div className="mx-auto flex w-full max-w-72 flex-col items-center justify-center gap-2.5 px-2 py-4">
        {tiles.map((t, i) => (
          <SideTile key={i} tile={t} />
        ))}
        {advertise && <AdvertiseTile />}
      </div>
    </aside>
  );
}

const card = "rounded-2xl border border-slate-200 bg-white p-4";
const cardTitle =
  "flex items-center gap-2 text-[15px] font-semibold text-slate-900";
const outlineBtn =
  "mt-3 flex h-9 items-center justify-center gap-1 rounded-lg border border-slate-200 text-sm font-medium text-slate-800 hover:bg-slate-50";

function sparkPoints(byDay: number[]) {
  const max = Math.max(1, ...byDay);
  return byDay
    .map((n, i) => `${(i / (byDay.length - 1)) * 200},${38 - (n / max) * 34}`)
    .join(" ");
}

// The stats card as one slim bar, above the hero on phones and tablets
function PulseBar({ feed }: { feed: Feed }) {
  const { byDay, launches, votes } = feed.pulse;
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5">
      <TrendingUp className="size-4 shrink-0 text-brand-500" />
      <p className="shrink-0 text-sm">
        <strong className="font-bold tabular-nums text-slate-900">
          {fmt(launches)}
        </strong>{" "}
        <span className="text-slate-500">launches</span>
      </p>
      <svg
        viewBox="0 0 200 40"
        className="h-6 min-w-0 flex-1"
        preserveAspectRatio="none"
        aria-hidden
      >
        <polyline
          points={sparkPoints(byDay)}
          fill="none"
          stroke="var(--color-brand-500)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <p className="shrink-0 border-l border-slate-200 pl-3 text-sm">
        <strong className="font-bold tabular-nums text-slate-900">
          {fmt(votes)}
        </strong>{" "}
        <span className="text-slate-500">upvotes</span>
      </p>
    </div>
  );
}

// Real launches per day over the last 30 days
function Pulse({ feed }: { feed: Feed }) {
  const { byDay, launches, votes } = feed.pulse;
  const points = sparkPoints(byDay);
  return (
    <section className={card}>
      <h2 className={cardTitle}>
        <TrendingUp className="size-4 text-brand-500" />
        Launches
      </h2>
      <p className="mt-2 flex items-baseline gap-2">
        <span className="text-2xl font-bold tabular-nums text-slate-900">
          {fmt(launches)}
        </span>
        <span className="text-xs text-slate-500">last 30 days</span>
      </p>
      <svg
        viewBox="0 0 200 40"
        className="mt-2 h-10 w-full"
        preserveAspectRatio="none"
        aria-hidden
      >
        <polyline
          points={points}
          fill="none"
          stroke="var(--color-brand-500)"
          strokeWidth="2"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <p className="mt-2 text-xs text-slate-500">
        {fmt(votes)} upvotes on these launches
      </p>
    </section>
  );
}

// The first sponsor, at the top of the right column
function SponsorCard({ ad }: { ad: SidebarAd }) {
  return (
    <a
      href={ad.link}
      target="_blank"
      rel="sponsored noopener"
      className="group block rounded-2xl border border-amber-200 bg-gradient-to-b from-amber-50/70 to-white p-4 transition hover:border-amber-300 hover:shadow-[0_8px_24px_-16px_rgb(15_23_42/0.35)]"
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-700">
        {ad.sample ? "Sample ad" : "Sponsored"}
      </p>
      <div className="mt-3 flex items-center gap-3">
        {ad.logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- advertiser logo from storage
          <img
            src={ad.logoUrl}
            alt=""
            loading="lazy"
            className="size-11 shrink-0 rounded-xl object-cover"
          />
        ) : (
          <span
            className="flex size-11 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white"
            style={{ backgroundColor: ad.color }}
          >
            {ad.brand.charAt(0)}
          </span>
        )}
        <span className="min-w-0">
          <span className="block truncate text-[15px] font-semibold text-slate-900 group-hover:text-brand-700">
            {ad.brand}
          </span>
          <span className="line-clamp-2 text-xs leading-snug text-slate-600">
            {ad.tagline}
          </span>
        </span>
      </div>
      {ad.details && (
        <p className="mt-2 text-xs text-slate-500">{ad.details}</p>
      )}
      <span className="mt-3 flex h-9 items-center justify-center gap-1 rounded-lg bg-slate-900 text-sm font-semibold text-white">
        Visit {ad.brand} <ArrowRight className="size-4" />
      </span>
    </a>
  );
}

function DirectoriesCard() {
  const top = directoryPackages[directoryPackages.length - 1];
  const from = Math.min(...directoryPackages.map((p) => p.price));
  return (
    <section className={card}>
      <h2 className={cardTitle}>
        <Send className="size-4 text-brand-500" />
        Submit to {top.count} directories
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Share your product once. We submit it by hand, strongest sites first,
        from ${from}.
      </p>
      <Link href="/directory-submission" className={outlineBtn}>
        Start submission <ArrowRight className="size-4" />
      </Link>
    </section>
  );
}

function FameCard({
  entries,
}: {
  entries: Awaited<ReturnType<typeof getHallOfFame>>["day"];
}) {
  return (
    <section className={card}>
      <h2 className={cardTitle}>
        <Award className="size-4 text-amber-500" />
        Hall of Fame
      </h2>
      {entries.length === 0 ? (
        <p className="mt-2 text-sm text-slate-500">
          The first winners appear when the first launch day ends.
        </p>
      ) : (
        <ul className="mt-3 space-y-3">
          {entries.map((e) => (
            <li key={`${e.award.from}-${e.product.slug}`}>
              <Link
                href={`/products/${e.product.slug}`}
                className="group flex items-center gap-3"
              >
                <ProductLogo
                  logo={e.product.logo}
                  name={e.product.name}
                  size="sm"
                />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-slate-900 group-hover:text-brand-700">
                    {e.product.name}
                  </span>
                  <span className="block text-xs text-slate-500">
                    #{e.award.rank} Product of the Day
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Link href="/hall-of-fame" className={outlineBtn}>
        View all <ArrowRight className="size-4" />
      </Link>
    </section>
  );
}
