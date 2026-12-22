import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  MousePointerClick,
  ShieldCheck,
  X,
  ChevronDown,
  ClipboardList,
  FileCheck2,
  Send,
  TrendingUp,
} from "lucide-react";
import { DirectoryOrderForm } from "@/components/DirectoryOrderForm";
import { JsonLd } from "@/components/JsonLd";
import { GoogleIcon } from "@/components/GoogleIcon";
import { SiteShell } from "@/components/SiteShell";
import { getCurrentUser } from "@/lib/auth";
import {
  directoryFaqs,
  directoryPackages,
  directoryTiers,
} from "@/lib/directories";
import { getMakerLaunches } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Directory submission service — 30, 50 or 100+ sites from $49",
  description:
    "We submit your SaaS or AI product to 30, 50 or 100+ launch and software directories for you, strongest sites first, to grow your backlinks and domain rating. From $49.",
  alternates: { canonical: "/directory-submission" },
};

const steps = [
  {
    icon: ClipboardList,
    title: "Tell us about your product",
    text: "Name, website, tagline and a short description. It takes about 2 minutes.",
  },
  {
    icon: Send,
    title: "We submit it by hand",
    text: "We write each listing and submit it to every directory in your package, strongest sites first.",
  },
  {
    icon: FileCheck2,
    title: "Get your report",
    text: "Every directory, its status and the link to your live listing, in one report.",
  },
];

const trust = [
  "One-time payment",
  "Submitted by hand, never by bots",
  "Full refund before we start",
];

const stats = [
  { value: "100+", label: "Directories in the biggest package" },
  { value: "2 min", label: "Of your time to get started" },
  { value: "2 days", label: "Until we start, at most" },
  { value: "$49", label: "One-time, no subscription" },
];

const benefits = [
  {
    icon: TrendingUp,
    title: "Raise your domain rating",
    text: "Links from trusted directories are one of the strongest signals Google uses. More of them means a higher DR, and every page on your site ranks more easily.",
  },
  {
    icon: Bot,
    title: "Show up in AI answers",
    text: "ChatGPT, Claude, Perplexity and Google's AI read these directories when people ask for tools. Being on many of them makes you far more likely to be recommended.",
  },
  {
    icon: MousePointerClick,
    title: "Get real visitors",
    text: "People browse directories looking for new tools to try. Every listing is a small, steady source of visitors and signups that keeps working for years.",
  },
  {
    icon: ShieldCheck,
    title: "Only real directories",
    text: "No spam sites, link farms or bots. Each submission is done by a person, on sites that real founders and buyers use.",
  },
];

// Doing it yourself vs. ordering a package
const diy = [
  "Days of copy-pasting into forms",
  "Hours of research, and many dead sites",
  "Rewrite your listing for every site",
  "Track it all in your own spreadsheet",
];
const withUs = [
  "2 minutes: your product's name, link and description",
  "Our checked list, strongest sites first",
  "Every listing written for you",
  "One clean report with every live link",
];

const sampleReport: [string, string, "Live" | "In review"][] = [
  ["Product Hunt", "producthunt.com", "Live"],
  ["G2", "g2.com", "Live"],
  ["AlternativeTo", "alternativeto.net", "Live"],
  ["SaaSHub", "saashub.com", "Live"],
  ["BetaList", "betalist.com", "In review"],
];

const total = directoryTiers.reduce((n, t) => n + t.directories.length, 0);
const allDirectories = directoryTiers.flatMap((t) => t.directories);
// How much of the full list each package covers
const coverage = { "30": 30, "50": 50, "100": 100 } as const;

const favicon = (domain: string) =>
  `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;

// Width of the page's sections
const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
      {children}
    </p>
  );
}

function SectionTitle({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-3 text-slate-500 sm:text-lg">{text}</p>}
    </div>
  );
}

export default function DirectorySubmissionPage() {
  const url = `${SITE_URL}/directory-submission`;
  return (
    <SiteShell layout="landing">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${url}#service`,
              name: "Directory submission service",
              serviceType: "Directory submission",
              description: metadata.description,
              url,
              provider: { "@id": `${SITE_URL}/#organization` },
              offers: directoryPackages.map((p) => ({
                "@type": "Offer",
                name: `${p.name}: ${p.count} directories`,
                price: p.price,
                priceCurrency: "USD",
                url: `${url}#package-${p.id}`,
              })),
            },
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: directoryFaqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />

      {/* Hero: the offer on the left, an example report on the right */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-brand-50 via-white to-white">
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-40 size-80 rounded-full bg-amber-200/40 blur-3xl" />
        <div
          className={`${wrap} relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr]`}
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Directory submission, done for you
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl">
              Get your product on{" "}
              <span className="bg-gradient-to-r from-brand-500 to-indigo-500 bg-clip-text text-transparent">
                100+ directories
              </span>
            </h1>
            <p className="mt-5 text-xl font-medium text-slate-700">
              No forms to fill in. We submit every listing by hand.
            </p>
            <p className="mt-3 max-w-xl text-slate-500 sm:text-lg">
              Tell us about your product once. We list it on the launch and
              software directories founders and buyers actually use, strongest
              first, and send you a report with every live link.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#packages"
                className="btn-pop flex h-12 items-center gap-2 rounded-xl bg-slate-900 px-6 text-sm font-bold text-white hover:bg-slate-800"
              >
                See packages, from $49 <ArrowRight className="size-4" />
              </a>
              <a
                href="#how-it-works"
                className="btn-pop flex h-12 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                How it works <ChevronDown className="size-4" />
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {trust.map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-1.5 text-sm text-slate-600"
                >
                  <Check
                    className="size-4 text-emerald-600"
                    strokeWidth={3}
                  />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Example report */}
          <div aria-hidden className="relative">
            <div className="absolute -left-3 -top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-md ring-1 ring-slate-200">
              <FileCheck2 className="size-3.5 text-brand-600" />
              Sent to your inbox
            </div>
            <div className="rotate-1 rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-brand-500/10 transition hover:rotate-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-900">
                  Submission report · yourproduct.com
                </p>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  Example
                </span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[
                  ["Submitted", "104", "text-slate-900"],
                  ["Live", "88", "text-emerald-600"],
                  ["In review", "16", "text-amber-600"],
                ].map(([label, n, color]) => (
                  <div key={label} className="rounded-2xl bg-slate-50 px-3 py-2.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                      {label}
                    </p>
                    <p className={`text-2xl font-bold ${color}`}>{n}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-100 text-sm">
                <div className="grid grid-cols-[1fr_auto_auto] gap-4 bg-slate-50 px-4 py-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  <span>Directory</span>
                  <span>Status</span>
                  <span className="w-10 text-right">Link</span>
                </div>
                {sampleReport.map(([name, domain, status]) => (
                  <div
                    key={name}
                    className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-t border-slate-100 px-4 py-2.5"
                  >
                    <span className="flex min-w-0 items-center gap-2.5 font-medium text-slate-800">
                      {/* eslint-disable-next-line @next/next/no-img-element -- the directory's own site icon */}
                      <img
                        src={favicon(domain)}
                        alt=""
                        width={20}
                        height={20}
                        className="size-5 shrink-0 rounded"
                      />
                      <span className="truncate">{name}</span>
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        status === "Live"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {status}
                    </span>
                    <span
                      className={`w-10 text-right text-xs font-semibold ${status === "Live" ? "text-brand-600" : "text-slate-300"}`}
                    >
                      {status === "Live" ? "View" : "Soon"}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-center text-xs text-slate-400">
                Every directory, its status and your live link, in one report
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Some of the directories, scrolling */}
      <section className="border-b border-slate-100 bg-white py-8">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-slate-400">
          Some of the directories in our packages
        </p>
        <div className="relative mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <ul className="animate-marquee flex w-max gap-3 hover:[animation-play-state:paused]">
            {[...allDirectories, ...allDirectories].map((d, i) => (
              <li
                key={`${d.domain}-${i}`}
                aria-hidden={i >= allDirectories.length}
                className="flex shrink-0 items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- the directory's own site icon */}
                <img
                  src={favicon(d.domain)}
                  alt=""
                  width={20}
                  height={20}
                  loading="lazy"
                  className="size-5 rounded"
                />
                <span className="whitespace-nowrap text-sm font-medium text-slate-700">
                  {d.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Numbers */}
      <section className={`${wrap} py-14`}>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white px-6 py-7 text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-4xl font-bold tracking-tight text-slate-900">
                {s.value}
              </dd>
              <dd className="mt-1 text-sm text-slate-500">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Why it works */}
      <section className={`${wrap} py-10`}>
        <SectionTitle
          eyebrow="Why it works"
          title="Why founders get listed"
          text="Directory listings are the quickest way to build early authority and get your first visitors from search and AI."
        />
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <article
              key={b.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/60"
            >
              <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                <b.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-semibold text-slate-900">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {b.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className={`${wrap} scroll-mt-24 py-16`}>
        <SectionTitle
          eyebrow="How it works"
          title="From order to live links in 3 steps"
          text="You tell us about your product. We do everything else."
        />
        <ol className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-7 hidden h-px border-t-2 border-dashed border-brand-200 md:block" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <span className="relative mx-auto flex size-14 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg">
                <s.icon className="size-6" />
                <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-amber-300 text-xs font-bold text-slate-900">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {s.title}
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-500">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Packages */}
      <section
        id="packages"
        className="scroll-mt-20 border-y border-slate-100 bg-slate-50/70 py-16"
      >
        <div className={wrap}>
          <SectionTitle
            eyebrow="Packages"
            title="Simple, one-time pricing"
            text="No subscription. Pay once and we do the rest."
          />
          <div className="mt-12 grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
            {directoryPackages.map((p) => (
              <article
                key={p.id}
                className={`relative flex flex-col rounded-3xl bg-white p-7 ${
                  p.popular
                    ? "shadow-2xl shadow-brand-500/20 ring-2 ring-brand-500 md:-my-3 md:py-10"
                    : "border border-slate-200"
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-slate-900">
                  {p.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                  {p.count} directories
                </p>
                <p className="mt-2 text-sm text-slate-500">{p.blurb}</p>
                <p className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-5xl font-bold tracking-tight text-slate-900">
                    ${p.price}
                  </span>
                  <span className="text-sm text-slate-500">one-time</span>
                </p>
                <div className="mt-5">
                  <div className="flex justify-between text-xs font-medium text-slate-500">
                    <span>Coverage</span>
                    <span>{coverage[p.id]}% of our list</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-500 to-indigo-500"
                      style={{ width: `${coverage[p.id]}%` }}
                    />
                  </div>
                </div>
                <ul className="mt-6 flex-1 space-y-3 border-t border-slate-100 pt-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm text-slate-600">
                      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={`#package-${p.id}`}
                  className={`btn-pop mt-8 flex h-12 items-center justify-center gap-2 rounded-xl text-sm font-bold ${
                    p.popular
                      ? "bg-brand-500 text-white hover:bg-brand-600"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  Get {p.name} <ArrowRight className="size-4" />
                </a>
                <p className="mt-3 text-center text-xs text-slate-400">
                  We start within 2 working days
                </p>
              </article>
            ))}
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
            {[
              "One-time payment",
              "Secure checkout",
              "Full refund before we start",
              "Report with every live link",
            ].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="size-4 text-emerald-600" strokeWidth={3} />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Doing it yourself vs. ordering */}
      <section className={`${wrap} py-16`}>
        <SectionTitle
          eyebrow="Your choice"
          title="Do it yourself, or let us do it"
          text="You can submit to every directory yourself. Here's what each way takes."
        />
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              On your own
            </p>
            <h3 className="mt-2 text-xl font-semibold text-slate-900">
              Free, but it costs you days
            </h3>
            <ul className="mt-5 space-y-3">
              {diy.map((t) => (
                <li key={t} className="flex gap-2.5 text-sm text-slate-600">
                  <X className="mt-0.5 size-4 shrink-0 text-rose-500" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-500 to-indigo-600 p-7 text-white">
            <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-white/10" />
            <p className="relative text-xs font-semibold uppercase tracking-wider text-white/70">
              With IndieShip
            </p>
            <h3 className="relative mt-2 text-xl font-semibold">
              From $49, and 2 minutes of your time
            </h3>
            <ul className="relative mt-5 space-y-3">
              {withUs.map((t) => (
                <li key={t} className="flex gap-2.5 text-sm text-white/90">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-amber-300"
                    strokeWidth={3}
                  />
                  {t}
                </li>
              ))}
            </ul>
            <a
              href="#packages"
              className="btn-pop relative mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-slate-900 hover:bg-slate-50"
            >
              See the packages <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Directories, strongest first */}
      <section
        id="directories"
        className="scroll-mt-20 border-t border-slate-100 bg-slate-50/70 py-16"
      >
        <div className={wrap}>
          <SectionTitle
            eyebrow="Where we submit"
            title="Real directories, strongest first"
            text={`A sample of ${total} of the 100+ directories on our list, from the highest authority down.`}
          />
          <div className="mt-10 space-y-5">
            {directoryTiers.map((tier) => (
              <div
                key={tier.name}
                className="rounded-3xl border border-slate-200 bg-white p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-slate-900">{tier.name}</h3>
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700">
                    {tier.note}
                  </span>
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                  {tier.directories.map((d) => (
                    <li
                      key={d.domain}
                      className="flex min-w-0 items-center gap-2.5 rounded-2xl bg-slate-50 px-3 py-2.5"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element -- the directory's own site icon */}
                      <img
                        src={favicon(d.domain)}
                        alt=""
                        width={24}
                        height={24}
                        loading="lazy"
                        className="size-6 shrink-0 rounded-md bg-white"
                      />
                      <span className="truncate text-sm font-medium text-slate-800">
                        {d.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order */}
      <section className={`${wrap} py-16`}>
        <div
          id="order"
          className="relative mx-auto max-w-3xl scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-10"
        >
          {/* Package links scroll here and pick the package */}
          {directoryPackages.map((p) => (
            <span
              key={p.id}
              id={`package-${p.id}`}
              className="absolute -top-24"
              aria-hidden
            />
          ))}
          <Eyebrow>Order</Eyebrow>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Order your submissions
          </h2>
          <p className="mt-1 text-slate-500">
            Pay once. We start within 2 working days.
          </p>
          <div className="mt-8">
            <Suspense
              fallback={
                <div className="h-80 animate-pulse rounded-2xl bg-slate-100" />
              }
            >
              <Order />
            </Suspense>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`${wrap} pb-16`}>
        <SectionTitle eyebrow="FAQ" title="Questions, answered" />
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200 bg-white">
          {directoryFaqs.map((f) => (
            <details key={f.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-slate-900 [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="size-4 shrink-0 text-slate-400 transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Last nudge */}
      <section className={`${wrap} pb-20`}>
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-14 text-center text-white sm:px-12">
          <div className="pointer-events-none absolute -left-16 -top-16 size-64 rounded-full bg-brand-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-10 size-64 rounded-full bg-indigo-500/30 blur-3xl" />
          <h2 className="relative text-3xl font-semibold tracking-tight sm:text-4xl">
            Leave the forms to us
          </h2>
          <p className="relative mx-auto mt-3 max-w-lg text-white/70 sm:text-lg">
            2 minutes of your time, and one report with every live link.
          </p>
          <a
            href="#packages"
            className="relative mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-amber-300 px-6 text-sm font-bold text-slate-900 transition hover:bg-amber-200"
          >
            Pick a package, from $49 <ArrowRight className="size-4" />
          </a>
        </div>
      </section>
    </SiteShell>
  );
}

async function Order() {
  const user = await getCurrentUser();
  if (!user)
    return (
      <div className="flex flex-col items-center rounded-2xl bg-slate-50 px-6 py-10 text-center">
        <p className="font-semibold text-slate-900">Sign in to order</p>
        <p className="mt-1 max-w-sm text-sm text-slate-500">
          One click with Google. Your order and report stay in My launches.
        </p>
        <Link
          href="/signin?next=/directory-submission%23order"
          rel="nofollow"
          className="btn-pop mt-5 flex h-11 items-center gap-2.5 rounded-xl bg-white px-5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
        >
          <GoogleIcon className="size-5" />
          Continue with Google
        </Link>
      </div>
    );

  // Fill the form from the maker's latest launch
  const [latest] = await getMakerLaunches(user.id);
  return (
    <DirectoryOrderForm
      prefill={
        latest && {
          name: latest.product.name,
          website: latest.product.website,
          tagline: latest.product.tagline,
          description: latest.product.description,
        }
      }
    />
  );
}
