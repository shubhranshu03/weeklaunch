"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { requestGrowthServices } from "@/lib/actions/growth";
import { AD_TAGLINE_MAX, type GrowthService } from "@/lib/growth";

const field =
  "h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100";

// "Book a week" on the pricing page: asks for the product name and website,
// then opens the Dodo checkout for that ad spot
export function AdBookButton({
  service,
  label,
  price,
  withTagline = false,
}: {
  service: GrowthService["id"];
  label: string;
  price: string;
  // Also asks for the line shown on the ad
  withTagline?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [website, setWebsite] = useState("");
  const [tagline, setTagline] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [paying, start] = useTransition();
  const router = useRouter();

  if (!open)
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn-pop mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-500 text-sm font-bold text-white hover:bg-brand-600"
      >
        {label} <ArrowRight className="size-4" />
      </button>
    );

  if (sent)
    return (
      <p className="mt-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
        Got it. We&apos;ll email you a payment link within one working day.
      </p>
    );

  function pay(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const link = website.trim();
    start(async () => {
      const res = await requestGrowthServices({
        services: [service],
        productName: name,
        // "myapp.com" is fine to type: the https:// is added for them
        website: link && !/^https?:\/\//i.test(link) ? `https://${link}` : link,
        tagline,
        notes: "",
      });
      if (!res.ok) {
        if (res.error.includes("sign in")) {
          router.push("/signin?next=%2Fpricing");
          return;
        }
        setError(res.error.replace(" first.", "."));
        return;
      }
      if (res.checkoutUrl) window.location.href = res.checkoutUrl;
      else setSent(true);
    });
  }

  return (
    <form onSubmit={pay} className="mt-6 space-y-2.5">
      <input
        className={field}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Product name"
        aria-label="Product name"
        maxLength={60}
        autoFocus
        required
      />
      <input
        className={field}
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        placeholder="Website, like myapp.com"
        aria-label="Website"
        maxLength={200}
        inputMode="url"
        required
      />
      {withTagline && (
        <div>
          <input
            className={field}
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="Tagline shown on your ad"
            aria-label="Tagline"
            minLength={5}
            maxLength={AD_TAGLINE_MAX}
            required
          />
          <p className="mt-1 text-right text-xs text-slate-500">
            {tagline.length}/{AD_TAGLINE_MAX}
          </p>
        </div>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={paying}
        className="btn-pop flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-500 text-sm font-bold text-white hover:bg-brand-600 disabled:opacity-70"
      >
        {paying ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Opening checkout…
          </>
        ) : (
          <>
            Pay {price} <ArrowRight className="size-4" />
          </>
        )}
      </button>
    </form>
  );
}
