"use client";

import { useState, useTransition } from "react";
import { Check, Copy, Loader2, Sparkles } from "lucide-react";
import { draftLaunchCopy, type LaunchCopy } from "@/lib/actions/assistant";

function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {
          // Copying can be blocked; the text is still on screen
        }
      }}
      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
    >
      {done ? (
        <Check className="size-3.5 text-emerald-600" />
      ) : (
        <Copy className="size-3.5" />
      )}
      {done ? "Copied" : "Copy"}
    </button>
  );
}

// "Write it with AI": taglines and a description to pick from, plus launch posts
export function AiAssistant({
  details,
  onTagline,
  onDescription,
}: {
  details: {
    name: string;
    website: string;
    tagline: string;
    description: string;
    categories: string[];
  };
  onTagline: (t: string) => void;
  onDescription: (d: string) => void;
}) {
  const [copy, setCopy] = useState<LaunchCopy | null>(null);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  const run = () => {
    setError("");
    start(async () => {
      const res = await draftLaunchCopy(details);
      if (res.ok) setCopy(res.copy);
      else setError(res.error);
    });
  };

  return (
    <div className="rounded-xl border border-brand-300/60 bg-brand-500/5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span>
          <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
            <Sparkles className="size-4 text-brand-600" />
            AI launch assistant
          </span>
          <span className="block text-xs text-slate-500">
            Taglines, a description and launch posts, written from your details.
            Check them before you use them.
          </span>
        </span>
        <button
          type="button"
          onClick={run}
          disabled={pending}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-3 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-70"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {pending ? "Writing…" : copy ? "Write again" : "Write it with AI"}
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-rose-700">
          {error}
        </p>
      )}

      {copy && (
        <div className="mt-4 space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Taglines
            </p>
            <ul className="mt-1.5 space-y-1.5">
              {copy.taglines.map((t) => (
                <li key={t}>
                  <button
                    type="button"
                    onClick={() => onTagline(t.slice(0, 60))}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-sm text-slate-800 hover:border-brand-400"
                  >
                    {t}
                    <span className="ml-2 text-xs font-semibold text-brand-700">
                      Use
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Description
            </p>
            <p className="mt-1.5 whitespace-pre-line rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800">
              {copy.description}
            </p>
            <button
              type="button"
              onClick={() => onDescription(copy.description.slice(0, 1000))}
              className="mt-1.5 text-xs font-semibold text-brand-700 hover:underline"
            >
              Use this description
            </button>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Launch posts
            </p>
            <div className="mt-1.5 space-y-2">
              {(
                [
                  ["X", copy.posts.x],
                  ["LinkedIn", copy.posts.linkedin],
                  ["Reddit", copy.posts.reddit],
                ] as const
              ).map(([where, text]) => (
                <div
                  key={where}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-700">
                      {where}
                    </span>
                    <CopyButton text={text} />
                  </div>
                  <p className="mt-1 whitespace-pre-line text-sm text-slate-800">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
