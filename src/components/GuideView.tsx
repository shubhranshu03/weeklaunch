import { ChevronDown } from "lucide-react";
import type { Guide } from "@/lib/guides";
import { JsonLd } from "./JsonLd";
import { plain, Rich } from "./toolkit/Rich";

// The buying guide and FAQ under a category or platform's launches. Rendered
// on the server, so search engines and AI assistants read it with the page.
export function GuideView({ guide, name }: { guide: Guide; name: string }) {
  return (
    <div className="mt-8 space-y-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
          })),
        }}
      />
      <article
        aria-label={`${name} guide`}
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 [&_h2]:mb-2 [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-slate-900 first:[&_h2]:mt-0 [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-2 [&_p]:text-[15px] [&_p]:leading-relaxed [&_p]:text-slate-600 [&_ul]:mt-2 [&_ul]:space-y-1 [&_ul]:text-[15px] [&_ul]:text-slate-600"
      >
        {guide.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p?.map((p) => (
              <p key={p}>
                <Rich text={p} />
              </p>
            ))}
            {s.list && (
              <ul>
                {s.list.map((li) => (
                  <li key={li}>
                    <Rich text={li} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>

      <section aria-labelledby="guide-faq">
        <h2
          id="guide-faq"
          className="mb-3 text-xl font-semibold text-slate-900"
        >
          {name}: frequently asked questions
        </h2>
        <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {guide.faqs.map((f) => (
            <details key={f.q} className="group px-5 py-4 sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-slate-900 [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="size-4 shrink-0 text-slate-400 transition group-open:rotate-180" />
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                <Rich text={f.a} />
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
