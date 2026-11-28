import { alternativesTo } from "./alternatives";
import type { Product } from "./data";

// Which generated pages are worth showing to search engines. A site full of
// near-empty pages can be judged low quality as a whole, so pages built from
// launches stay out of search (but visible to people) until they have enough
// to say. They join the index on their own as launches grow.

// An alternatives page needs this many real alternatives
export const MIN_ALTERNATIVES = 3;
// A comparison needs a real description on both sides
const MIN_DESCRIPTION = 120;

export const alternativesIndexable = (p: Product, all: Product[]) =>
  !p.sample && alternativesTo(p, all).length >= MIN_ALTERNATIVES;

export const compareIndexable = (a: Product, b: Product, all: Product[]) =>
  [a, b].every(
    (p) =>
      p.description.trim().length >= MIN_DESCRIPTION &&
      alternativesIndexable(p, all),
  );

// Metadata for a page that people can see but search engines should skip
export const notIndexed = { robots: { index: false, follow: true } } as const;
