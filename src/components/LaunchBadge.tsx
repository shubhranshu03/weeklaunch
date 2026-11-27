"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

import {
  BADGE_HEIGHT,
  BADGE_WIDTH,
  badgeSrc,
  type BadgeTheme,
} from "@/lib/badge";

// The exact image makers embed, with its live upvote count
export function BadgePreview({
  slug,
  theme = "light",
}: {
  slug: string;
  theme?: BadgeTheme;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- the exact image makers embed
    <img
      src={badgeSrc(slug, theme, "")}
      alt="Featured on IndieShip"
      width={BADGE_WIDTH}
      height={BADGE_HEIGHT}
      className="max-w-full"
    />
  );
}

export function CopyCode({
  code,
  wrap = false,
}: {
  code: string;
  wrap?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="relative">
      <pre
        className={`rounded-xl bg-slate-900 p-4 pr-24 text-xs leading-relaxed text-slate-100 ${
          wrap
            ? "max-h-72 overflow-y-auto whitespace-pre-wrap break-words"
            : "overflow-x-auto"
        }`}
      >
        <code>{code}</code>
      </pre>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            // Clipboard can be blocked; the code is still selectable
          }
        }}
        className="btn-pop absolute right-3 top-3 flex h-8 items-center gap-1.5 rounded-lg bg-white px-2.5 text-xs font-bold text-slate-900"
      >
        {copied ? (
          <Check className="size-3.5 text-emerald-600" />
        ) : (
          <Copy className="size-3.5" />
        )}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
