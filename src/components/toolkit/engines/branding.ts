import { lc, pickMany, type Registry } from "../types";

// ─── Color helpers ───────────────────────────────────────────

type RGB = [number, number, number];

function hexToRgb(hex: string): RGB | null {
  let h = hex.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(h)) h = [...h].map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
}

const toHex = ([r, g, b]: RGB) =>
  `#${[r, g, b]
    .map((x) =>
      Math.round(Math.max(0, Math.min(255, x)))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;

function rgbToHsl([r, g, b]: RGB): RGB {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l * 100];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h =
    max === r
      ? (g - b) / d + (g < b ? 6 : 0)
      : max === g
        ? (b - r) / d + 2
        : (r - g) / d + 4;
  return [h * 60, s * 100, l * 100];
}

function hslToRgb([h, s, l]: RGB): RGB {
  h = ((h % 360) + 360) % 360;
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) =>
    l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0) * 255, f(8) * 255, f(4) * 255];
}

const hsl = (h: number, s: number, l: number) =>
  toHex(hslToRgb([h, s, Math.max(0, Math.min(100, l))]));

function luminance([r, g, b]: RGB) {
  const c = [r, g, b].map((x) => {
    const v = x / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

const contrast = (a: RGB, b: RGB) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// ─── Naming helpers ──────────────────────────────────────────

const clean = (s: string) =>
  lc(s)
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1);

const vowels = /[aeiouy]/;

export const engines: Registry = {
  "domain-name-generator": {
    shuffle: true,
    fields: [
      {
        id: "words",
        label: "Keywords",
        value: "form tidy",
        hint: "One to three words about your product",
      },
      {
        id: "tld",
        label: "Ending",
        type: "select",
        value: "com",
        options: [
          ["com", ".com"],
          ["io", ".io"],
          ["app", ".app"],
          ["co", ".co"],
          ["dev", ".dev"],
          ["ai", ".ai"],
        ],
      },
    ],
    run: (v, seed) => {
      const k = clean(v.words);
      if (!k.length) return { error: "Type one or two keywords." };
      const [a, b = a] = k;
      const pre = ["get", "try", "use", "go", "my", "hey", "the", "join"];
      const suf = [
        "app",
        "hq",
        "ly",
        "ify",
        "hub",
        "kit",
        "lab",
        "base",
        "flow",
        "io",
      ];
      const ideas = new Set<string>([
        `${a}${b === a ? "" : b}`,
        `${b}${a === b ? "" : a}`,
        ...pre.map((p) => `${p}${a}`),
        ...suf.map((s) => `${a}${s}`),
        ...suf.map((s) => `${b}${s}`),
        `${a.slice(0, Math.max(3, a.length - 1))}${b.slice(-3)}`,
      ]);
      const list = pickMany(
        [...ideas].filter((x) => x.length <= 16),
        12,
        seed,
      );
      return {
        table: {
          head: ["Domain", "Length"],
          rows: list.map((x) => [`${x}.${v.tld}`, `${x.length} letters`]),
        },
        notes: [
          "Check each one at your domain registrar. Shorter, easy-to-spell names are easier to remember and share.",
        ],
      };
    },
  },

  "app-name-generator": {
    shuffle: true,
    fields: [
      {
        id: "words",
        label: "What your app is about",
        value: "budget money save",
      },
      {
        id: "style",
        label: "Style",
        type: "select",
        value: "mix",
        options: [
          ["mix", "Mix of styles"],
          ["compound", "Two words joined"],
          ["short", "Short and punchy"],
          ["friendly", "Friendly"],
        ],
      },
    ],
    run: (v, seed) => {
      const k = clean(v.words);
      if (!k.length) return { error: "Describe your app in a few words." };
      const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
      const extras = [
        "ly",
        "ify",
        "o",
        "io",
        "zy",
        "able",
        "sy",
        "er",
        "ster",
        "a",
      ];
      const pairs = [
        "Nest",
        "Pilot",
        "Mate",
        "Spark",
        "Bee",
        "Fox",
        "Leaf",
        "Wave",
        "Dash",
        "Loop",
        "Pal",
        "Buddy",
        "Owl",
        "Cloud",
        "Stack",
      ];
      const out = new Set<string>();
      for (const w of k) {
        const stem = vowels.test(w.slice(-1)) ? w.slice(0, -1) : w;
        if (v.style !== "compound" && v.style !== "friendly")
          extras.forEach((e) => out.add(cap(stem + e)));
        if (v.style !== "short") pairs.forEach((p) => out.add(cap(w) + p));
        if (v.style !== "compound") out.add(cap(w.slice(0, 4)));
      }
      if (k.length > 1 && v.style !== "short") out.add(cap(k[0]) + cap(k[1]));
      return {
        items: pickMany([...out], 12, seed).map((t) => ({ text: t })),
        notes: [
          "Say each name out loud and imagine telling a friend. If you have to spell it, keep looking.",
        ],
      };
    },
  },

  "brand-name-checker": {
    fields: [{ id: "name", label: "Name idea", value: "Tidyform", wide: true }],
    run: (v) => {
      const n = v.name.trim();
      const w = n.toLowerCase().replace(/[^a-z]/g, "");
      if (!w) return { error: "Type a name." };
      const runs = w.match(/[^aeiouy]{4,}/g);
      const checks: [boolean, string][] = [
        [
          w.length >= 4 && w.length <= 10,
          `${w.length} letters (4–10 is easiest to remember)`,
        ],
        [!/\d/.test(n), "No numbers (people won't know if it's 4 or four)"],
        [!/-/.test(n), "No hyphens"],
        [
          !runs,
          runs ? `Hard-to-say letters: "${runs[0]}"` : "Easy to pronounce",
        ],
        [!/(.)\1\1/.test(w), "No triple letters"],
        [/^[a-z]/.test(w), "Starts with a letter"],
        [!/^(the|my)/.test(w), 'Doesn\'t start with "the" or "my"'],
      ];
      const score = Math.round(
        (checks.filter((c) => c[0]).length / checks.length) * 100,
      );
      return {
        stats: [
          {
            label: "Name score",
            value: `${score}/100`,
            tone: score >= 85 ? "good" : score >= 60 ? "ok" : "bad",
          },
        ],
        items: checks.map(([ok, t]) => ({ text: `${ok ? "✓" : "✗"} ${t}` })),
        table: {
          head: ["Check this domain", ""],
          rows: ["com", "io", "app", "co"].map((t) => [
            `${w}.${t}`,
            "Search at your registrar",
          ]),
        },
        notes: [
          "Also search your country's trademark database and the app stores before you commit.",
        ],
      };
    },
  },

  "color-palette-generator": {
    shuffle: true,
    fields: [
      { id: "base", label: "Brand color", type: "color", value: "#7c5cff" },
      {
        id: "scheme",
        label: "Scheme",
        type: "select",
        value: "analogous",
        options: [
          ["analogous", "Analogous (calm)"],
          ["complementary", "Complementary (bold)"],
          ["triadic", "Triadic (playful)"],
          ["mono", "Shades of one color"],
        ],
      },
    ],
    run: (v, seed) => {
      const rgb = hexToRgb(v.base);
      if (!rgb) return { error: "Enter a color like #7c5cff." };
      const [h, s, l] = rgbToHsl(rgb);
      const jitter = (seed % 5) * 4 - 8;
      const hues =
        v.scheme === "complementary"
          ? [h, h + 180, h + 150, h + 210]
          : v.scheme === "triadic"
            ? [h, h + 120, h + 240, h + 60]
            : v.scheme === "mono"
              ? [h, h, h, h]
              : [h, h + 30, h - 30, h + 60];
      const palette = [
        { hex: toHex(rgb), label: "Primary" },
        ...hues
          .slice(1)
          .map((x, i) => ({
            hex: hsl(
              x + jitter,
              Math.min(90, s),
              v.scheme === "mono" ? 20 + i * 25 : l,
            ),
            label: ["Secondary", "Accent", "Highlight"][i],
          })),
        { hex: hsl(h, Math.min(20, s), 97), label: "Background" },
      ];
      const shades = [95, 85, 70, 55, 45, 35, 25, 15].map((L, i) => ({
        hex: hsl(h, s, L),
        label: `${[50, 100, 200, 400, 500, 600, 700, 900][i]}`,
      }));
      return {
        swatches: [...palette, ...shades],
        code: {
          label: "CSS variables",
          text: [
            ":root {",
            ...palette.map((p) => `  --${p.label.toLowerCase()}: ${p.hex};`),
            ...shades.map((p) => `  --brand-${p.label}: ${p.hex};`),
            "}",
          ].join("\n"),
        },
      };
    },
  },

  "color-contrast-checker": {
    fields: [
      { id: "fg", label: "Text color", type: "color", value: "#ffffff" },
      { id: "bg", label: "Background color", type: "color", value: "#7c5cff" },
    ],
    run: (v) => {
      const fg = hexToRgb(v.fg);
      const bg = hexToRgb(v.bg);
      if (!fg || !bg)
        return { error: "Enter two colors like #ffffff and #7c5cff." };
      const r = contrast(fg, bg);
      const pass = (min: number) => (r >= min ? "Pass" : "Fail");
      return {
        stats: [
          {
            label: "Contrast ratio",
            value: `${r.toFixed(2)} : 1`,
            tone: r >= 4.5 ? "good" : r >= 3 ? "ok" : "bad",
          },
          {
            label: "Normal text (AA)",
            value: pass(4.5),
            tone: r >= 4.5 ? "good" : "bad",
            hint: "Needs 4.5:1",
          },
          {
            label: "Large text (AA)",
            value: pass(3),
            tone: r >= 3 ? "good" : "bad",
            hint: "Needs 3:1",
          },
          {
            label: "Normal text (AAA)",
            value: pass(7),
            tone: r >= 7 ? "good" : "bad",
            hint: "Needs 7:1",
          },
        ],
        preview: {
          label: "Preview",
          style: { background: toHex(bg), color: toHex(fg) },
          text: "The quick brown fox jumps over the lazy dog",
        },
      };
    },
  },

  "favicon-generator": {
    fields: [
      { id: "text", label: "Letters (1 or 2)", value: "Ti" },
      { id: "bg", label: "Background", type: "color", value: "#7c5cff" },
      { id: "fg", label: "Letter color", type: "color", value: "#ffffff" },
      { id: "round", label: "Round shape", type: "checkbox", value: "" },
    ],
    run: (v) => ({
      favicon: {
        text: v.text.trim().slice(0, 2) || "A",
        bg: hexToRgb(v.bg) ? v.bg : "#7c5cff",
        fg: hexToRgb(v.fg) ? v.fg : "#ffffff",
        round: v.round === "1",
      },
      code: {
        label: "Add to your page's <head>",
        text: '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">\n<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png">\n<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">',
      },
    }),
  },

  "css-gradient-generator": {
    fields: [
      { id: "a", label: "Start color", type: "color", value: "#7c5cff" },
      { id: "b", label: "End color", type: "color", value: "#4f46e5" },
      {
        id: "type",
        label: "Type",
        type: "select",
        value: "linear",
        options: [
          ["linear", "Linear"],
          ["radial", "Radial"],
        ],
      },
      {
        id: "angle",
        label: "Angle",
        type: "number",
        value: "135",
        suffix: "deg",
      },
    ],
    run: (v) => {
      const a = hexToRgb(v.a) ? v.a : "#7c5cff";
      const b = hexToRgb(v.b) ? v.b : "#4f46e5";
      const css =
        v.type === "radial"
          ? `radial-gradient(circle, ${a} 0%, ${b} 100%)`
          : `linear-gradient(${Number(v.angle) || 0}deg, ${a} 0%, ${b} 100%)`;
      return {
        preview: {
          label: "Preview",
          style: { background: css, color: "#fff" },
          text: "",
        },
        code: { label: "CSS", text: `background: ${a};\nbackground: ${css};` },
      };
    },
  },

  "hex-rgb-converter": {
    fields: [
      {
        id: "color",
        label: "Color (hex, rgb() or hsl())",
        value: "#7c5cff",
        wide: true,
      },
    ],
    run: (v) => {
      const s = v.color.trim();
      let rgb = hexToRgb(s);
      const m = s.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
      const n = s.match(/hsla?\(\s*([\d.]+)[,\s]+([\d.]+)%?[,\s]+([\d.]+)%?/i);
      if (!rgb && m) rgb = [Number(m[1]), Number(m[2]), Number(m[3])];
      if (!rgb && n) rgb = hslToRgb([Number(n[1]), Number(n[2]), Number(n[3])]);
      if (!rgb)
        return {
          error:
            "Enter a color like #7c5cff, rgb(124, 92, 255) or hsl(252, 100%, 68%).",
        };
      const [h, sat, l] = rgbToHsl(rgb);
      const r = rgb.map(Math.round);
      return {
        swatches: [{ hex: toHex(rgb), label: "Your color" }],
        items: [
          { label: "HEX", text: toHex(rgb) },
          { label: "RGB", text: `rgb(${r.join(", ")})` },
          {
            label: "HSL",
            text: `hsl(${Math.round(h)}, ${Math.round(sat)}%, ${Math.round(l)}%)`,
          },
          {
            label: "Best text color on it",
            text:
              contrast(rgb, [255, 255, 255]) >= contrast(rgb, [0, 0, 0])
                ? "#ffffff (white)"
                : "#000000 (black)",
          },
        ],
      };
    },
  },
};
