import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { ProductsDirectory } from "@/components/ProductsDirectory";
import { SiteShell } from "@/components/SiteShell";
import { getAllProducts } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

// Reads the database (Cloudflare D1), which only exists while serving a
// request; the data itself is cached (see src/lib/products.ts)
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All products by category — AI, SaaS, dev tools",
  description:
    "Browse every product launched on WeekLaunch, grouped by category: AI, productivity, developer tools, design, marketing, analytics, finance and social media.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <SiteShell>
      <Suspense
        fallback={
          <div className="h-[600px] animate-pulse rounded-3xl bg-slate-200/60" />
        }
      >
        <Directory />
      </Suspense>
    </SiteShell>
  );
}

async function Directory() {
  const allProducts = await getAllProducts();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "All products on WeekLaunch",
          url: `${SITE_URL}/products`,
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: allProducts.length,
            itemListElement: allProducts.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${SITE_URL}/products/${p.slug}`,
              name: p.name,
            })),
          },
        }}
      />
      <ProductsDirectory products={allProducts} />
    </>
  );
}
