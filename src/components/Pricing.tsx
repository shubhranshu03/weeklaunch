import Link from "next/link";
import { AdBookButton } from "./AdBookButton";
import { HomeAdBooking } from "./HomeAdBooking";
import { FREE_QUEUE_DAYS, LAUNCH_OFFER, PREMIUM_PAY, PREMIUM_PRICE, SHARED_QUEUE_DAYS } from "@/lib/data";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Crown,
  Megaphone,
  PanelRight,
  Rocket,
  Rows3,
} from "lucide-react";

const launchPlans = [
  {
    name: "Free launch",
    price: "$0",
    period: "forever",
    blurb: `Launch for free, ${FREE_QUEUE_DAYS} days after you submit.`,
    icon: Rocket,
    features: [
      "1 free product per account (unlimited after a Premium launch)",
      `Goes live ${FREE_QUEUE_DAYS} days after you submit`,
      "Approved instantly when you add our badge",
      "Your own product page",
      "Upvotes, comments and reviews",
      "Compete for Product of the Day, Week and Month",
      "Home page and backlink once you add our badge",
    ],
    cta: "Launch for free",
    featured: false,
  },
  {
    name: "Premium launch",
    price: `$${PREMIUM_PAY}`,
    period: "one-time",
    blurb: "Go live today and be featured for a week.",
    icon: Crown,
    features: [
      "No wait: go live today or pick your day",
      "Featured on the home page for a full week (7 days)",
      "Unlimited free listings for all your other products",
      "PREMIUM tag and a Visit button",
      "Blue verified tick on your profile and launches",
      "Permanent dofollow backlink",
      "Launch analytics: views, clicks and where visitors come from",
      "Priority support",
    ],
    cta: "Get Premium launch",
    featured: true,
  },
];

const adPlans = [
  {
    id: "center" as const,
    name: "Home page ad",
    price: "From $19",
    period: "one-time",
    blurb: "A sponsor card on the home page, near the top of the feed.",
    icon: Rows3,
    features: [
      "Near the top of the home page",
      "Your logo, tagline and link",
      "Shows on desktop and phone",
      "Runs for the full time you book",
    ],
    cta: "Book the ad",
  },
  {
    id: "sidebar" as const,
    name: "Right sidebar ad",
    price: "$49",
    period: "per month",
    blurb: "One of two promo boxes in the right column on every page.",
    icon: PanelRight,
    features: [
      "On every page for 30 days",
      "Your logo, one line and a link",
      "Stays on screen while people scroll",
      "Click stats every week",
    ],
    cta: "Book a month",
  },
];

export const faqs = [
  {
    q: "Is the free launch really free?",
    a: `Yes, for one product per account, and unlimited after a Premium launch ($${PREMIUM_PAY}). You get a launch day, your own product page, upvotes, comments and reviews, with no card needed. Free launches go live ${FREE_QUEUE_DAYS} days after you submit (or the first day after that with room). Add our badge and they're approved instantly and show on the home page. Premium launches can go live today.`,
  },
  {
    q: "What's the difference between Free and Premium?",
    a: "Premium skips the review wait: you go live right away or on the day you pick. You're featured at the top of the home page for 7 days, get the PREMIUM tag and Visit button, a blue verified tick on your profile and every launch, and a permanent dofollow backlink.",
  },
  {
    q: "When does my Premium launch go live?",
    a: "As soon as your payment goes through, if you picked today. Or pick any day in the next 30, and it goes live at 00:00 UTC that day. Being featured never changes your rank, which comes only from votes.",
  },
  {
    q: "How many products launch each day?",
    a: "At most 10, so every launch gets noticed: up to 7 free and 3 Premium. When the free places are taken, free launches move to the next day with space. Until January 7, 2027 a day can reach 13, because 10 free launches were already booked before we kept places for Premium.",
  },
  {
    q: "Can my free launch go live sooner?",
    a: `Yes. After you submit, share your launch card on 3 different platforms (like X, LinkedIn and Reddit) and paste the post links in My launches. Your launch moves up to ${SHARED_QUEUE_DAYS} days from then (or the first open day after) and is reviewed first. To go live today, choose Premium.`,
  },
  {
    q: "Is the backlink dofollow?",
    a: "Premium launches always get a dofollow link. Free launches get one too once you add our small launch badge to your website.",
  },
  {
    q: "Can I upgrade from Free to Premium later?",
    a: `Yes, any time before your launch day. You only pay the $${PREMIUM_PAY} Premium price and keep everything you've already set up.`,
  },
  {
    q: "Can I launch the same product again?",
    a: "Yes, for a big update or new version, as a Premium launch if you've used your free one. We ask for at least 3 months between launches of the same product so the board stays fresh.",
  },
  {
    q: "Can I buy an ad without launching a product?",
    a: "Yes. Ads are separate from launches — any product, newsletter or service can book the home page ad or the right sidebar.",
  },
  {
    q: "How many ad spots are there?",
    a: "One home page ad runs at a time, plus two right sidebar spots. If the home page spot is taken when you book, your ad starts when it's free and still runs for the full time.",
  },
  {
    q: "What do I need to send for an ad?",
    a: "Your product name, website and a tagline of up to 60 characters, which you add when you book. After you pay, reply to our email with your logo. We check every ad, set it up and tell you when it goes live.",
  },
  {
    q: "Are there products you don't accept?",
    a: "We don't list or advertise gambling, adult content, scams or anything illegal. Every launch is checked automatically before it goes live, every ad is checked by a person, and we remove anything reported that breaks these rules.",
  },
  {
    q: "How do I pay?",
    a: "By card through our secure checkout. You'll get an invoice by email straight away.",
  },
  {
    q: "Can I get a refund?",
    a: "If your launch or ad hasn't gone live yet, you can cancel for a full refund.",
  },
];

// Tiny page map showing where an ad appears
function Placement({ spot }: { spot: string }) {
  const block = "rounded-[3px] bg-slate-200";
  const hot = "rounded-[3px] bg-brand-500";
  return (
    <div
      aria-hidden
      className="grid h-24 w-full grid-cols-[1fr_2.2fr_1.2fr] gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-2"
    >
      <div className={block} />
      <div className="flex flex-col gap-1">
        <div className={`h-2 ${block}`} />
        <div className={`h-2 ${block}`} />
        <div className={`h-3.5 ${spot === "center" ? hot : block}`} />
        <div className={`h-2 ${block}`} />
        <div className={`h-2 ${block}`} />
      </div>
      <div className="flex flex-col gap-1">
        <div className={`h-6 ${spot === "sidebar" ? hot : block}`} />
        <div className={`flex-1 ${block}`} />
      </div>
    </div>
  );
}

function Feature({
  children,
  light,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <li className="flex gap-2.5 text-sm">
      <span
        className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full ${
          light ? "bg-white text-brand-600" : "bg-brand-100 text-brand-700"
        }`}
      >
        <Check className="size-3" strokeWidth={3} />
      </span>
      <span className={light ? "text-white/90" : "text-slate-600"}>
        {children}
      </span>
    </li>
  );
}

export function Pricing() {
  return (
    <div>
      {/* Header */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center sm:p-8">
        <span className="badge-pop inline-flex items-center gap-1.5 rounded-md bg-amber-300 px-2 py-0.5 text-xs font-bold text-slate-900">
          Simple pricing
        </span>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
          Launch it. Promote it.
        </h1>
        <p className="mx-auto mt-2 max-w-md text-slate-500">
          Your first product launches free. Every one after that is Premium.
        </p>
      </div>

      {/* Launch plans */}
      <h2 className="mb-3 mt-8 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Launch plans
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {launchPlans.map((p) => (
          <article
            key={p.name}
            className={`relative flex flex-col rounded-3xl p-6 ${
              p.featured
                ? "badge-pop bg-gradient-to-br from-brand-500 to-indigo-600 text-white"
                : "border border-slate-200 bg-white"
            }`}
          >
            {p.featured && (
              <span className="badge-pop absolute -top-3 right-5 rounded-md bg-amber-300 px-2 py-0.5 text-[11px] font-bold uppercase text-slate-900">
                Most popular
              </span>
            )}
            <div className="flex items-center gap-2">
              <p.icon
                className={`size-5 ${p.featured ? "text-amber-300" : "text-brand-600"}`}
              />
              <h3 className="font-semibold">{p.name}</h3>
            </div>
            <p
              className={`mt-1 text-sm ${p.featured ? "text-white/75" : "text-slate-500"}`}
            >
              {p.blurb}
            </p>
            <p className="mt-5 flex items-baseline gap-1.5">
              {p.featured && LAUNCH_OFFER && (
                <span className="text-xl font-semibold text-white/60 line-through">
                  ${PREMIUM_PRICE}
                </span>
              )}
              <span className="text-4xl font-bold tracking-tight">
                {p.price}
              </span>
              <span
                className={`text-sm ${p.featured ? "text-white/70" : "text-slate-500"}`}
              >
                {p.period}
              </span>
            </p>
            {p.featured && LAUNCH_OFFER && (
              <p className="mt-2 w-fit rounded-lg bg-amber-300 px-2 py-1 text-xs font-bold text-slate-900">
                Launch offer: code {LAUNCH_OFFER.code}, applied at checkout
              </p>
            )}
            <ul className="mt-5 flex-1 space-y-2.5">
              {p.features.map((f) => (
                <Feature key={f} light={p.featured}>
                  {f}
                </Feature>
              ))}
            </ul>
            <Link
              href="/submit"
              className={`btn-pop mt-6 flex h-11 items-center justify-center gap-2 rounded-xl text-sm font-bold ${
                p.featured
                  ? "bg-amber-300 text-slate-900 hover:bg-amber-200"
                  : "bg-white text-slate-900 hover:bg-slate-50"
              }`}
            >
              {p.cta} <ArrowRight className="size-4" />
            </Link>
          </article>
        ))}
      </div>

      {/* Advertising */}
      <div id="ads" className="scroll-mt-6">
        <h2 className="mb-3 mt-10 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <Megaphone className="size-3.5" />
          Advertise
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {adPlans.map((p) => (
            <article
              key={p.id}
              className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6"
            >
              <Placement spot={p.id} />
              <div className="mt-5 flex items-center gap-2">
                <p.icon className="size-5 text-brand-600" />
                <h3 className="font-semibold text-slate-900">{p.name}</h3>
              </div>
              <p className="mt-1 text-sm text-slate-500">{p.blurb}</p>
              <p className="mt-5 flex items-baseline gap-1.5 text-slate-900">
                <span className="text-4xl font-bold tracking-tight">
                  {p.price}
                </span>
                <span className="text-sm text-slate-500">{p.period}</span>
              </p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <Feature key={f}>{f}</Feature>
                ))}
              </ul>
              {p.id === "center" ? (
                <HomeAdBooking />
              ) : (
                <AdBookButton service={p.id} label={p.cta} price={p.price} />
              )}
            </article>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <h2 className="mb-3 mt-10 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Questions
      </h2>
      <div className="divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200 bg-white">
        {faqs.map((f) => (
          <details key={f.q} className="group px-5 py-4 sm:px-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-slate-900 [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown className="size-4 shrink-0 text-slate-400 transition group-open:rotate-180" />
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
