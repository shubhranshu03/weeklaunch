import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import type { BlogBlock } from "@/lib/blog";

// Rich content blocks shared by blog posts and the launch-platform pages
// (alternatives and "IndieShip vs" pages)

export const headingId = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Inline formatting inside text: [label](href), **bold** and `code`
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          return href.startsWith("/") ? (
            <Link
              key={i}
              href={href}
              className="font-medium text-brand-600 underline decoration-brand-600/30 underline-offset-2 hover:decoration-brand-600"
            >
              {label}
            </Link>
          ) : (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand-600 underline decoration-brand-600/30 underline-offset-2 hover:decoration-brand-600"
            >
              {label}
            </a>
          );
        }
        if (/^\*\*[^*]+\*\*$/.test(part))
          return (
            <strong key={i} className="font-semibold text-slate-900">
              {part.slice(2, -2)}
            </strong>
          );
        if (/^`[^`]+`$/.test(part))
          return (
            <code
              key={i}
              className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] text-slate-800"
            >
              {part.slice(1, -1)}
            </code>
          );
        return part;
      })}
    </>
  );
}

// Table cells that start with a link type get a coloured label
function Cell({ text }: { text: string }) {
  const m = text.match(/^(Dofollow|Plain|Mixed|Mostly nofollow|Nofollow|nofollow ugc|nofollow|ugc)\b([\s\S]*)$/);
  if (!m) return <Inline text={text} />;
  const [, kind, raw] = m;
  // "Mixed: dofollow with our badge" -> label "Mixed", note "dofollow with our badge"
  const rest = raw.replace(/^\s*[:,;\u2013\u2014-]\s*/, "");
  const k = kind.toLowerCase();
  const tone =
    k === "dofollow" || k === "plain"
      ? "bg-emerald-100 text-emerald-800"
      : k === "mixed" || k === "mostly nofollow"
        ? "bg-amber-100 text-amber-800"
        : "bg-rose-100 text-rose-800";
  return (
    <>
      <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${tone}`}>
        {kind}
      </span>
      {rest.trim() && (
        <span className="mt-1 block text-xs text-slate-500">
          <Inline text={rest.trim()} />
        </span>
      )}
    </>
  );
}

export function Block({ b }: { b: BlogBlock }) {
  switch (b.type) {
    case "h2":
      return (
        <h2
          id={headingId(b.text)}
          className="mt-12 scroll-mt-24 text-2xl font-semibold tracking-tight text-slate-900 sm:text-[1.7rem]"
        >
          {b.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="mt-8 text-xl font-semibold tracking-tight text-slate-900">
          {b.text}
        </h3>
      );
    case "p":
      return (
        <p className="mt-4 leading-relaxed text-slate-700">
          <Inline text={b.text} />
        </p>
      );
    case "list":
      return b.ordered ? (
        <ol className="mt-4 space-y-2">
          {b.items.map((t, i) => (
            <li key={i} className="flex gap-3 leading-relaxed text-slate-700">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-700">
                {i + 1}
              </span>
              <span>
                <Inline text={t} />
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="mt-4 space-y-2">
          {b.items.map((t, i) => (
            <li key={i} className="flex gap-2.5 leading-relaxed text-slate-700">
              <Check className="mt-1 size-4 shrink-0 text-emerald-600" />
              <span>
                <Inline text={t} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="mt-4 space-y-4">
          {b.items.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                {i + 1}
              </span>
              <span>
                <span className="block font-semibold text-slate-900">
                  {s.title}
                </span>
                <span className="mt-0.5 block leading-relaxed text-slate-700">
                  <Inline text={s.text} />
                </span>
              </span>
            </li>
          ))}
        </ol>
      );
    case "image":
      return (
        <figure className="mt-6">
          <a href={b.src} target="_blank" rel="noopener" className="block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={b.src}
              alt={b.alt}
              width={b.width}
              height={b.height}
              loading="lazy"
              decoding="async"
              className="w-full rounded-xl border border-slate-200 shadow-sm"
            />
          </a>
          {b.caption && (
            <figcaption className="mt-2 text-center text-sm text-slate-500">
              <Inline text={b.caption} />
            </figcaption>
          )}
        </figure>
      );
    case "table":
      return (
        <div className="mt-6">
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[640px] border-collapse bg-white text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  {b.head.map((h) => (
                    <th
                      key={h}
                      scope="col"
                      className="border-b border-slate-200 px-3 py-2.5 font-semibold text-slate-900"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, i) => (
                  <tr key={i} className="even:bg-slate-50">
                    {r.map((c, j) => (
                      <td
                        key={j}
                        className={`border-b border-slate-100 px-3 py-2.5 align-top text-slate-700 ${j === 0 ? "font-medium text-slate-900" : ""}`}
                      >
                        <Cell text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.note && (
            <p className="mt-2 text-sm text-slate-500">
              <Inline text={b.note} />
            </p>
          )}
        </div>
      );
    case "proscons":
      return (
        <div className="mt-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 night:border-emerald-500/30 night:bg-emerald-500/10">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-emerald-800 night:text-emerald-300">
                <ThumbsUp className="size-4" /> Pros
              </p>
              <ul className="mt-2 space-y-1.5">
                {b.pros.map((t, i) => (
                  <li key={i} className="flex gap-2 text-[15px] leading-snug text-slate-700">
                    <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                    <span>
                      <Inline text={t} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4 night:border-rose-500/30 night:bg-rose-500/10">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-rose-800 night:text-rose-300">
                <ThumbsDown className="size-4" /> Cons
              </p>
              <ul className="mt-2 space-y-1.5">
                {b.cons.map((t, i) => (
                  <li key={i} className="flex gap-2 text-[15px] leading-snug text-slate-700">
                    <X className="mt-0.5 size-4 shrink-0 text-rose-500" />
                    <span>
                      <Inline text={t} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {b.bestFor && (
            <p className="mt-3 rounded-lg bg-[#0f172a] px-4 py-2.5 text-sm text-[#e2e8f0] night:ring-1 night:ring-slate-200">
              <span className="font-semibold text-amber-300">Best for: </span>
              <Inline text={b.bestFor} />
            </p>
          )}
        </div>
      );
    case "callout":
      return (
        <div
          className={`mt-6 rounded-xl border-l-4 p-4 ${b.tone === "warn" ? "border-amber-400 bg-amber-50 night:bg-amber-400/10" : "border-brand-500 bg-brand-500/5"}`}
        >
          {b.title && <p className="font-semibold text-slate-900">{b.title}</p>}
          <p className="mt-1 leading-relaxed text-slate-700">
            <Inline text={b.text} />
          </p>
        </div>
      );
    case "code":
      return (
        <pre className="mt-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-[#e2e8f0] night:ring-1 night:ring-slate-200">
          <code>{b.text}</code>
        </pre>
      );
    case "faq":
      return (
        <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200">
          {b.items.map((f) => (
            <details key={f.q} className="group p-4 open:bg-slate-50/60">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-slate-900">
                {f.q}
                <ChevronDown className="size-4 shrink-0 text-slate-400 transition group-open:rotate-180" />
              </summary>
              <p className="mt-2 leading-relaxed text-slate-700">
                <Inline text={f.a} />
              </p>
            </details>
          ))}
        </div>
      );
    case "related":
      return (
        <div className="mt-8 rounded-2xl border border-slate-200 p-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            {b.title}
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {b.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group rounded-xl border border-slate-200 p-3 transition hover:border-slate-900"
              >
                <span className="flex items-center gap-1 font-semibold text-slate-900">
                  {l.label}
                  <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
                </span>
                <span className="mt-0.5 block text-sm text-slate-500">{l.text}</span>
              </Link>
            ))}
          </div>
        </div>
      );
  }
}


// FAQPage structured data for any faq blocks in a page body
export function faqJsonLd(body: BlogBlock[]) {
  return body.flatMap((b) =>
    b.type === "faq"
      ? [
          {
            "@type": "FAQPage",
            mainEntity: b.items.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*|`/g, ""),
              },
            })),
          },
        ]
      : [],
  );
}
