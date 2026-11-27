import type { Product } from "./data";

// How long a Premium launch stays Featured on the home page
export const FEATURE_DAYS = 7;

// Featured on the home page: a Premium launch's first 7 days, or the days an
// admin chose. Only once the launch is live.
export const isFeatured = (p: Product, today: number) =>
  p.day <= today &&
  ((!!p.premium && today - p.day < FEATURE_DAYS) ||
    (p.featuredUntil != null && today <= p.featuredUntil));
