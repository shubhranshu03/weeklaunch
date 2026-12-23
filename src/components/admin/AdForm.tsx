"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { CenterAdCard } from "@/components/home/CenterAdCard";
import { addCenterAd } from "@/lib/actions/ads";
import { AD_TAGLINE_MAX, homeAds } from "@/lib/growth";
import { uploadImage } from "@/lib/upload";

const field =
  "mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm outline-none placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100";
const label = "block text-sm font-medium text-slate-700";

// Adds a paid ad to the home page, with a preview. The link in the order email
// opens it with the customer's details filled in.
export function AdForm({
  userId,
  initial,
  firstFree,
  dates,
}: {
  userId: string;
  initial: { brand: string; tagline: string; link: string; days: number };
  // First free start day for each length
  firstFree: Record<number, number>;
  dates: { number: number; label: string }[];
}) {
  const router = useRouter();
  const [brand, setBrand] = useState(initial.brand);
  const [tagline, setTagline] = useState(initial.tagline);
  const [link, setLink] = useState(initial.link);
  const [days, setDays] = useState(initial.days);
  // null: the first free day for the chosen length
  const [picked, setPicked] = useState<number | null>(null);
  const [logo, setLogo] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saving, start] = useTransition();
  const startDay = picked ?? firstFree[days];

  const upload = async (file: File | undefined) => {
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      setLogo(await uploadImage(file, userId, "logo"));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setUploading(false);
    }
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaved(false);
    start(async () => {
      const res = await addCenterAd({
        brand,
        tagline,
        link,
        logoUrl: logo,
        startDay,
        days,
      });
      if (!res.ok) return setError(res.error);
      setSaved(true);
      setBrand("");
      setTagline("");
      setLink("");
      setLogo(null);
      setPicked(null);
      router.refresh();
    });
  };

  return (
    <form
      onSubmit={save}
      className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className={label}>
          Product name
          <input
            className={field}
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            maxLength={60}
            required
          />
        </label>
        <label className={label}>
          Website
          <input
            className={field}
            type="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://"
            maxLength={200}
            required
          />
        </label>
        <label className={`${label} sm:col-span-2`}>
          Tagline
          <input
            className={field}
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            maxLength={AD_TAGLINE_MAX}
            required
          />
        </label>
        <label className={label}>
          How long
          <select
            className={field}
            value={days}
            onChange={(e) => {
              setDays(Number(e.target.value));
              setPicked(null);
            }}
          >
            {homeAds.map((a) => (
              <option key={a.id} value={a.days}>
                {a.length} (${a.price})
              </option>
            ))}
          </select>
        </label>
        <label className={label}>
          Starts (first free day is picked for you)
          <select
            className={field}
            value={startDay}
            onChange={(e) => setPicked(Number(e.target.value))}
          >
            {dates.map((d) => (
              <option key={d.number} value={d.number}>
                {d.label}
              </option>
            ))}
          </select>
        </label>
        <label className={`${label} sm:col-span-2`}>
          Logo (optional, square)
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={(e) => upload(e.target.files?.[0])}
            className="mt-1.5 block w-full text-sm text-slate-600 file:mr-3 file:h-9 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:text-sm file:font-semibold file:text-slate-700"
          />
        </label>
      </div>
      <p className="mt-5 text-sm font-medium text-slate-700">Preview</p>
      <CenterAdCard
        ad={{
          brand: brand || "Product name",
          tagline: tagline || "The tagline shows here",
          link: "",
          logoUrl: logo,
        }}
      />
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700"
        >
          {error}
        </p>
      )}
      {saved && (
        <p
          role="status"
          className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-800"
        >
          Ad saved. The home page shows it within a minute of its start.
        </p>
      )}
      <button
        type="submit"
        disabled={saving || uploading}
        className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-60 sm:w-auto sm:px-6"
      >
        {(saving || uploading) && <Loader2 className="size-4 animate-spin" />}
        {uploading ? "Uploading logo…" : "Add the ad"}
      </button>
    </form>
  );
}
