"use client";

import { useEffect } from "react";

const send = (slug: string, kind: "view" | "click") => {
  try {
    const body = JSON.stringify({ slug, kind, referrer: document.referrer });
    if (!navigator.sendBeacon?.("/api/track", body))
      void fetch("/api/track", { method: "POST", body, keepalive: true });
  } catch {
    // Analytics never gets in the way
  }
};

// Pages already counted in this page load (effects can run twice in development)
const counted = new Set<string>();

// Counts one view of a product page, once per page load
export function TrackView({ slug }: { slug: string }) {
  useEffect(() => {
    const key = `${slug}:${location.href}`;
    if (counted.has(key)) return;
    counted.add(key);
    send(slug, "view");
  }, [slug]);
  return null;
}

// The "Visit website" link, which also counts the click
export function TrackedLink({
  slug,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { slug: string }) {
  return <a {...props} onClick={() => send(slug, "click")} />;
}
