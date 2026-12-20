import type { Metadata } from "next";
import Link from "next/link";
import { Scale } from "lucide-react";
import { Footer } from "@/components/Footer";
import { ReadingShell } from "@/components/ReadingShell";
import {
  launchPlatforms,
  platformAlternativesHref,
  platformLogo,
  platformVsHref,
} from "@/lib/launchPlatforms";

export const metadata: Metadata = {
  title: "IndieShip vs other launch platforms",
  description:
    "IndieShip compared with Product Hunt and other launch platforms: price, wait time, backlinks and who each one suits, with facts checked on each site.",
  alternates: { canonical: "/vs" },
};

export default function VsIndex() {
  return (
    <div className="flex flex-1 flex-col">
      <ReadingShell>
        <section className="rounded-2xl border border-slate-200 bg-gradient-to-b from-brand-50/80 to-white px-5 py-9 text-center sm:px-10">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600">
            <Scale className="size-6" />
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            IndieShip vs other launch platforms
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-slate-600">
            Honest side-by-side comparisons, with prices and rules checked on
            each platform&apos;s own pages. IndieShip is ours, and we say so.
          </p>
        </section>
        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {launchPlatforms.map((p) => (
            <li
              key={p.slug}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={platformLogo(p.domain)}
                  alt=""
                  width={36}
                  height={36}
                  className="size-9 rounded-lg bg-[#ffffff] p-1"
                />
                <Link
                  href={platformVsHref(p.slug)}
                  className="font-semibold text-slate-900 hover:text-brand-700"
                >
                  IndieShip vs {p.name}
                </Link>
              </div>
              <p className="mt-2 text-sm text-slate-500">{p.oneLiner}</p>
              <Link
                href={platformAlternativesHref(p.slug)}
                className="mt-2 inline-block text-sm font-medium text-brand-600 hover:underline"
              >
                {p.name} alternatives →
              </Link>
            </li>
          ))}
        </ul>
      </ReadingShell>
      <Footer cta={false} />
    </div>
  );
}
