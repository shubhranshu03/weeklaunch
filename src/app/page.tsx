import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Send,
  SlidersHorizontal,
  Search,
  TrendingUp,
  Trophy,
  Wrench,
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Footer } from "@/components/Footer";
import { AiLogos } from "@/components/home/AiLogos";
import { BrowseNav } from "@/components/home/BrowseNav";
import { HomeFeed } from "@/components/home/HomeFeed";
import {
  AdvertiseTile,
  SideTile,
  SponsorStrip,
  type Tile,
} from "@/components/home/SideTiles";
import { Masthead } from "@/components/paper/Masthead";
import { ProductLogo } from "@/components/ProductRow";
import { directoryPackages } from "@/lib/directories";
import { getHallOfFame, getHomeFeed, type HomeFeed as Feed } from "@/lib/feed";
import { getSidebarAds } from "@/lib/sidebarAds";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";
import { toolHref, tools } from "@/lib/tools";

// Reads the database (Cloudflare D1), which only exists while serving a
// request; the data itself is cached (see src/lib/products.ts)
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const fmt = (n: number) => n.toLocaleString("en-US");

// Today's launches, the top of each day, week and month, and what's trending
export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${SITE_URL}/#home`,
          url: SITE_URL,
          name: "Today's product launches on IndieShip",
          description: SITE_DESCRIPTION,
          isPartOf: { "@id": `${SITE_URL}/#website` },
        }}
      />
      <Suspense
        fallback={
          <>
            <Masthead />
            <div className="mx-auto mt-6 h-[600px] w-full max-w-[1248px] animate-pulse rounded-2xl bg-slate-100" />
          </>
        }
      >
        <Front />
      </Suspense>
      <Footer cta={false} />
    </div>
  );
}

async function Front() {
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
  const left = tiles.filter((_, i) => i % 2 === 0).slice(0, 5);
  const right = tiles.filter((_, i) => i % 2 === 1).slice(0, 4);

  return (
    <>
      {/* Below 1440px the sponsors scroll in a strip above the bar and along the bottom */}
      <SponsorStrip tiles={tiles} />
      <Masthead />
      <SponsorStrip tiles={[...tiles].reverse()} bottom />

      <div className="min-[1440px]:grid min-[1440px]:grid-cols-[minmax(172px,1fr)_minmax(0,1248px)_minmax(172px,1fr)] min-[1440px]:gap-6">
        <SideRail tiles={left} label="Sponsors" />

        <div className="w-full min-w-0 px-4 min-[1440px]:px-0">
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
              <Hero feed={feed} />
              <p className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-slate-500">
                <span className="hidden sm:inline">Explore IndieShip:</span>
                <Link
                  href="/hall-of-fame"
                  className="inline-flex items-center gap-1 font-medium text-brand-600 hover:text-brand-700"
                >
                  <Trophy className="size-4" /> Hall of Fame
                </Link>
                <Link
                  href="/tools"
                  className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-slate-900"
                >
                  <Wrench className="size-4" /> Free tools
                </Link>
                <Link
                  href="/badges"
                  className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-slate-900"
                >
                  <BadgeCheck className="size-4" /> Launch badges
                </Link>
              </p>
              <div className="mt-4">
                <HomeFeed feed={feed} />
              </div>
            </main>

            <aside className="mt-8 flex flex-col gap-4 lg:col-start-2 lg:row-start-1 lg:mt-0 xl:col-start-3">
              <div className="hidden lg:block">
                <Pulse feed={feed} />
              </div>
              <DirectoriesCard />
              <ToolsCard />
              <FameCard entries={fame.day.slice(0, 3)} />
            </aside>
          </div>
        </div>

        <SideRail tiles={right} label="Featured launches" advertise />
      </div>
    </>
  );
}

// Width of the middle column, shared by the bar, the page and the footer strip
const center =
  "mx-auto w-full px-4 min-[1440px]:max-w-[min(1248px,calc(100vw-424px))] min-[1440px]:px-0";

// The sponsor column on each side of wide screens, centered in the window
function SideRail({
  tiles,
  label,
  advertise = false,
}: {
  tiles: Tile[];
  label: string;
  advertise?: boolean;
}) {
  return (
    <aside
      aria-label={label}
      className="sticky top-16 hidden h-[calc(100vh-4rem)] overflow-hidden min-[1440px]:flex"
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

function Hero({ feed }: { feed: Feed }) {
  const s = feed.stats;
  return (
    <section className="rounded-2xl border border-slate-200 bg-gradient-to-b from-brand-50/80 to-white px-4 py-7 text-center sm:px-10 sm:py-8">
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
        <AiLogos />
        <span className="text-sm text-slate-600">
          Get found by{" "}
          <strong className="font-semibold text-slate-900">
            ChatGPT, Claude, Gemini
          </strong>{" "}
          and more
        </span>
      </div>
      <h1 className="mx-auto mt-5 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl">
        Launch today. Get found{" "}
        <span className="bg-gradient-to-r from-brand-500 to-fuchsia-500 bg-clip-text text-transparent">
          every day
        </span>
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-slate-600">
        Paste your link once. The community upvotes it, you compete for Product
        of the Day, and your page keeps working on Google and AI assistants.
      </p>
      <form
        action="/products"
        role="search"
        className="mx-auto mt-6 flex max-w-lg items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 pl-3 shadow-[0_2px_8px_-4px_rgb(15_23_42/0.15)] focus-within:border-brand-400"
      >
        <Search className="size-4 shrink-0 text-brand-500" />
        <label htmlFor="home-search" className="sr-only">
          Search products
        </label>
        <input
          id="home-search"
          name="q"
          placeholder="Try: invoices, screenshots, habit tracker…"
          className="h-9 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
        <Link
          href="/products"
          aria-label="Browse with filters"
          className="hidden size-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 sm:flex"
        >
          <SlidersHorizontal className="size-4" />
        </Link>
        <button
          type="submit"
          className="h-9 shrink-0 rounded-lg border border-slate-200 px-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          Search
        </button>
      </form>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/submit"
          className="inline-flex h-11 items-center rounded-xl bg-slate-900 px-5 text-[15px] font-semibold text-white hover:bg-slate-700"
        >
          Launch your product
        </Link>
        <Link
          href="/about"
          className="inline-flex h-11 items-center gap-1 px-2 text-[15px] text-slate-600 hover:text-slate-900"
        >
          How it works <ArrowRight className="size-4" />
        </Link>
      </div>
      {s.launches > 0 && (
        <p className="mt-6 border-t border-slate-100 pt-5 text-sm text-slate-500">
          <strong className="text-slate-900">{fmt(s.launches)}</strong> launches
          · <strong className="text-slate-900">{fmt(s.makers)}</strong> makers ·{" "}
          <strong className="text-slate-900">{fmt(s.votes)}</strong> upvotes ·
          Product of the Day, every day
        </p>
      )}
    </section>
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

function ToolsCard() {
  return (
    <section className={card}>
      <h2 className={cardTitle}>
        <Wrench className="size-4 text-brand-500" />
        Free launch tools
      </h2>
      <ul className="mt-2 space-y-2.5">
        {tools.slice(0, 3).map((t) => (
          <li key={t.slug}>
            <Link href={toolHref(t)} className="group block">
              <span className="block text-sm font-semibold text-slate-900 group-hover:text-brand-700">
                {t.name}
              </span>
              <span className="line-clamp-1 text-xs text-slate-500">
                {t.summary}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/tools" className={outlineBtn}>
        View all <ArrowRight className="size-4" />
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
