import { Heart } from "lucide-react";
import { ProductLogo } from "@/components/ProductRow";
import { getAllProducts } from "@/lib/products";

// "Loved by founders" on the submit page: real launches only (no samples),
// their logos stacked, and the real number of makers who launched here.
export async function FounderProof() {
  const real = (await getAllProducts()).filter((p) => !p.sample);
  const makers = new Set(real.map((p) => p.maker.handle ?? p.maker.name)).size;
  // Too few to be worth showing (and nothing at all on a local copy)
  if (makers < 10) return null;

  // Uploaded logos first, Premium and badge launches first among them
  const faces = real
    .filter((p) => p.logo.url)
    .sort(
      (a, b) =>
        Number(!!b.premium) - Number(!!a.premium) ||
        Number(!!b.badgeVerified) - Number(!!a.badgeVerified) ||
        b.upvotes - a.upvotes,
    )
    .slice(0, 7);
  // Rounded down to a tidy "100+"
  const shown = makers >= 20 ? `${Math.floor(makers / 10) * 10}+` : `${makers}`;

  return (
    <div className="mx-auto mt-6 flex w-fit flex-col items-center gap-2 sm:flex-row sm:gap-3">
      <div className="flex">
        {faces.map((p, i) => (
          <span
            key={p.id}
            className={`rounded-xl ring-2 ring-white night:ring-slate-50 ${i ? "-ml-2.5" : ""}`}
            title={p.name}
          >
            <ProductLogo logo={p.logo} name={p.name} size="xs" />
          </span>
        ))}
      </div>
      <p className="flex items-center gap-1.5 text-sm text-slate-600">
        <Heart className="size-4 fill-rose-500 text-rose-500" />
        Loved by <strong className="text-slate-900">{shown} founders</strong>{" "}
        who launched here
      </p>
    </div>
  );
}
