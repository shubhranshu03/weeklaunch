import Link from "next/link";
import { ArrowRight, CalendarCheck, Scale, Shuffle } from "lucide-react";
import { Block, faqJsonLd, headingId } from "@/components/BlogBlocks";
import { DoneForYouCard } from "@/components/DoneForYouCard";
import { JsonLd } from "@/components/JsonLd";
import { ReadingShell } from "@/components/ReadingShell";
import {
  checkedLabel,
  launchPlatforms,
  platformAlternativesHref,
  platformLogo,
  platformVsHref,
  type LaunchPlatform,
} from "@/lib/launchPlatforms";
import { SITE_URL } from "@/lib/site";

// One template for both kinds of launch-platform page:
//   "alternatives": /alternatives/<slug>
//   "vs":           /vs/<slug>
export function PlatformPage({
  platform: p,
  kind,
}: {
  platform: LaunchPlatform;
  kind: "alternatives" | "vs";
}) {
  const page = kind === "alternatives" ? p.alternatives : p.vs;
  const href =
    kind === "alternatives" ? platformAlternativesHref(p.slug) : platformVsHref(p.slug);
  const url = `${SITE_URL}${href}`;
  const headings = page.body.flatMap((b) =>
    b.type === "h2" ? [{ id: headingId(b.text), text: b.text }] : [],
  );
  const others = launchPlatforms.filter((o) => o.slug !== p.slug).slice(0, 6);
  const crumb = kind === "alternatives" ? "Alternatives" : "Comparisons";
  const crumbHref = kind === "alternatives" ? "/alternatives" : "/vs";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: page.title,
              description: page.description,
              dateModified: p.checked,
              author: { "@type": "Organization", name: "IndieShip team" },
              publisher: { "@type": "Organization", name: "IndieShip", url: SITE_URL },
              url,
            },
            ...faqJsonLd(page.body),
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: crumb, item: `${SITE_URL}${crumbHref}` },
                { "@type": "ListItem", position: 3, name: page.title, item: url },
              ],
            },
          ],
        }}
      />
      <ReadingShell>
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-slate-900">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={crumbHref} className="hover:text-slate-900">
                {crumb}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="line-clamp-1 text-slate-800">{page.title}</li>
          </ol>
        </nav>

        <header className="mt-6 max-w-3xl">
          <div className="flex items-center gap-3">
            {kind === "vs" && (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/icon.svg"
                  alt="IndieShip"
                  width={44}
                  height={44}
                  className="size-11 rounded-xl"
                />
                <span className="text-sm font-bold text-slate-400">vs</span>
              </>
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={platformLogo(p.domain)}
              alt={`${p.name} logo`}
              width={44}
              height={44}
              className="size-11 rounded-xl border border-slate-200 bg-[#ffffff] p-1.5"
            />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
              <CalendarCheck className="size-3.5" /> Facts checked{" "}
              {checkedLabel(p.checked)}
            </span>
          </div>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">{page.intro}</p>
          {kind === "vs" && (
            <p className="mt-4 rounded-xl border-l-4 border-brand-500 bg-brand-500/5 p-4 leading-relaxed text-slate-700">
              <span className="font-semibold text-slate-900">Short answer: </span>
              {p.vs.verdict}
            </p>
          )}
        </header>

        {/* At a glance: the platform vs IndieShip */}
        <section className="mt-8 max-w-3xl">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            At a glance
          </h2>
          <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[520px] border-collapse bg-white text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border-b border-slate-200 px-3 py-2.5 font-semibold text-slate-900" />
                  <th className="border-b border-slate-200 px-3 py-2.5 font-semibold text-slate-900">
                    {p.name}
                  </th>
                  <th className="border-b border-slate-200 px-3 py-2.5 font-semibold text-brand-700">
                    IndieShip (ours)
                  </th>
                </tr>
              </thead>
              <tbody>
                {p.facts.map((f) => (
                  <tr key={f.label} className="even:bg-slate-50">
                    <th
                      scope="row"
                      className="border-b border-slate-100 px-3 py-2.5 align-top font-medium text-slate-900"
                    >
                      {f.label}
                    </th>
                    <td className="border-b border-slate-100 px-3 py-2.5 align-top text-slate-700">
                      {f.platform}
                    </td>
                    <td className="border-b border-slate-100 px-3 py-2.5 align-top text-slate-700">
                      {f.indieship}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-10 grid gap-10 lg:grid-cols-[230px_minmax(0,1fr)]">
          <aside className="order-2 lg:order-1">
            <div className="space-y-5 lg:sticky lg:top-24 lg:flex lg:max-h-[calc(100vh-7rem)] lg:flex-col lg:gap-5 lg:space-y-0">
              {headings.length > 2 && (
                <nav aria-label="On this page" className="hidden min-h-0 overflow-y-auto overscroll-contain no-scrollbar lg:block">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    On this page
                  </p>
                  <ul className="mt-3 space-y-1.5 border-l border-slate-200">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          className="-ml-px block border-l border-transparent pl-3 text-[13px] leading-snug text-slate-600 hover:border-slate-900 hover:text-slate-900"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              <Link
                href={kind === "alternatives" ? platformVsHref(p.slug) : platformAlternativesHref(p.slug)}
                className="group flex shrink-0 items-start gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-slate-900"
              >
                {kind === "alternatives" ? (
                  <Scale className="mt-0.5 size-5 shrink-0 text-brand-600" />
                ) : (
                  <Shuffle className="mt-0.5 size-5 shrink-0 text-brand-600" />
                )}
                <span>
                  <span className="block font-semibold text-slate-900">
                    {kind === "alternatives"
                      ? `IndieShip vs ${p.name}`
                      : `${p.name} alternatives`}
                  </span>
                  <span className="mt-0.5 block text-sm text-slate-500">
                    {kind === "alternatives"
                      ? "Side by side: price, wait, links."
                      : "Every option, with real prices."}
                  </span>
                </span>
              </Link>
              <DoneForYouCard />
            </div>
          </aside>

          <article className="order-1 min-w-0 lg:order-2">
            <div className="max-w-3xl text-[17px]">
              {page.body.map((b, i) => (
                <Block key={i} b={b} />
              ))}
            </div>

            <div className="mt-12 flex max-w-3xl flex-col items-start gap-3 rounded-2xl bg-brand-500/5 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-slate-900">Launch on IndieShip</p>
                <p className="text-sm text-slate-500">
                  Free in 7 days, or live today with Premium.
                </p>
              </div>
              <Link
                href="/submit"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
              >
                Launch your product <ArrowRight className="size-4" />
              </Link>
            </div>

            {others.length > 0 && (
              <section className="mt-10 max-w-3xl">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Other launch platforms
                </h2>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link
                        href={kind === "alternatives" ? platformAlternativesHref(o.slug) : platformVsHref(o.slug)}
                        className="flex items-center gap-2.5 rounded-xl border border-slate-200 p-3 text-sm font-medium text-slate-800 hover:border-slate-900"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={platformLogo(o.domain)}
                          alt=""
                          width={24}
                          height={24}
                          loading="lazy"
                          className="size-6 rounded-md bg-[#ffffff] p-0.5"
                        />
                        {kind === "alternatives"
                          ? `${o.name} alternatives`
                          : `IndieShip vs ${o.name}`}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>
        </div>
      </ReadingShell>
    </>
  );
}
