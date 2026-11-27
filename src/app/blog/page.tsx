import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Newspaper } from "lucide-react";
import { Footer } from "@/components/Footer";
import {
  BrowseShell,
  BrowseShellFallback,
} from "@/components/home/BrowseShell";
import { coverUrl, postDate, posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog: launch guides for indie makers",
  description:
    "Guides for indie makers on launching a product, getting the first users and listing it in the right places.",
  alternates: { canonical: "/blog" },
};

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
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg"
                >
                  {/* Cover photo, with the post's type on top */}
                  <span className="relative block aspect-[16/9] overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash resizes it; their guidelines ask to load from their servers */}
                    <img
                      src={coverUrl(p.cover.src, 720)}
                      alt={p.cover.alt}
                      loading="lazy"
                      className="size-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-800 backdrop-blur">
                      {p.sponsored ? "Sponsored" : "Guide"}
                    </span>
                    <span className="absolute bottom-2 right-2 rounded bg-black/45 px-1.5 py-0.5 text-[10px] text-white/90">
                      Photo: {p.cover.author} / Unsplash
                    </span>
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
