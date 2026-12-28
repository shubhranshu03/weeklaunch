import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  /* config options here */
  poweredByHeader: false,
  // Browser protections for every page. Admin pages set their own, stricter
  // frame and referrer rules in src/proxy.ts.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        // No other site may show our pages inside its own
        source: "/((?!admin(?:/|$)).*)",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  // Cache Components hang on Cloudflare Workers (opennextjs-cloudflare#1318),
  // so data is cached with unstable_cache instead
  // People often type /login; the sign-in page is /signin
  async redirects() {
    return [
      { source: "/login", destination: "/signin", permanent: true },
      { source: "/log-in", destination: "/signin", permanent: true },
      { source: "/register", destination: "/signup", permanent: true },
      // Old blog posts that no longer exist: send their visitors and links
      // to the page that covers the same topic now
      {
        source: "/blog/free-product-hunt-alternatives-dofollow-backlinks",
        destination: "/alternatives/product-hunt",
        permanent: true,
      },
      {
        source: "/blog/where-to-launch-your-startup-2026",
        destination: "/blog/where-to-launch-your-startup",
        permanent: true,
      },
      {
        source: "/blog/devhunt-alternatives-where-to-launch-a-developer-tool",
        destination: "/blog/launch-platforms-dofollow-backlinks",
        permanent: true,
      },
      {
        source: "/blog/peerlist-launchpad-alternatives",
        destination: "/blog/where-to-promote-your-side-project",
        permanent: true,
      },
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
