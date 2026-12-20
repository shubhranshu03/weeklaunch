"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useSyncExternalStore, useTransition } from "react";
import {
  ArrowUpRight,
  Crown,
  BadgeCheck,
  ChevronUp,
  MessageSquare,
  Star,
  Triangle,
} from "lucide-react";
import type { Product } from "@/lib/data";
import { toggleUpvote } from "@/lib/actions/community";
import { setVoted, useAuth } from "@/lib/useAuth";
import { dayNumber } from "@/lib/days";

const podium = [
  {
    row: "bg-gradient-to-r from-brand-50 via-brand-50/40 to-white",
    chip: "bg-brand-500 text-white",
    label: "1st",
  },
  {
    row: "bg-gradient-to-r from-sky-50/80 via-sky-50/30 to-white",
    chip: "bg-sky-500 text-white",
    label: "2nd",
  },
  {
    row: "bg-gradient-to-r from-pink-50/80 via-pink-50/30 to-white",
    chip: "bg-pink-500 text-white",
    label: "3rd",
  },
];

export function ProductLogo({
  logo,
  name,
  size = "md",
}: {
  logo: Product["logo"];
  name: string;
  size?: "xs" | "sm" | "md" | "lg";
}) {
  const box =
    size === "xs"
      ? "size-9 rounded-xl text-xs"
      : size === "sm"
      ? "size-10 rounded-xl text-sm"
      : size === "lg"
        ? "badge-pop size-20 rounded-2xl text-3xl"
        : "size-11 rounded-xl text-base sm:size-12 sm:text-lg";

  if (logo.url)
    return (
      // eslint-disable-next-line @next/next/no-img-element -- maker-uploaded logo from storage
      <img
        src={logo.url}
        alt={`${name} logo`}
        className={`shrink-0 bg-white object-cover ${box}`}
      />
    );

  return (
    <div
      className={`flex shrink-0 items-center justify-center font-bold ring-1 ring-inset ring-white/20 ${box}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${logo.from}, ${logo.to})`,
        color: logo.fg ?? "#fff",
      }}
      aria-label={`${name} logo`}
    >
      {logo.glyph}
    </div>
  );
}

const noSubscribe = () => () => {};

// Marks a paid Premium launch, on every screen size
export function PremiumBadge({ size = "sm" }: { size?: "sm" | "md" }) {
  return (
    <span
      title="Premium launch"
      className={`badge-pop inline-flex shrink-0 items-center gap-0.5 rounded-md bg-amber-300 font-bold uppercase tracking-wide text-slate-900 ${
        size === "md"
          ? "px-1.5 py-px text-[11px]"
          : "px-1 py-px text-[9px] sm:px-1.5 sm:text-[10px]"
      }`}
    >
      <Crown className={size === "md" ? "size-3" : "size-2.5"} />
      Premium
    </span>
  );
}

// Marks a made-up demo launch wherever it's listed
export function SampleTag({ paper = false }: { paper?: boolean }) {
  return (
    <span
      title="A sample launch, made up to show how IndieShip looks"
      className={
        paper
          ? "ml-2 inline-flex items-center rounded-sm border border-dashed border-ink-soft px-1 py-px align-middle font-sans text-[9px] font-bold uppercase tracking-wider text-ink-soft"
          : "inline-flex shrink-0 items-center rounded-md border border-dashed border-slate-400 px-1.5 py-px text-[10px] font-bold uppercase tracking-wide text-slate-500"
      }
    >
      Sample
    </span>
  );
}

// Marks a Mac app wherever a launch is listed
export function MacBadge({ paper = false }: { paper?: boolean }) {
  return (
    <span
      title="Mac app"
      className={
        paper
          ? "ml-2 inline-flex items-center rounded-sm border border-ink px-1 py-px align-middle font-sans text-[9px] font-bold uppercase tracking-wider text-ink"
          : "inline-flex shrink-0 items-center gap-0.5 rounded-md border border-slate-300 bg-white px-1.5 py-px text-[10px] font-bold uppercase tracking-wide text-slate-700"
      }
    >
      Mac
    </span>
  );
}

export function UpvoteButton({
  productId,
  count,
  day: week,
  variant = "default",
}: {
  productId: string;
  count: number;
  // The launch day; voting opens then and stays open
  day: number;
  // "paper" is the ink-on-newsprint style used on the home page
  variant?: "default" | "paper" | "soft";
}) {
  // Worked out in the browser; while the page loads the button stays usable
  const nowWeek = useSyncExternalStore(
    noSubscribe,
    () => dayNumber(new Date()),
    () => null,
  );
  const open = nowWeek === null || week <= nowWeek;
  const { ready, user, votes } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();
  // The saved count already includes this visitor's vote; adjust it as they click
  const [initial, setInitial] = useState<boolean | null>(null);
  if (ready && initial === null) setInitial(votes.has(productId));
  const voted = votes.has(productId);
  const shown = count - (initial ? 1 : 0) + (voted ? 1 : 0);

  const onClick = () => {
    if (!open) return;
    if (!user) {
      router.push(`/signin?next=${encodeURIComponent(pathname)}`);
      return;
    }
    const next = !voted;
    setVoted(productId, next);
    startTransition(async () => {
      const res = await toggleUpvote(productId, next);
      if (!res.ok) setVoted(productId, !next);
    });
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!open}
      title={open ? undefined : "Voting opens on launch day"}
      aria-pressed={voted}
      aria-label={
        open
          ? voted
            ? "Remove upvote"
            : "Upvote"
          : `${Math.max(0, shown)} upvotes, voting opens on launch day`
      }
      className={
        variant === "soft"
          ? `group flex shrink-0 flex-col items-center rounded-lg px-3 py-2 transition disabled:cursor-default ${
              voted
                ? "bg-orange-50 text-orange-600"
                : "bg-slate-50 text-slate-600 hover:bg-orange-50 hover:text-orange-600"
            }`
          : variant === "paper"
            ? `ink-pop flex h-10 min-w-[4.5rem] shrink-0 items-center justify-center gap-1.5 rounded-sm px-3 font-sans text-sm font-bold tabular-nums disabled:cursor-default ${
                voted
                  ? "bg-press text-white"
                  : open
                    ? "bg-paper text-ink hover:bg-white"
                    : "bg-paper-dark text-ink-soft"
              }`
            : `btn-pop flex h-12 w-11 shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl text-sm font-bold tabular-nums disabled:cursor-default sm:h-14 sm:w-12 sm:gap-1 ${
                voted
                  ? "bg-brand-500 text-white"
                  : open
                    ? "bg-white text-slate-900 hover:bg-brand-50"
                    : "bg-slate-50 text-slate-500"
              }`
      }
    >
      {variant === "soft" ? (
        <>
          <ChevronUp
            key={String(voted)}
            className={`size-4 ${voted ? "animate-pop" : ""}`}
            strokeWidth={voted ? 3 : 2}
          />
          <span className="text-sm font-medium tabular-nums">
            {Math.max(0, shown)}
          </span>
        </>
      ) : (
        <>
          <Triangle
            key={String(voted)}
            className={`size-3 ${voted ? "animate-pop fill-white" : "fill-current"}`}
          />
          {Math.max(0, shown)}
        </>
      )}
    </button>
  );
}

export function ProductRow({
  product,
  rank,
}: {
  product: Product;
  // Rank by votes. Left out in lists that aren't a ranking; null with no votes
  rank?: number | null;
}) {
  const top = rank && rank <= 3 ? podium[rank - 1] : null;

  return (
    <li className={`group ${top?.row ?? "bg-white"}`}>
      <div className="flex items-center gap-2.5 px-3 py-4 transition hover:bg-slate-50/70 sm:gap-4 sm:px-4 sm:py-5">
        <div
          className={`w-8 shrink-0 justify-center sm:w-9 ${rank === undefined ? "hidden" : "flex"}`}
        >
          {top ? (
            <span
              className={`badge-pop rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase ${top.chip}`}
            >
              {top.label}
            </span>
          ) : (
            <span className="text-sm font-semibold tabular-nums text-slate-300">
              {rank ? String(rank).padStart(2, "0") : "–"}
            </span>
          )}
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-4"
        >
          <ProductLogo logo={product.logo} name={product.name} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h3 className="truncate text-[15px] font-semibold text-slate-900 group-hover:text-brand-700">
                {product.name}
              </h3>
              {product.verified && (
                <BadgeCheck
                  className="size-4 shrink-0 fill-sky-500 text-white"
                  aria-label="Verified maker"
                />
              )}
              {product.premium && <PremiumBadge />}
              {product.app.platform === "mac" && <MacBadge />}
              {product.sample && <SampleTag />}
            </div>
            <p className="mt-0.5 line-clamp-2 text-sm leading-snug text-slate-500 sm:line-clamp-1">
              {product.tagline}
            </p>
            <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
              {product.rating ? (
                <span className="flex items-center gap-1 font-medium text-slate-700">
                  <Star className="size-3 fill-amber-400 text-amber-400" />
                  {product.rating.score.toFixed(1)}
                </span>
              ) : (
                <span className="flex items-center gap-1 text-slate-400">
                  <Star className="size-3" />
                  New
                </span>
              )}
              <span className="flex items-center gap-1">
                <MessageSquare className="size-3" />
                {product.comments}
              </span>
              {product.tags.slice(0, 2).map((t) => (
                <span
                  key={t}
                  className="hidden rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-600 sm:inline"
                >
                  #{t.toLowerCase().replace(/\s+/g, "")}
                </span>
              ))}
            </div>
          </div>
        </Link>

        {top && (
          <a
            href={product.website}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pop hidden h-9 shrink-0 items-center gap-1 rounded-lg bg-amber-300 px-3 text-sm font-bold text-slate-900 hover:bg-amber-200 sm:flex"
          >
            Visit <ArrowUpRight className="size-4" />
          </a>
        )}
        <UpvoteButton
          productId={product.id}
          count={product.upvotes}
          day={product.day}
        />
      </div>
    </li>
  );
}
