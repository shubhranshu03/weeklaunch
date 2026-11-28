import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Footer } from "@/components/Footer";
import {
  BrowseShell,
  BrowseShellFallback,
} from "@/components/home/BrowseShell";
import { JsonLd } from "@/components/JsonLd";
import { ProductLogo } from "@/components/ProductRow";
import { alternativesHref } from "@/lib/alternatives";
import { categoryHref } from "@/lib/categories";
import { compareHref, comparePairs, parseCompare } from "@/lib/compare";
import type { Product } from "@/lib/data";
import { dayLabel } from "@/lib/days";
import { dealLabel } from "@/lib/deals";
import { awardTitle, getHomeFeed, type Award } from "@/lib/feed";
import { platformLabel, priceLabel } from "@/lib/platforms";
import { getAllProducts } from "@/lib/products";
import { compareIndexable, notIndexed } from "@/lib/quality";
import { SITE_URL } from "@/lib/site";


export async function generateMetadata({
  params,
}: PageProps<"/compare/[pair]">): Promise<Metadata> {
  const all = await getAllProducts();
  const found = parseCompare((await params).pair, all);
  if (!found) return {};
  const [a, b] = found;
  return {
    title: `${a.name} vs ${b.name}: which should you use?`,
    description: `${a.name} vs ${b.name} side by side: what each does, platform, pricing, community upvotes and ratings on IndieShip.`,
    alternates: { canonical: compareHref(a.slug, b.slug) },
    // Thin comparisons stay visible but out of search until both sides have
    // a real description and a few alternatives
    ...(!compareIndexable(a, b, all) && notIndexed),
  };
}

export default function ComparePage({ params }: PageProps<"/compare/[pair]">) {
  return (
    <div className="flex flex-1 flex-col">
      <Suspense fallback={<BrowseShellFallback />}>
        <Page params={params} />
      </Suspense>
      <Footer cta={false} />
    </div>
  );
}

const bestOf = (awards: Award[] | undefined) =>
  [...(awards ?? [])].sort((x, y) => x.rank - y.rank)[0];

// One fact per row: what both products have, side by side
function rows(a: Product, b: Product, awards: Record<string, Award[]>) {
  const cell = (p: Product, key: string): React.ReactNode => {
    switch (key) {
      case "What it is":
        return p.tagline;
      case "Category":
        return p.tags.join(", ") || "—";
      case "Platform":
        return platformLabel(p.app.platform);
      case "Pricing":
        return p.app.priceModel ? priceLabel(p.app.priceModel) : "—";
      case "Upvotes":
        return p.upvotes.toLocaleString("en-US");
      case "Rating":
        return p.rating
          ? `${p.rating.score.toFixed(1)} ★ (${p.rating.count})`
          : "No reviews yet";
      case "Followers":
        return (p.followers ?? 0).toLocaleString("en-US");
      case "Deal":
        return p.deal ? dealLabel(p.deal) : "—";
      case "Award":
        return bestOf(awards[p.slug])
          ? awardTitle(bestOf(awards[p.slug])!)
          : "—";
      case "Launched":
        return dayLabel(p.day, { weekday: false });
      default:
        return null;
    }
  };
  return [
    "What it is",
    "Category",
    "Platform",
    "Pricing",
    "Upvotes",
    "Rating",
    "Followers",
    "Deal",
    "Award",
    "Launched",
  ]
    .filter(
      (k) =>
        k !== "Pricing" || a.app.priceModel != null || b.app.priceModel != null,
    )
    .map((k) => ({ label: k, a: cell(a, k), b: cell(b, k) }));
}

// Plain facts only: who has more votes, a better rating, more followers
function verdict(a: Product, b: Product) {
  const out: string[] = [];
  if (a.upvotes !== b.upvotes) {
    const [hi, lo] = a.upvotes > b.upvotes ? [a, b] : [b, a];
    out.push(
      `${hi.name} has more community upvotes (${hi.upvotes} vs ${lo.upvotes}).`,
    );
  }
  if (a.rating && b.rating && a.rating.score !== b.rating.score) {
    const [hi, lo] = a.rating.score > b.rating.score ? [a, b] : [b, a];
    out.push(
      `${hi.name} is rated higher (${hi.rating!.score.toFixed(1)} vs ${lo.rating!.score.toFixed(1)}).`,
    );
  } else if (a.rating && !b.rating)
    out.push(`${a.name} has reviews; ${b.name} doesn't yet.`);
  else if (b.rating && !a.rating)
    out.push(`${b.name} has reviews; ${a.name} doesn't yet.`);
  if (a.app.platform !== b.app.platform)
    out.push(
      `${a.name} is a ${platformLabel(a.app.platform).toLowerCase()}; ${b.name} is a ${platformLabel(b.app.platform).toLowerCase()}.`,
    );
  if (a.deal || b.deal)
    out.push(
      `${[a, b]
        .filter((p) => p.deal)
        .map((p) => p.name)
        .join(
          " and ",
        )} ${a.deal && b.deal ? "both have" : "has"} a deal for IndieShip visitors.`,
    );
  return out;
}

// Reads the address inside Suspense, so the frame can show instantly
async function Page({ params }: Pick<PageProps<"/compare/[pair]">, "params">) {
  const [{ pair }, all, feed] = await Promise.all([
    params,
    getAllProducts(),
    getHomeFeed(),
  ]);
  const found = parseCompare(pair, all);
  if (!found) notFound();
  const [a, b] = found;
  const table = rows(a, b, feed.awards);
  const facts = verdict(a, b);
  const shared = a.tags.find((t) => b.tags.includes(t));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `${a.name} vs ${b.name}`,
          url: `${SITE_URL}${compareHref(a.slug, b.slug)}`,
          about: [a, b].map((p) => ({
            "@type": "SoftwareApplication",
            name: p.name,
            url: `${SITE_URL}/products/${p.slug}`,
          })),
        }}
      />
      <BrowseShell>
        <section className="rounded-2xl border border-slate-200 bg-gradient-to-b from-brand-50/80 to-white px-5 py-7 sm:px-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/compare" className="hover:text-slate-900">
              Compare
            </Link>{" "}
            /{" "}
            <span className="text-slate-700">
              {a.name} vs {b.name}
            </span>
          </nav>
          <div className="mt-5 flex items-center justify-center gap-4">
            {[a, b].map((p, i) => (
              <span key={p.slug} className="flex items-center gap-4">
                {i === 1 && (
                  <span className="text-sm font-bold uppercase tracking-wider text-slate-400">
                    vs
                  </span>
                )}
                <span className="[&>*]:!size-14 [&>*]:!rounded-2xl">
                  <ProductLogo logo={p.logo} name={p.name} size="sm" />
                </span>
              </span>
            ))}
          </div>
          <h1 className="mt-4 text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {a.name} vs {b.name}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-center text-[16px] leading-relaxed text-slate-600">
            Two {shared ? `${shared} ` : ""}products launched on IndieShip, side
            by side: what each one does, where it runs, and what the community
            thinks.
          </p>
        </section>

        {facts.length > 0 && (
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">Quick verdict</h2>
            <ul className="mt-3 space-y-2">
              {facts.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-slate-700">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                  {f}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <table className="w-full table-fixed text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="w-[28%] px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <span className="sr-only">Detail</span>
                </th>
                {[a, b].map((p) => (
                  <th key={p.slug} className="px-4 py-3 text-left">
                    <Link
                      href={`/products/${p.slug}`}
                      className="font-semibold text-slate-900 hover:text-brand-700"
                    >
                      {p.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {table.map((r) => (
                <tr key={r.label}>
                  <th
                    scope="row"
                    className="px-4 py-3 text-left font-medium text-slate-500"
                  >
                    {r.label}
                  </th>
                  <td className="px-4 py-3 text-slate-800">
                    {r.a === "—" ? (
                      <Minus className="size-4 text-slate-300" />
                    ) : (
                      r.a
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-800">
                    {r.b === "—" ? (
                      <Minus className="size-4 text-slate-300" />
                    ) : (
                      r.b
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[a, b].map((p) => (
            <div
              key={p.slug}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5"
            >
              <h2 className="font-semibold text-slate-900">About {p.name}</h2>
              <p className="mt-2 line-clamp-6 text-sm leading-relaxed text-slate-600">
                {p.description || p.tagline}
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                <Link
                  href={`/products/${p.slug}`}
                  className="inline-flex h-9 items-center gap-1 rounded-lg bg-slate-900 px-3 text-sm font-semibold text-white hover:bg-slate-700"
                >
                  See {p.name} <ArrowRight className="size-4" />
                </Link>
                <Link
                  href={alternativesHref(p.slug)}
                  className="inline-flex h-9 items-center rounded-lg border border-slate-200 px-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Alternatives
                </Link>
              </div>
            </div>
          ))}
        </section>

        {shared && (
          <p className="mt-6 text-center text-sm text-slate-500">
            More in{" "}
            <Link
              href={categoryHref(shared)}
              className="font-medium text-brand-700 hover:underline"
            >
              {shared}
            </Link>
          </p>
        )}
      </BrowseShell>
    </>
  );
}
