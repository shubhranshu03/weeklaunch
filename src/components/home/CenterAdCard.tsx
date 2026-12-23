import { ArrowRight } from "lucide-react";

// A paid ad in the home page feed. Without a link it's only a preview.
export function CenterAdCard({
  ad,
}: {
  ad: { brand: string; tagline: string; link: string; logoUrl: string | null };
}) {
  const cls =
    "ad-glow group mt-1.5 flex items-center gap-4 rounded-2xl bg-white px-4 py-4 sm:px-6";
  const inside = (
    <>
      {ad.logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- advertiser logo from storage
        <img
          src={ad.logoUrl}
          alt=""
          className="size-12 shrink-0 rounded-xl object-cover"
        />
      ) : (
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-lg font-bold text-white">
          {ad.brand.charAt(0).toUpperCase()}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[10px] font-bold uppercase tracking-[0.16em] text-brand-600">
          Sponsored · {ad.brand}
        </span>
        <span className="mt-0.5 block break-words text-lg font-bold leading-snug text-slate-900 group-hover:text-brand-700 sm:text-xl">
          {ad.tagline}
        </span>
      </span>
      <span className="hidden h-10 shrink-0 items-center gap-1 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white sm:flex">
        Take a look <ArrowRight className="size-4" />
      </span>
    </>
  );
  return ad.link ? (
    <a
      href={ad.link}
      target="_blank"
      rel="sponsored noopener"
      className={cls}
    >
      {inside}
    </a>
  ) : (
    <div className={cls}>{inside}</div>
  );
}
