import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/SiteShell";
import { categoryHref, toolIcons } from "@/components/ToolLayout";
import { SITE_URL } from "@/lib/site";
import { toolCategories, toolHref, toolsIn } from "@/lib/tools";


const find = (id: string) => toolCategories.find((c) => c.id === id) ?? null;

export async function generateMetadata({
  params,
}: PageProps<"/tools/category/[cat]">): Promise<Metadata> {
  const c = find((await params).cat);
  if (!c) return {};
  const list = toolsIn(c.id);
  return {
    title: `${c.seoTitle} (${list.length} tools)`,
    description: `${c.blurb} ${list.length} free tools, no sign-up: ${list
      .slice(0, 4)
      .map((t) => t.name)
      .join(", ")} and more.`,
    alternates: { canonical: categoryHref(c.id) },
  };
}

export default async function CategoryPage({
  params,
}: PageProps<"/tools/category/[cat]">) {
  // Unknown categories get a real 404 before anything streams
  if (!find((await params).cat)) notFound();
  return (
    <SiteShell>
      <Suspense
        fallback={
          <div className="h-96 animate-pulse rounded-3xl bg-slate-200/60" />
        }
      >
        <Category params={params} />
      </Suspense>
    </SiteShell>
  );
}

async function Category({ params }: { params: Promise<{ cat: string }> }) {
  const c = find((await params).cat);
  if (!c) notFound();
  const list = toolsIn(c.id);
  const url = `${SITE_URL}${categoryHref(c.id)}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: c.seoTitle,
              description: c.blurb,
              url,
              mainEntity: {
                "@type": "ItemList",
                itemListElement: list.map((t, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  url: `${SITE_URL}${toolHref(t)}`,
                  name: t.name,
                })),
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: SITE_URL,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Free tools",
                  item: `${SITE_URL}/tools`,
                },
                { "@type": "ListItem", position: 3, name: c.name, item: url },
              ],
            },
          ],
        }}
      />

      <nav aria-label="Breadcrumb" className="mb-4">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
          <li>
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>
          </li>
          <ChevronRight className="size-3.5 text-slate-300" aria-hidden />
          <li>
            <Link href="/tools" className="hover:text-slate-900">
              Free tools
            </Link>
          </li>
          <ChevronRight className="size-3.5 text-slate-300" aria-hidden />
          <li aria-current="page" className="font-medium text-slate-900">
            {c.name}
          </li>
        </ol>
      </nav>

      <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
          {list.length} free tools · No sign-up
        </span>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {c.seoTitle}
        </h1>
        <p className="mt-2 max-w-2xl text-slate-500">{c.blurb}</p>
      </header>

      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {list.map((t) => {
          const Icon = toolIcons[t.icon];
          return (
            <li key={t.slug}>
              <Link
                href={toolHref(t)}
                className="group flex h-full gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 hover:shadow-[0_8px_30px_-12px_rgb(15_23_42/0.18)]"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-slate-900 group-hover:text-brand-700">
                    {t.name}
                  </span>
                  <span className="mt-0.5 block text-sm text-slate-500">
                    {t.summary}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <section aria-labelledby="more-tools" className="mt-10">
        <h2 id="more-tools" className="text-lg font-semibold text-slate-900">
          More free tools
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {toolCategories
            .filter((o) => o.id !== c.id)
            .map((o) => (
              <li key={o.id}>
                <Link
                  href={categoryHref(o.id)}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-slate-300"
                >
                  {o.name} · {toolsIn(o.id).length}
                  <ArrowRight className="size-3.5" />
                </Link>
              </li>
            ))}
        </ul>
        <p className="mt-6 text-sm text-slate-500">
          Built something with these?{" "}
          <Link
            href="/submit"
            className="font-semibold text-brand-700 underline"
          >
            Launch it on IndieShip for free
          </Link>{" "}
          and get a product page, a backlink and a shot at Product of the Day.
        </p>
      </section>
    </>
  );
}
