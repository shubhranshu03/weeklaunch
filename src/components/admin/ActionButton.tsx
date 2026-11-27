"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";

type Result = { ok: true } | { ok: false; error: string };

// An admin button that runs one server action, optionally after a confirm
// question, then refreshes the page
export function ActionButton({
  action,
  children,
  confirm: question,
  tone = "plain",
}: {
  action: () => Promise<Result>;
  children: React.ReactNode;
  confirm?: string;
  tone?: "plain" | "danger" | "primary";
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const tones = {
    plain:
      "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900",
    danger: "border border-rose-200 bg-white text-rose-700 hover:bg-rose-50",
    primary: "bg-slate-900 text-white hover:bg-slate-700",
  };
  return (
    <span className="inline-flex flex-col items-end gap-1">
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          if (question && !window.confirm(question)) return;
          setError("");
          start(async () => {
            const res = await action();
            if (res.ok) router.refresh();
            else setError(res.error);
          });
        }}
        className={`flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold disabled:opacity-60 ${tones[tone]}`}
      >
        {pending && <Loader2 className="size-3.5 animate-spin" />}
        {children}
      </button>
      {error && (
        <span
          role="alert"
          className="max-w-56 text-right text-xs text-rose-700"
        >
          {error}
        </span>
      )}
    </span>
  );
}
