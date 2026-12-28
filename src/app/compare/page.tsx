import type { Metadata } from "next";
import Link from "next/link";
import { Scale } from "lucide-react";
import { Footer } from "@/components/Footer";
import { BrowseShell } from "@/components/home/BrowseShell";
import { ProductLogo } from "@/components/ProductRow";
import { compareHref, comparePairs } from "@/lib/compare";
import { getAllProducts } from "@/lib/products";
import { compareIndexable } from "@/lib/quality";

export const metadata: Metadata = {
  title: "Compare products side by side",
  description:
    "Compare similar products launched by indie makers: what they do, where they run, pricing, upvotes and ratings.",
  alternates: { canonical: "/compare" },
};

export default function CompareIndex() {
  return (
    <div className="flex flex-1 flex-col">
      <>
        <BrowseShell>
          <List />
        </BrowseShell>
      </>
      <Footer cta={false} />
    </div>
  );
}

async function List() {
  const all = await getAllProducts();
  // Only comparisons with enough to say: links to the thin ones (kept out of
  // search) made Google spend its visits on pages it isn't allowed to show
  const pairs = comparePairs(all)
    .filter(([a, b]) => compareIndexable(a, b, all))
    .sort(
      ([a1, b1], [a2, b2]) =>
        b2.upvotes + a2.upvotes - (a1.upvotes + b1.upvotes),
    );
  return (
    <>
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-b from-brand-50/80 to-white px-5 py-9 text-center sm:px-10">
        <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600">
          <Scale className="size-6" />
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Compare
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-slate-600">
          Similar products from indie makers, side by side.
        </p>
      </section>
      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {pairs.map(([a, b]) => (
          <li key={`${a.slug}-${b.slug}`}>
            <Link
              href={compareHref(a.slug, b.slug)}
              className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition-shadow hover:shadow-lg"
            >
              <span className="flex -space-x-2">
                <ProductLogo logo={a.logo} name={a.name} size="sm" />
                <ProductLogo logo={b.logo} name={b.name} size="sm" />
              </span>
              <span className="min-w-0 truncate text-sm font-semibold text-slate-900 group-hover:text-brand-700">
                {a.name} vs {b.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
