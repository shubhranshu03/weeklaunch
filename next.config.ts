import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  /* config options here */
  // Cache Components hang on Cloudflare Workers (opennextjs-cloudflare#1318),
  // so data is cached with unstable_cache instead
  // People often type /login; the sign-in page is /signin
  async redirects() {
    return [
      { source: "/login", destination: "/signin", permanent: true },
      { source: "/log-in", destination: "/signin", permanent: true },
      { source: "/register", destination: "/signup", permanent: true },
    ];
  },
  experimental: {
    // Keep pages the browser already loaded (or prefetched on hover) for a
    // short while, so going back and forth is instant. Votes and new launches
    // still show within a minute; actions like upvoting refresh right away.
    staleTimes: { dynamic: 30, static: 60 },
  },
  images: {
    // Illustrated placeholder avatars for sample reviews
    remotePatterns: [{ protocol: "https", hostname: "api.dicebear.com" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

// `next dev` gets the same Cloudflare bindings (local D1 and R2) as the worker
initOpenNextCloudflareForDev();
