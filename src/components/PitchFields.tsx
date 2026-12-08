"use client";

import { PITCH_MAX, type Pitch } from "@/lib/pitch";

const box =
  "h-20 w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100";

const questions: { key: keyof Pitch; label: string; placeholder: string }[] = [
  {
    key: "audience",
    label: "Who is it for?",
    placeholder: "Freelance designers who send a lot of invoices",
  },
  {
    key: "problem",
    label: "Problem",
    placeholder: "Chasing late payments by hand takes hours every month",
  },
  {
    key: "solution",
    label: "Solution",
    placeholder: "It sends polite reminders and takes payment in one click",
  },
];

// Three short answers shown on the product page: who the product is for, the
// problem it solves, and how it solves it
export function PitchFields({
  value,
  onChange,
}: {
  value: Pitch;
  onChange: (next: Pitch) => void;
}) {
  return (
    <div className="space-y-4">
      {questions.map((q) => (
        <label key={q.key} className="block">
          <span className="flex items-baseline justify-between gap-2">
            <span className="text-sm font-semibold text-slate-900">
              {q.label}{" "}
              <span className="font-normal text-slate-400">(optional)</span>
            </span>
            <span className="text-xs text-slate-400">
              {value[q.key].length}/{PITCH_MAX}
            </span>
          </span>
          <textarea
            className={`${box} mt-1.5`}
            value={value[q.key]}
            onChange={(e) => onChange({ ...value, [q.key]: e.target.value })}
            placeholder={q.placeholder}
            maxLength={PITCH_MAX}
          />
        </label>
      ))}
    </div>
  );
}
