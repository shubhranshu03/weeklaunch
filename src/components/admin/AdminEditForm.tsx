"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { adminEditLaunch } from "@/lib/actions/admin";
import { productCategories } from "@/lib/data";

type Fields = {
  name: string;
  tagline: string;
  description: string;
  website: string;
  categories: string[];
  plan: "free" | "premium";
};

const input =
  "w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-brand-400";

// Admin: fix a launch's details
export function AdminEditForm({
  id,
  initial,
}: {
  id: string;
  initial: Fields;
}) {
  const router = useRouter();
  const [f, setF] = useState(initial);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const set = <K extends keyof Fields>(k: K, v: Fields[K]) =>
    setF((x) => ({ ...x, [k]: v }));

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    start(async () => {
      const res = await adminEditLaunch(id, f);
      if (res.ok) {
        setMsg({ ok: true, text: "Saved." });
        router.refresh();
      } else setMsg({ ok: false, text: res.error });
    });
  };

  return (
    <form
      onSubmit={save}
      className="mt-5 space-y-4 rounded-3xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <label className="block">
        <span className="text-sm font-semibold text-slate-900">Name</span>
        <input
          className={`${input} mt-1 h-10`}
          value={f.name}
          maxLength={40}
          onChange={(e) => set("name", e.target.value)}
        />
      </label>
      <label className="block">
        <span className="text-sm font-semibold text-slate-900">Tagline</span>
        <input
          className={`${input} mt-1 h-10`}
          value={f.tagline}
          maxLength={60}
          onChange={(e) => set("tagline", e.target.value)}
        />
      </label>
      <label className="block">
        <span className="flex justify-between text-sm font-semibold text-slate-900">
          Description
          <span className="font-normal text-slate-400">
            {f.description.length}/1000
          </span>
        </span>
        <textarea
          className={`${input} mt-1 h-36 resize-y py-2`}
          value={f.description}
          maxLength={1000}
          onChange={(e) => set("description", e.target.value)}
        />
      </label>
      <label className="block">
        <span className="text-sm font-semibold text-slate-900">Website</span>
        <input
          className={`${input} mt-1 h-10`}
          value={f.website}
          type="url"
          onChange={(e) => set("website", e.target.value)}
        />
      </label>
      <fieldset>
        <legend className="text-sm font-semibold text-slate-900">
          Categories (1 to 3)
        </legend>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {productCategories.map((c) => {
            const on = f.categories.includes(c.name);
            return (
              <button
                key={c.name}
                type="button"
                aria-pressed={on}
                onClick={() =>
                  set(
                    "categories",
                    on
                      ? f.categories.filter((x) => x !== c.name)
                      : [...f.categories, c.name].slice(0, 3),
                  )
                }
                className={`rounded-full px-3 py-1 text-sm font-medium ${
                  on
                    ? "bg-brand-500 text-white"
                    : "border border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
              >
                {c.name}
              </button>
            );
          })}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-sm font-semibold text-slate-900">Plan</legend>
        <div className="mt-2 flex gap-4 text-sm text-slate-700">
          {(["free", "premium"] as const).map((p) => (
            <label key={p} className="flex items-center gap-1.5">
              <input
                type="radio"
                name="plan"
                checked={f.plan === p}
                onChange={() => set("plan", p)}
              />
              {p === "free" ? "Free" : "Premium"}
            </label>
          ))}
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Changing the plan here doesn&apos;t charge or refund anyone.
        </p>
      </fieldset>
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="flex h-10 items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-70"
        >
          {pending && <Loader2 className="size-4 animate-spin" />}
          Save changes
        </button>
        {msg && (
          <span
            role={msg.ok ? "status" : "alert"}
            className={`text-sm ${msg.ok ? "text-emerald-700" : "text-rose-700"}`}
          >
            {msg.text}
          </span>
        )}
      </div>
    </form>
  );
}
