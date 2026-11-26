import { alternativesTo } from "./alternatives";
import type { Product } from "./data";

// Comparison pages live at /compare/<a>-vs-<b>, names in alphabetical order,
// so each pair has exactly one address.
export const compareSlug = (a: string, b: string) => [a, b].sort().join("-vs-");

export const compareHref = (a: string, b: string) =>
  `/compare/${compareSlug(a, b)}`;

// The two products in an address like "nookdesk-vs-tidylane"
export function parseCompare(pair: string, all: Product[]) {
  const bySlug = new Map(all.map((p) => [p.slug, p]));
  let at = pair.indexOf("-vs-");
  while (at > 0) {
    const a = bySlug.get(pair.slice(0, at));
    const b = bySlug.get(pair.slice(at + 4));
    if (a && b && a.slug !== b.slug && compareSlug(a.slug, b.slug) === pair)
      return [a, b] as const;
    at = pair.indexOf("-vs-", at + 1);
  }
  return null;
}

// Each product against its 3 closest alternatives, once per pair
export function comparePairs(all: Product[], perProduct = 3) {
  const seen = new Set<string>();
  const pairs: [Product, Product][] = [];
  for (const p of all)
    for (const q of alternativesTo(p, all, perProduct)) {
      const key = compareSlug(p.slug, q.slug);
      if (seen.has(key)) continue;
      seen.add(key);
      pairs.push(p.slug < q.slug ? [p, q] : [q, p]);
    }
  return pairs;
}
