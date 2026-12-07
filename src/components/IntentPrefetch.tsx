"use client";

import { useRouter } from "next/navigation";
import { PrefetchKind } from "next/dist/client/components/router-reducer/router-reducer-types";
import { useEffect } from "react";

// Starts loading a page as soon as someone shows they're about to open it:
// the mouse rests on a link, or a finger touches one. Every page is rendered
// on request, so this gives the server a head start of a few hundred
// milliseconds, often enough for the click to open the page instantly.
export function IntentPrefetch() {
  const router = useRouter();

  useEffect(() => {
    const done = new Set<string>();
    let timer: ReturnType<typeof setTimeout> | undefined;

    const target = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement)) return null;
      if (a.target === "_blank" || a.hasAttribute("download")) return null;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return null;
      // Admin and API routes, and links to the page we're on, aren't worth it
      if (/^\/(api|admin|media|_next)\b/.test(url.pathname)) return null;
      const href = url.pathname + url.search;
      if (href === location.pathname + location.search || done.has(href))
        return null;
      return href;
    };

    const go = (href: string) => {
      done.add(href);
      // "full" loads the whole page, data included, not only its outer frame
      router.prefetch(href, { kind: PrefetchKind.FULL });
    };

    // Mouse: wait a moment, so sweeping across the page doesn't load everything
    const onOver = (e: MouseEvent) => {
      const href = target(e);
      clearTimeout(timer);
      if (href) timer = setTimeout(() => go(href), 65);
    };
    // Touch and keyboard focus: the click follows quickly, start now
    const onNow = (e: Event) => {
      const href = target(e);
      if (href) go(href);
    };

    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("touchstart", onNow, { passive: true });
    document.addEventListener("focusin", onNow);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("touchstart", onNow);
      document.removeEventListener("focusin", onNow);
    };
  }, [router]);

  return null;
}
