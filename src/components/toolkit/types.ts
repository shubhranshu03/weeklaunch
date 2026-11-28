// What a toolkit tool is made of: input fields, and a function that turns
// their values into results. Everything runs in the visitor's browser.

export type V = Record<string, string>;

export type Field = {
  id: string;
  label: string;
  type?:
    | "number"
    | "text"
    | "textarea"
    | "select"
    | "color"
    | "datetime-local"
    | "checkbox";
  // Starting value
  value?: string;
  placeholder?: string;
  // [value, label]
  options?: [string, string][];
  prefix?: string;
  suffix?: string;
  hint?: string;
  rows?: number;
  // Takes the full width of the form
  wide?: boolean;
  step?: string;
  // Number fields: allow values below 0 (like a shrinking growth rate)
  negative?: boolean;
};

export type Stat = {
  label: string;
  value: string;
  hint?: string;
  tone?: "good" | "ok" | "bad";
};

export type Output = {
  stats?: Stat[];
  // Copyable results
  items?: { label?: string; text: string }[];
  code?: { text: string; label?: string; download?: string };
  table?: { head: string[]; rows: string[][] };
  swatches?: { hex: string; label?: string }[];
  preview?: { style: Record<string, string>; text?: string; label?: string };
  favicon?: { text: string; bg: string; fg: string; round: boolean };
  notes?: string[];
  error?: string;
};

export type Engine = {
  fields: Field[];
  run: (v: V, seed: number) => Output;
  // Shows a "More ideas" button that re-runs with a new seed
  shuffle?: boolean;
};

export type Registry = Record<string, Engine>;

// What's wrong with a number field's value, if anything
export function numberIssue(f: Field, value: string) {
  if (f.type !== "number" || !value.trim()) return "";
  const n = Number(value.replace(/[, ]/g, ""));
  if (!Number.isFinite(n)) return "Enter a number, like 1200";
  if (n < 0 && !f.negative) return "Can't be below 0";
  return "";
}

// ─── Helpers for engines ─────────────────────────────────────

export const num = (s: string | undefined) => {
  const n = Number(String(s ?? "").replace(/[, ]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

export const money = (n: number, digits = 2) =>
  `${n < 0 ? "-" : ""}$${Math.abs(n).toLocaleString("en-US", {
    minimumFractionDigits: Math.abs(n) >= 1000 ? 0 : digits,
    maximumFractionDigits: Math.abs(n) >= 1000 ? 0 : digits,
  })}`;

export const pct = (n: number, digits = 1) =>
  `${Number.isFinite(n) ? n.toFixed(digits).replace(/\.0+$/, "") : "0"}%`;

export const int = (n: number) =>
  Number.isFinite(n) ? Math.round(n).toLocaleString("en-US") : "0";

// A stable pseudo-random pick: the same seed gives the same ideas
export function pick<T>(list: readonly T[], seed: number, i = 0): T {
  const x = Math.sin(seed * 9301 + i * 49297 + 233) * 10000;
  return list[Math.floor((x - Math.floor(x)) * list.length)];
}

// Several different picks
export function pickMany<T>(list: readonly T[], n: number, seed: number) {
  const out: T[] = [];
  for (let i = 0; out.length < Math.min(n, list.length) && i < n * 20; i++) {
    const v = pick(list, seed, i);
    if (!out.includes(v)) out.push(v);
  }
  return out;
}

export const words = (s: string) =>
  s
    .trim()
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w));

export const sentences = (s: string) =>
  s
    .split(/(?<=[.!?])\s+|\n+/)
    .map((x) => x.trim())
    .filter((x) => /[\p{L}\p{N}]/u.test(x));

export const titleCase = (s: string) =>
  s.replace(/\b\p{L}/gu, (c) => c.toUpperCase());

export const lc = (s: string) => s.trim().toLowerCase();

// "the product" when a field is empty
export const or = (s: string | undefined, fallback: string) =>
  (s ?? "").trim() || fallback;

// Counts syllables in an English word (good enough for readability scores)
export function syllables(word: string) {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return 0;
  if (w.length <= 3) return 1;
  const groups = w
    .replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "")
    .replace(/^y/, "")
    .match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups?.length ?? 1);
}
