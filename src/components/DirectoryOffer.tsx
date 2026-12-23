import Link from "next/link";
import { ArrowRight, ListChecks } from "lucide-react";
import { directoryPackages } from "@/lib/directories";

const cheapest = directoryPackages[0];
const biggest = directoryPackages[directoryPackages.length - 1];

// Offer of the directory submission service to a maker who just launched (the
// submit success screens and My launches). The order form fills itself in from
// their latest launch.
export function DirectoryOffer({
  name,
  className = "",
}: {
  // The product just launched, when known
  name?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-4 rounded-3xl bg-[#0f172a] p-5 text-white sm:flex-row sm:items-center night:ring-1 night:ring-slate-200 ${className}`}
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-300 text-slate-900">
        <ListChecks className="size-5" />
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className="block font-semibold">
          Get {name ?? "your product"} listed on {cheapest.count} directories
          too
        </span>
        <span className="mt-0.5 block text-sm text-white/70">
          We submit it by hand, strongest first, and send you every live link.
          From ${cheapest.price} for {cheapest.count}, or ${biggest.price} for{" "}
          {biggest.count}. Your details are filled in for you.
        </span>
      </span>
      <Link
        href="/directory-submission#order"
        className="btn-pop flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-300 px-4 text-sm font-bold text-slate-900 hover:bg-emerald-200"
      >
        See packages
        <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}
