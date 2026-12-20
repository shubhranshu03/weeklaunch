import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Real directories shown on the card
const cardDirectories = ["producthunt.com", "betalist.com", "uneed.best", "devhunt.org", "peerlist.io"];

// Dark sidebar card selling the directory submission service (blog posts,
// launch-platform pages)
export function DoneForYouCard() {
  return (
    <Link
      href="/directory-submission"
      className="group block shrink-0 rounded-2xl bg-[#0f172a] p-5 text-white night:ring-1 night:ring-slate-200"
    >
      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
        <span className="size-1.5 rounded-full bg-emerald-400" />
        Done for you
      </p>
      <p className="mt-2 font-semibold leading-snug">
        We submit your product to 30 to 100+ directories
      </p>
      <div className="mt-3 flex items-center">
        {cardDirectories.map((d, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={d}
            src={`https://www.google.com/s2/favicons?domain=${d}&sz=64`}
            alt=""
            width={28}
            height={28}
            loading="lazy"
            className={`size-7 rounded-full border-2 border-[#0f172a] bg-[#ffffff] p-0.5 ${i ? "-ml-2" : ""}`}
          />
        ))}
        <span className="ml-2 text-xs font-medium text-white/70">+95 more</span>
      </div>
      <ul className="mt-3 space-y-1 text-sm text-white/70">
        <li>✓ Submitted by hand, strongest first</li>
        <li>✓ Report with every live link</li>
        <li>✓ Starts within 2 working days</li>
      </ul>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 group-hover:gap-2.5">
        30+ from $49 · 100+ for $149 <ArrowRight className="size-4" />
      </span>
    </Link>
  );
}
