import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { ReadingShell } from "@/components/ReadingShell";
import { JsonLd } from "@/components/JsonLd";
import {
  coverUrl,
  creditLinks,
  getPost,
  postDate,
  posts,
} from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import { Block, faqJsonLd, headingId } from "@/components/BlogBlocks";
import { DoneForYouCard } from "@/components/DoneForYouCard";

// Brand marks for the share buttons (official logo shapes)
const shareIcons = {
  X: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  LinkedIn: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
  Reddit: "M12 0C5.373 0 0 5.373 0 12c0 3.314 1.343 6.314 3.515 8.485l-2.286 2.286A.72.72 0 0 0 1.738 24H12c6.627 0 12-5.373 12-12S18.627 0 12 0Zm4.388 3.199a1.999 1.999 0 1 1-1.947 2.46v.002a2.368 2.368 0 0 0-2.032 2.341v.007c1.776.067 3.4.567 4.686 1.363a2.802 2.802 0 1 1 2.908 4.753c-.088 3.256-3.637 5.876-7.997 5.876-4.361 0-7.905-2.617-7.998-5.87a2.8 2.8 0 0 1 1.189-5.34c.645 0 1.239.218 1.712.585 1.275-.79 2.881-1.291 4.64-1.365v-.01a3.229 3.229 0 0 1 2.88-3.207 2 2 0 0 1 1.959-1.595Zm-8.085 8.376c-.784 0-1.459.78-1.506 1.797-.047 1.016.64 1.429 1.426 1.429.786 0 1.371-.369 1.418-1.385.047-1.017-.553-1.841-1.338-1.841Zm7.406 0c-.786 0-1.385.824-1.338 1.841.047 1.017.634 1.385 1.418 1.385.785 0 1.473-.413 1.426-1.429-.046-1.017-.721-1.797-1.506-1.797Zm-3.703 4.013c-.974 0-1.907.048-2.77.135a.222.222 0 0 0-.183.305 3.199 3.199 0 0 0 2.953 1.964 3.2 3.2 0 0 0 2.953-1.964.222.222 0 0 0-.184-.305 27.75 27.75 0 0 0-2.769-.135Z",
} as const;


export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", publishedTime: post.date },
  };
}

export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <div className="flex flex-1 flex-col">
      <>
        <Post params={params} />
      </>
      <Footer cta={false} />
    </div>
  );
}

// Anchor for a heading, for the On this page links
// Reads the address inside Suspense, so the frame can show instantly
async function Post({ params }: Pick<PageProps<"/blog/[slug]">, "params">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const url = `${SITE_URL}/blog/${post.slug}`;
  const headings = post.body.flatMap((b) =>
    b.type === "h2" ? [{ id: headingId(b.text), text: b.text }] : [],
  );
  const share = [
    {
      label: "X",
      href: `https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`,
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    {
      label: "Reddit",
      href: `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(post.title)}`,
    },
  ];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              headline: post.title,
              description: post.description,
              datePublished: post.date,
              author: { "@type": "Organization", name: post.author },
              image: new URL(coverUrl(post.cover.src, 1200), SITE_URL).href,
              url,
            },
            ...faqJsonLd(post.body),
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
                { "@type": "ListItem", position: 3, name: post.title, item: url },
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
              <Link href="/blog" className="hover:text-slate-900">
                Blog
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="line-clamp-1 text-slate-800">{post.title}</li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-14">
          {/* On this page, share and the directory service */}
          <aside className="order-2 lg:order-1">
            <div className="space-y-6 lg:sticky lg:top-24 lg:flex lg:max-h-[calc(100vh-7rem)] lg:flex-col lg:gap-6 lg:space-y-0">
              {headings.length > 1 && (
                <nav aria-label="On this page" className="hidden min-h-0 overflow-y-auto overscroll-contain no-scrollbar lg:block">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    On this page
                  </p>
                  <ol className="mt-3 space-y-1.5 border-l border-slate-200">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          className="-ml-px block border-l border-transparent pl-4 text-[13px] leading-snug text-slate-600 hover:border-brand-500 hover:text-slate-900"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Share
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {share.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener"
                        aria-label={`Share on ${s.label}`}
                        title={`Share on ${s.label}`}
                        className="inline-flex size-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                      >
                        <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>
                          <path d={shareIcons[s.label as keyof typeof shareIcons]} />
                        </svg>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <DoneForYouCard />
            </div>
          </aside>

          <article className="order-1 min-w-0 lg:order-2">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
              <span className="font-medium text-slate-700">{post.author}</span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-4" />
                {postDate(post.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-4" />
                {post.readMinutes} min read
              </span>
              {post.sponsored && (
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
                  Sponsored
                </span>
              )}
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-500 sm:text-xl">
              {post.description}
            </p>
            <figure className="mt-8">
              {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash resizes it; their guidelines ask to load from their servers */}
              <img
                src={coverUrl(post.cover.src, 1400)}
                alt={post.cover.alt}
                className="aspect-[16/9] w-full rounded-2xl object-cover"
              />
              {post.cover.author && post.cover.handle && (
              <figcaption className="mt-2 text-xs text-slate-500">
                Photo by{" "}
                <a
                  href={creditLinks(post.cover.handle!).author}
                  target="_blank"
                  rel="noopener"
                  className="underline hover:text-slate-800"
                >
                  {post.cover.author}
                </a>{" "}
                on{" "}
                <a
                  href={creditLinks(post.cover.handle!).unsplash}
                  target="_blank"
                  rel="noopener"
                  className="underline hover:text-slate-800"
                >
                  Unsplash
                </a>
              </figcaption>
              )}
            </figure>
            <div className="mt-4 max-w-3xl text-[17px]">
              {post.body.map((b, i) => (
                <Block key={i} b={b} />
              ))}
            </div>
            <div className="mt-12 flex max-w-3xl flex-col items-start gap-3 rounded-2xl bg-brand-500/5 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-slate-900">
                  Ready to launch your product?
                </p>
                <p className="text-sm text-slate-500">
                  Free in 3 days, or live today with Premium.
                </p>
              </div>
              <Link
                href="/submit"
                className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white hover:bg-slate-700"
              >
                Launch on IndieShip <ArrowRight className="size-4" />
              </Link>
            </div>
            <Link
              href="/blog"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="size-4" />
              All posts
            </Link>
          </article>
        </div>
      </ReadingShell>
    </>
  );
}
