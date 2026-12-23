"use client";

import { useState } from "react";
import { homeAds } from "@/lib/growth";
import { AdBookButton } from "./AdBookButton";

// The home page ad on the pricing page: pick 1 week, 2 weeks or 1 month, then
// add the product and pay
export function HomeAdBooking() {
  const [id, setId] = useState(homeAds[0].id);
  const ad = homeAds.find((a) => a.id === id)!;
  return (
    <>
      <fieldset className="mt-5">
        <legend className="sr-only">How long the ad runs</legend>
        <div className="grid grid-cols-3 gap-2">
          {homeAds.map((a) => {
            const on = a.id === id;
            return (
              <label
                key={a.id}
                className={`flex cursor-pointer flex-col items-center rounded-xl border px-1 py-3 text-center transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-100 ${
                  on
                    ? "border-brand-500 bg-brand-50 ring-1 ring-brand-500"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <input
                  type="radio"
                  name="home-ad-length"
                  value={a.id}
                  checked={on}
                  onChange={() => setId(a.id)}
                  className="sr-only"
                />
                <span className="text-xs font-medium text-slate-600">
                  {a.length}
                </span>
                <span className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">
                  ${a.price}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <AdBookButton
        service={ad.id}
        label={`Book ${ad.length}`}
        price={`$${ad.price}`}
        withTagline
      />
    </>
  );
}
