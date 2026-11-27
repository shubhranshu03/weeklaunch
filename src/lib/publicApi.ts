import { categoryHref } from "./categories";
import { productCategories, type Product } from "./data";
import { dayStart } from "./days";
import { getAllProducts } from "./products";
import { SITE_URL } from "./site";

// What the public API and the MCP server share about a launch. Nothing private:
// no maker emails, payment state or review status.
export function publicProduct(p: Product) {
  return {
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    description: p.description,
    website: p.website,
    url: `${SITE_URL}/products/${p.slug}`,
    categories: p.tags,
    platform: p.app.platform,
    pricing: p.app.priceModel,
    launched_on: dayStart(p.day).toISOString().slice(0, 10),
    upvotes: p.upvotes,
    comments: p.comments,
    followers: p.followers ?? 0,
    rating: p.rating ?? null,
    deal: p.deal
      ? {
          percent: p.deal.percent,
          code: p.deal.code || null,
          text: p.deal.text || null,
        }
      : null,
    logo: p.logo.url
      ? new URL(p.logo.url, SITE_URL).toString()
      : null,
    premium: !!p.premium,
    maker: { name: p.maker.name, handle: p.maker.handle ?? null },
    sample: !!p.sample,
  };
}
export type PublicProduct = ReturnType<typeof publicProduct>;

export type ProductQuery = {
  q?: string | null;
  category?: string | null;
  platform?: string | null;
  sort?: string | null;
  limit?: number;
  includeSamples?: boolean;
};

// Live launches, filtered and sorted
export async function findProducts(query: ProductQuery) {
  const q = query.q?.trim().toLowerCase().slice(0, 80) ?? "";
  const category = query.category
    ? productCategories.find(
        (c) => c.name.toLowerCase() === query.category!.toLowerCase(),
      )?.name
    : null;
  let list = (await getAllProducts()).filter(
    (p) =>
      (query.includeSamples || !p.sample) &&
      (!q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)) &&
      (!query.category || (category && p.tags.includes(category))) &&
      (!query.platform || p.app.platform === query.platform),
  );
  list =
    query.sort === "new"
      ? list.sort((a, b) => b.day - a.day || b.upvotes - a.upvotes)
      : query.sort === "rating"
        ? list.sort(
            (a, b) =>
              (b.rating?.score ?? 0) - (a.rating?.score ?? 0) ||
              b.upvotes - a.upvotes,
          )
        : list.sort((a, b) => b.upvotes - a.upvotes);
  const limit = Math.min(Math.max(query.limit ?? 20, 1), 100);
  return {
    total: list.length,
    products: list.slice(0, limit).map(publicProduct),
  };
}

export const publicCategories = () =>
  productCategories.map((c) => ({
    name: c.name,
    description: c.blurb,
    url: `${SITE_URL}${categoryHref(c.name)}`,
  }));

// Open to every site and app; cached briefly at the edge
export const apiHeaders = {
  "access-control-allow-origin": "*",
  "cache-control": "public, max-age=60, s-maxage=300",
};

export const apiJson = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: apiHeaders });
