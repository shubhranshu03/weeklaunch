import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Newspaper } from "lucide-react";
import { Footer } from "@/components/Footer";
import {
  BrowseShell,
  BrowseShellFallback,
} from "@/components/home/BrowseShell";
import { postDate, posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog: launch guides for indie makers",
  description:
    "Guides for indie makers on launching a product, getting the first users and listing it in the right places.",
  alternates: { canonical: "/blog" },
};

// Cover colors, used in turn
const covers = [
  "from-brand-400 to-fuchsia-500",
  "from-sky-400 to-indigo-500",
  "from-emerald-400 to-teal-500",
  "from-amber-400 to-orange-500",
];

export default function BlogPage() {
  return (
    <div className="flex flex-1 flex-col">
      <Suspense fallback={<BrowseShellFallback />}>
        <BrowseShell>
          <section className="rounded-2xl border border-slate-200 bg-gradient-to-b from-brand-50/80 to-white px-5 py-9 text-center sm:px-10">
            <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600">
              <Newspaper className="size-6" />
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Blog
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-slate-600">
              Launch guides and stories from indie makers.
            </p>
          </section>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {posts.map((p, i) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg"
                >
                  {/* Cover: a soft color band with the post's type */}
                  <span
                    className={`flex h-32 items-end justify-between bg-gradient-to-br p-4 ${covers[i % covers.length]}`}
                  >
                    <span className="rounded-full bg-white/80 px-2.5 py-1 text-xs font-semibold text-slate-800 backdrop-blur">
                      {p.sponsored ? "Sponsored" : "Guide"}
                    </span>
                    <Newspaper className="size-8 text-white/80" />
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="text-xs text-slate-500">
                      {postDate(p.date)} · {p.readMinutes} min read
                    </span>
                    <span className="mt-1.5 text-lg font-semibold leading-snug text-slate-900 group-hover:text-brand-700">
                      {p.title}
                    </span>
                    <span className="mt-2 line-clamp-3 text-sm text-slate-600">
                      {p.description}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-700">
                      Read the post <ArrowRight className="size-4" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </BrowseShell>
      </Suspense>
      <Footer cta={false} />
    </div>
  );
}
