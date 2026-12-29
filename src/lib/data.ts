import type { Pitch } from "./pitch";
import type { Deal } from "./deals";
import type { PlatformInfo } from "./platforms";

export type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  website: string;
  tags: string[];
  upvotes: number;
  comments: number;
  rating?: { score: number; count: number };
  verified?: boolean;
  premium?: boolean;
  boosted?: boolean;
  logo: { glyph: string; from: string; to: string; fg?: string; url?: string };
  screenshots: string[];
  // Premium only: "Why choose us" points and the maker's own FAQ
  highlights: string[];
  faqs: { q: string; a: string }[];
  // Who it's for, the problem and the solution, in the maker's words
  pitch?: Pitch;
  // Launch day (Day 1 = Nov 2, 2026)
  day: number;
  // People following the launch for updates
  followers?: number;
  year: number;
  // Web app, Mac app and so on, with the Mac details
  app: PlatformInfo;
  // Free launches: the IndieShip badge was found on the maker's site
  badgeVerified?: boolean;
  // The day its badge was verified, or an admin put it on the home page
  badgeDay?: number;
  // A made-up demo launch, shown with a "Sample" tag
  sample?: boolean;
  // Last day an admin made this launch Featured on the home page
  featuredUntil?: number;
  // When the listing was last edited (ISO), if ever
  updatedAt?: string;
  // The maker's optional discount for IndieShip visitors
  deal?: Deal;
  maker: { name: string; handle?: string; avatar?: string; verified?: boolean };
};

export type LaunchStatus =
  "pending_payment" | "pending_review" | "approved" | "rejected";

// Pricing, in US dollars
export const PREMIUM_PRICE = 29;
// Launch offer: Premium for less with a Dodo discount code. The code is set up in
// Dodo (Sales → Discounts) and only works on the Premium product; checkout
// applies it for the buyer. Set to null to end the offer.
export const LAUNCH_OFFER: { code: string; price: number } | null = {
  code: "LAUNCH19",
  price: 9,
};
// What a Premium launch costs today
// Free products each account can list (unlimited after a Premium launch)
export const FREE_PRODUCTS = 1;

export const PREMIUM_PAY = LAUNCH_OFFER?.price ?? PREMIUM_PRICE;
export const BOOST_PRICE = 19;
// Places in one day: 7 free and 3 Premium, 10 in all. Each kind has its own places,
// so free launches can never sell out Premium. (Dec 30, 2026 to Jan 7, 2027 already
// had 10 free launches when this rule came in, so those days can reach 13.)
export const FREE_CAPACITY = 7;
export const PREMIUM_CAPACITY = 3;
// Free launches take the first day with room, at least this many days out (0 = today).
// Premium goes live today, so this wait is a big part of why Premium is worth paying for.
export const FREE_QUEUE_DAYS = 7;
// Days that skip that wait, because raising it to 7 left them empty (57 = Dec 28,
// 58 = Dec 29, 2026). Once they pass or fill up, the normal wait is back.
export const OPEN_FREE_DAYS = [57, 58];
// Sharing a free launch on 3 platforms shortens its wait to this many days from
// the day they share (Premium is still the only way to go live today)
export const SHARED_QUEUE_DAYS = 3;
// Premium launches go live today, or on any day up to this many days ahead
export const PREMIUM_DAYS_AHEAD = 30;

export const productCategories = [
  { name: "AI", blurb: "Assistants, agents and smart tools" },
  { name: "Productivity", blurb: "Get more done with less effort" },
  { name: "DevTool", blurb: "Built for developers and builders" },
  { name: "Design", blurb: "Colors, icons, mockups and more" },
  { name: "Marketing", blurb: "Grow your audience and sales" },
  { name: "Analytics", blurb: "Understand your numbers" },
  { name: "Finance", blurb: "Money, budgets and subscriptions" },
  { name: "Social Media", blurb: "Post, schedule and engage" },
  { name: "No-Code", blurb: "Build sites, apps and automations without code" },
  { name: "E-commerce", blurb: "Run and grow your online store" },
  { name: "Education", blurb: "Learn, teach and study better" },
  { name: "Health & Fitness", blurb: "Habits, workouts, sleep and wellbeing" },
];
