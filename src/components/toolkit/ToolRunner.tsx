"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Copy,
  Download,
  Lightbulb,
  Loader2,
  Shuffle,
} from "lucide-react";
import type { ToolCategory } from "@/lib/tools";
import {
  numberIssue,
  type Engine,
  type Field,
  type Output,
  type Registry,
  type V,
} from "./types";

// Each group of tools loads only when one of its pages is opened
const loaders: Record<ToolCategory, () => Promise<{ engines: Registry }>> = {
  launch: () => import("./engines/launch"),
  copy: () => import("./engines/copy"),
  seo: () => import("./engines/seo"),
  calculators: () => import("./engines/calculators"),
  branding: () => import("./engines/branding"),
  developer: () => import("./engines/developer"),
};

function CopyButton({
  text,
  label = "Copy",
}: {
  text: string;
  label?: string;
}) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        } catch {
          // Copying can be blocked; the text is still on screen
        }
      }}
      className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:border-slate-300"
    >
      {done ? (
        <Check className="size-3.5 text-emerald-600" />
      ) : (
        <Copy className="size-3.5" />
      )}
      {done ? "Copied" : label}
    </button>
  );
}

const input =
  "w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100";

function FieldInput({
  f,
  value,
  onChange,
}: {
  f: Field;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = `f-${f.id}`;
  const issue = numberIssue(f, value);
  const label = (
    <label htmlFor={id} className="text-sm font-semibold text-slate-900">
      {f.label}
    </label>
  );
  if (f.type === "checkbox")
    return (
      <label className="flex items-center gap-2 text-sm font-medium text-slate-800">
        <input
          id={id}
          type="checkbox"
          checked={value === "1"}
          onChange={(e) => onChange(e.target.checked ? "1" : "")}
          className="size-4 accent-brand-500"
        />
        {f.label}
      </label>
    );
  return (
    <div>
      {label}
      <div className="relative mt-1.5">
        {f.prefix && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
            {f.prefix}
          </span>
        )}
        {f.type === "textarea" ? (
          <textarea
            id={id}
            rows={f.rows ?? 5}
            value={value}
            placeholder={f.placeholder}
            onChange={(e) => onChange(e.target.value)}
            className={`${input} resize-y py-2.5`}
          />
        ) : f.type === "select" ? (
          <select
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`${input} h-11`}
          >
            {f.options?.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        ) : f.type === "color" ? (
          <span className="flex gap-2">
            <input
              type="color"
              aria-label={`${f.label} picker`}
              value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#7c5cff"}
              onChange={(e) => onChange(e.target.value)}
              className="h-11 w-14 shrink-0 cursor-pointer rounded-xl border border-slate-200 bg-white p-1"
            />
            <input
              id={id}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className={`${input} h-11 font-mono`}
            />
          </span>
        ) : (
          <input
            id={id}
            type={f.type === "number" ? "text" : (f.type ?? "text")}
            inputMode={f.type === "number" ? "decimal" : undefined}
            aria-invalid={issue ? true : undefined}
            aria-describedby={issue ? `${id}-issue` : undefined}
            value={value}
            placeholder={f.placeholder}
            onChange={(e) => onChange(e.target.value)}
            className={`${input} h-11 ${f.prefix ? "pl-7" : ""} ${f.suffix ? "pr-14" : ""}`}
          />
        )}
        {f.suffix && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
            {f.suffix}
          </span>
        )}
      </div>
      {issue ? (
        <p
          id={`${id}-issue`}
          className="mt-1 text-xs font-medium text-rose-700"
        >
          {issue}
        </p>
      ) : (
        f.hint && <p className="mt-1 text-xs text-slate-500">{f.hint}</p>
      )}
    </div>
  );
}

// A text-on-color icon, drawn in the browser, with PNG downloads
function Favicon({ text, bg, fg, round }: NonNullable<Output["favicon"]>) {
  const ref = useRef<HTMLCanvasElement>(null);
  const draw = (c: HTMLCanvasElement, size: number) => {
    c.width = size;
    c.height = size;
    const g = c.getContext("2d");
    if (!g) return;
    g.clearRect(0, 0, size, size);
    g.fillStyle = bg;
    const r = round ? size / 2 : size * 0.22;
    g.beginPath();
    g.roundRect(0, 0, size, size, r);
    g.fill();
    g.fillStyle = fg;
    g.textAlign = "center";
    g.textBaseline = "middle";
    const t = text.slice(0, 2) || "A";
    g.font = `800 ${size * (t.length > 1 ? 0.46 : 0.6)}px -apple-system, "Segoe UI", Helvetica, Arial, sans-serif`;
    g.fillText(t, size / 2, size / 2 + size * 0.04);
  };
  useEffect(() => {
    if (ref.current) draw(ref.current, 256);
  });
  const save = (size: number) => {
    const c = document.createElement("canvas");
    draw(c, size);
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = size === 180 ? "apple-touch-icon.png" : `favicon-${size}.png`;
    a.click();
  };
  return (
    <div className="flex flex-wrap items-center gap-5">
      <canvas
        ref={ref}
        width={256}
        height={256}
        role="img"
        aria-label="Favicon preview"
        className="size-32 rounded-2xl bg-[conic-gradient(#e2e8f0_25%,#fff_0_50%,#e2e8f0_0_75%,#fff_0)] bg-[length:16px_16px]"
      />
      <div className="flex flex-wrap gap-2">
        {[16, 32, 48, 180, 192, 512].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => save(s)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-slate-300"
          >
            <Download className="size-3.5" />
            {s}×{s}
          </button>
        ))}
      </div>
    </div>
  );
}

function Results({ out }: { out: Output }) {
  if (out.error)
    return (
      <p
        role="alert"
        className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700"
      >
        {out.error}
      </p>
    );
  const tone = {
    good: "text-emerald-700",
    ok: "text-amber-700",
    bad: "text-rose-700",
  };
  return (
    <div className="space-y-4" aria-live="polite">
      {out.stats && out.stats.length > 0 && (
        <dl className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-3">
          {out.stats.map((s) => (
            <div
              key={s.label}
              className="min-w-0 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3"
            >
              <dt className="text-xs text-slate-500">{s.label}</dt>
              <dd
                className={`mt-0.5 break-words text-xl font-bold tabular-nums ${
                  s.tone ? tone[s.tone] : "text-slate-900"
                }`}
              >
                {s.value}
              </dd>
              {s.hint && (
                <dd className="mt-0.5 text-xs text-slate-500">{s.hint}</dd>
              )}
            </div>
          ))}
        </dl>
      )}

      {out.preview && (
        <div>
          {out.preview.label && (
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {out.preview.label}
            </p>
          )}
          <div
            style={out.preview.style}
            className="flex min-h-32 items-center justify-center rounded-2xl border border-slate-200 p-6 text-center text-lg font-semibold"
          >
            {out.preview.text}
          </div>
        </div>
      )}

      {out.favicon && <Favicon {...out.favicon} />}

      {out.swatches && (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-2">
          {out.swatches.map((s, i) => (
            <li
              key={`${s.hex}-${i}`}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <span className="block h-16" style={{ background: s.hex }} />
              <span className="flex items-center justify-between gap-1 px-2 py-1.5">
                <span className="min-w-0">
                  <span className="block font-mono text-xs font-semibold text-slate-900">
                    {s.hex}
                  </span>
                  {s.label && (
                    <span className="block truncate text-[11px] text-slate-500">
                      {s.label}
                    </span>
                  )}
                </span>
                <CopyButton text={s.hex} label="" />
              </span>
            </li>
          ))}
        </ul>
      )}

      {out.table && (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                {out.table.head.map((h) => (
                  <th key={h} scope="col" className="px-3 py-2 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {out.table.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td
                      key={j}
                      className="px-3 py-2 tabular-nums text-slate-700"
                    >
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {out.items && out.items.length > 0 && (
        <ul className="space-y-2">
          {out.items.map((it, i) => (
            <li
              key={`${i}-${it.text.slice(0, 20)}`}
              className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3"
            >
              <div className="min-w-0">
                {it.label && (
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {it.label}
                  </p>
                )}
                <p className="whitespace-pre-line break-words text-sm text-slate-800">
                  {it.text}
                </p>
              </div>
              <CopyButton text={it.text} />
            </li>
          ))}
        </ul>
      )}

      {out.code && (
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {out.code.label ?? "Result"}
            </p>
            <span className="flex gap-2">
              {out.code.download && (
                <button
                  type="button"
                  onClick={() => {
                    const blob = new Blob([out.code!.text], {
                      type: "text/plain",
                    });
                    const a = document.createElement("a");
                    a.href = URL.createObjectURL(blob);
                    a.download = out.code!.download!;
                    a.click();
                    URL.revokeObjectURL(a.href);
                  }}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:border-slate-300"
                >
                  <Download className="size-3.5" />
                  Download
                </button>
              )}
              <CopyButton text={out.code.text} />
            </span>
          </div>
          <pre className="max-h-[28rem] overflow-auto whitespace-pre-wrap break-words rounded-xl bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
            <code>{out.code.text}</code>
          </pre>
        </div>
      )}

      {out.notes && out.notes.length > 0 && (
        <ul className="space-y-1.5 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {out.notes.map((n) => (
            <li key={n} className="flex gap-2">
              <Lightbulb className="mt-0.5 size-4 shrink-0 text-amber-600" />
              <span>{n}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Runs one toolkit tool: its form on the left, live results on the right
export function ToolRunner({
  slug,
  category,
}: {
  slug: string;
  category: ToolCategory;
}) {
  const [engine, setEngine] = useState<Engine | null>(null);
  const [values, setValues] = useState<V>({});
  const [seed, setSeed] = useState(1);

  useEffect(() => {
    let live = true;
    loaders[category]().then(({ engines }) => {
      const e = engines[slug];
      if (!live || !e) return;
      setValues(Object.fromEntries(e.fields.map((f) => [f.id, f.value ?? ""])));
      setSeed(Math.floor(Math.random() * 1000) + 1);
      setEngine(e);
    });
    return () => {
      live = false;
    };
  }, [slug, category]);

  const out = useMemo(() => {
    if (!engine) return null;
    // Numbers that can't be used count as 0; the field shows why
    const usable = Object.fromEntries(
      engine.fields.map((f) => {
        const v = values[f.id] ?? "";
        return [f.id, numberIssue(f, v) ? "0" : v];
      }),
    );
    try {
      return engine.run(usable, seed);
    } catch {
      return {
        error:
          "Something in the input couldn't be read. Check it and try again.",
      };
    }
  }, [engine, values, seed]);

  if (!engine || !out)
    return (
      <div className="flex h-64 items-center justify-center rounded-3xl border border-slate-200 bg-white">
        <Loader2
          className="size-6 animate-spin text-brand-500"
          aria-label="Loading the tool"
        />
      </div>
    );

  const set = (id: string, v: string) => setValues((x) => ({ ...x, [id]: v }));
  const twoCol = engine.fields.some((f) => !f.wide && f.type !== "textarea");

  return (
    <div className="grid grid-cols-1 gap-5 rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-2">
      <form onSubmit={(e) => e.preventDefault()} className="min-w-0 space-y-4">
        <div
          className={`grid grid-cols-1 gap-4 ${twoCol ? "sm:grid-cols-2" : ""}`}
        >
          {engine.fields.map((f) => (
            <div
              key={f.id}
              className={f.wide || f.type === "textarea" ? "sm:col-span-2" : ""}
            >
              <FieldInput
                f={f}
                value={values[f.id] ?? ""}
                onChange={(v) => set(f.id, v)}
              />
            </div>
          ))}
        </div>
        {engine.shuffle && (
          <button
            type="button"
            onClick={() => setSeed((s) => s + 1)}
            className="btn-pop inline-flex h-10 items-center gap-1.5 rounded-xl bg-brand-500 px-4 text-sm font-semibold text-white hover:bg-brand-600"
          >
            <Shuffle className="size-4" />
            More ideas
          </button>
        )}
      </form>
      <div className="min-w-0">
        <Results out={out} />
      </div>
    </div>
  );
}
