// Paid ways to promote a product, offered from the Advertise option on /submit.
// Ordering sends a request to the admin inbox; we reply with a payment link.

export type GrowthService = {
  id: "sidebar" | "center" | "center2w" | "center1m" | "blog" | "directories" | "social";
  name: string;
  price: number;
  // Shown after the price, like "per month"
  unit: string;
  blurb: string;
  features: string[];
  badge?: string;
  // Home page ads: how long they run. Only one length per order.
  days?: number;
  length?: string;
};

// Longest headline that fits an ad
export const AD_TAGLINE_MAX = 60;

const homeAdFeatures = [
  "Near the top of the home page",
  "Your logo, tagline and link",
  "Desktop and phone",
];

export const growthServices: GrowthService[] = [
  {
    id: "sidebar",
    name: "Sidebar ad",
    price: 49,
    unit: "per month",
    blurb: "Your card in the sponsor spots beside the feed, on every page.",
    features: [
      "Seen on every page for 30 days",
      "Logo, one line and a link",
      "Stays on screen while people scroll",
      "Click stats every week",
    ],
  },
  {
    id: "center",
    name: "Home page ad, 1 week",
    price: 19,
    unit: "one-time",
    blurb: "A sponsor card in the home page launch list for 7 days.",
    features: homeAdFeatures,
    days: 7,
    length: "1 week",
  },
  {
    id: "center2w",
    name: "Home page ad, 2 weeks",
    price: 29,
    unit: "one-time",
    blurb: "A sponsor card in the home page launch list for 14 days.",
    features: homeAdFeatures,
    days: 14,
    length: "2 weeks",
  },
  {
    id: "center1m",
    name: "Home page ad, 1 month",
    price: 49,
    unit: "one-time",
    blurb: "A sponsor card in the home page launch list for 30 days.",
    features: homeAdFeatures,
    days: 30,
    length: "1 month",
  },
  {
    id: "blog",
    name: "Blog post about you",
    price: 49,
    unit: "one-time",
    blurb: "We write and publish a post about your product on our blog.",
    features: [
      "Written by us from your details",
      "Dofollow backlink to your site",
      "Stays up for good",
    ],
  },
  {
    id: "directories",
    name: "Directory submission",
    price: 149,
    unit: "one-time",
    blurb: "We submit your product to 50+ directories for you, by hand.",
    features: [
      "50+ directories, strongest first",
      "Listing copy written for you",
      "Report with every live link",
      "DR goes up, or your money back",
    ],
    badge: "DR guarantee",
  },
  {
    id: "social",
    name: "Founder social post",
    price: 40,
    unit: "one-time",
    blurb: "Our founder shares your product from their own profile.",
    features: [
      "A post written to get clicks",
      "Your link and screenshots",
      "Posted at the best time of day",
      "Link to the post when it's live",
    ],
  },
];

export const homeAds = growthServices.filter((s) => s.days);
export const HOME_AD_DAYS = homeAds.map((s) => s.days!);

export const growthServiceIds = growthServices.map((s) => s.id);
