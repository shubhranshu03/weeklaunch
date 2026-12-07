"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// A thin bar across the top of the screen while the next page loads. The
// current page stays in view; when the bar finishes, the new page appears.
export function NavProgress() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const trickle = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const width = useRef(0);
  const active = useRef(false);

  const set = (w: number, opacity = 1) => {
    width.current = w;
    const el = bar.current;
    if (!el) return;
    el.style.width = `${w}%`;
    el.style.opacity = String(opacity);
  };

  // A link was clicked: start the bar and creep it toward the end
  useEffect(() => {
    const start = () => {
      if (active.current) return;
      active.current = true;
      const el = bar.current;
      if (el) el.style.transition = "none";
      set(0);
      requestAnimationFrame(() => {
        if (el) el.style.transition = "width 200ms ease, opacity 300ms ease";
        set(12);
      });
      clearInterval(trickle.current);
      trickle.current = setInterval(() => {
        // Slows down as it fills, never quite reaching the end on its own
        set(width.current + (90 - width.current) * 0.08);
      }, 200);
      // If the page never changes (an error, or the link was cancelled), give up
      setTimeout(() => {
        if (!active.current) return;
        active.current = false;
        clearInterval(trickle.current);
        set(100, 0);
      }, 15000);
    };

    const onClick = (e: MouseEvent) => {
      if (e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement)) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (/^\/(api|media|_next)\b/.test(url.pathname)) return;
      // Same page (or only its filters or a section of it): nothing to wait for
      if (url.pathname === location.pathname) return;
      start();
    };

    // Capture: Next's links cancel the click before it reaches the document
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearInterval(trickle.current);
    };
  }, []);

  // The new page is in place: fill the bar and fade it out
  useEffect(() => {
    if (!active.current) return;
    active.current = false;
    clearInterval(trickle.current);
    set(100);
    const t = setTimeout(() => set(100, 0), 200);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px]"
    >
      <div
        ref={bar}
        className="h-full bg-brand-500 shadow-[0_0_8px_var(--color-brand-400)]"
        style={{ width: 0, opacity: 0 }}
      />
    </div>
  );
}
