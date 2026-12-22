import { alternativesTo } from "./alternatives";
import type { Product } from "./data";

// Which generated pages are worth showing to search engines. A site full of
// near-empty pages can be judged low quality as a whole, so pages built from
// launches stay out of search (but visible to people) until they have enough
// to say. They join the index on their own as launches grow.

// An alternatives page needs this many real alternatives
export const MIN_ALTERNATIVES = 3;
// A comparison needs a real description on both sides
const MIN_DESCRIPTION = 200;
// and the two must be close rivals: each among the other's closest alternatives
const CLOSEST = 3;

export const alternativesIndexable = (p: Product, all: Product[]) =>
  !p.sample && alternativesTo(p, all).length >= MIN_ALTERNATIVES;

// Search engines only see comparisons of real rivals: same main category,
// each in the other's closest alternatives, with enough to say about both.
// The rest stay visible to people but out of search (and the sitemap).
const isClose = (p: Product, q: Product, all: Product[]) =>
  alternativesTo(p, all, CLOSEST).some((x) => x.slug === q.slug);

export const compareIndexable = (a: Product, b: Product, all: Product[]) =>
  a.tags[0] === b.tags[0] &&
  [a, b].every(
    (p) =>
      p.description.trim().length >= MIN_DESCRIPTION &&
      alternativesIndexable(p, all),
  ) &&
  isClose(a, b, all) &&
  isClose(b, a, all);

// Metadata for a page that people can see but search engines should skip
export const notIndexed = { robots: { index: false, follow: true } } as const;
