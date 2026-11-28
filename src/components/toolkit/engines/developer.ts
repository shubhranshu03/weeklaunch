import { int, type Registry } from "../types";

// Small utilities. Everything runs in the browser; nothing is uploaded.

const toB64 = (s: string) => {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
};
const fromB64 = (s: string) => {
  const bin = atob(s.trim().replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
};

const rand = (n: number) => {
  const a = new Uint32Array(n);
  crypto.getRandomValues(a);
  return a;
};

export const engines: Registry = {
  "json-formatter": {
    fields: [
      {
        id: "json",
        label: "Your JSON",
        type: "textarea",
        rows: 10,
        value:
          '{"name":"IndieShip","tools":["word counter","mrr calculator"],"free":true}',
      },
      {
        id: "indent",
        label: "Indent",
        type: "select",
        value: "2",
        options: [
          ["2", "2 spaces"],
          ["4", "4 spaces"],
          ["tab", "Tabs"],
          ["min", "Minify"],
        ],
      },
    ],
    run: (v) => {
      try {
        const data = JSON.parse(v.json);
        const text =
          v.indent === "min"
            ? JSON.stringify(data)
            : JSON.stringify(
                data,
                null,
                v.indent === "tab" ? "\t" : Number(v.indent),
              );
        return {
          stats: [
            { label: "Valid JSON", value: "Yes", tone: "good" },
            {
              label: "Size",
              value: `${int(new TextEncoder().encode(text).length)} bytes`,
            },
          ],
          code: { text, label: "Formatted", download: "data.json" },
        };
      } catch (e) {
        return {
          stats: [{ label: "Valid JSON", value: "No", tone: "bad" }],
          notes: [
            `Error: ${(e as Error).message}`,
            "Common causes: a trailing comma, single quotes instead of double quotes, or keys without quotes.",
          ],
        };
      }
    },
  },

  "base64-encoder": {
    fields: [
      {
        id: "mode",
        label: "Mode",
        type: "select",
        value: "encode",
        options: [
          ["encode", "Encode text to Base64"],
          ["decode", "Decode Base64 to text"],
        ],
      },
      {
        id: "url",
        label: "URL-safe (- and _ instead of + and /)",
        type: "checkbox",
        value: "",
      },
      {
        id: "text",
        label: "Input",
        type: "textarea",
        rows: 8,
        value: "Hello, IndieShip! 👋",
      },
    ],
    run: (v) => {
      try {
        if (v.mode === "decode")
          return { code: { text: fromB64(v.text), label: "Decoded text" } };
        let out = toB64(v.text);
        if (v.url === "1")
          out = out.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
        return { code: { text: out, label: "Base64" } };
      } catch {
        return { error: "That isn't valid Base64." };
      }
    },
  },

  "url-encoder": {
    fields: [
      {
        id: "mode",
        label: "Mode",
        type: "select",
        value: "encode",
        options: [
          ["encode", "Encode"],
          ["decode", "Decode"],
        ],
      },
      {
        id: "part",
        label: "Encode as",
        type: "select",
        value: "component",
        options: [
          ["component", "A part of a URL (query value)"],
          ["full", "A full URL"],
        ],
      },
      {
        id: "text",
        label: "Input",
        type: "textarea",
        rows: 6,
        value: "launch day & awards = 100% free?",
      },
    ],
    run: (v) => {
      try {
        const out =
          v.mode === "decode"
            ? decodeURIComponent(v.text.replace(/\+/g, " "))
            : v.part === "full"
              ? encodeURI(v.text)
              : encodeURIComponent(v.text);
        return {
          code: {
            text: out,
            label: v.mode === "decode" ? "Decoded" : "Encoded",
          },
        };
      } catch {
        return {
          error: "That text has a broken % code, so it can't be decoded.",
        };
      }
    },
  },

  "uuid-generator": {
    shuffle: true,
    fields: [
      { id: "count", label: "How many", type: "number", value: "5" },
      { id: "upper", label: "Uppercase", type: "checkbox", value: "" },
      { id: "dashes", label: "Without dashes", type: "checkbox", value: "" },
    ],
    run: (v) => {
      const n = Math.min(500, Math.max(1, Number(v.count) || 1));
      const list = Array.from({ length: n }, () => {
        let id: string = crypto.randomUUID();
        if (v.dashes === "1") id = id.replace(/-/g, "");
        return v.upper === "1" ? id.toUpperCase() : id;
      });
      return {
        code: {
          text: list.join("\n"),
          label: `${n} UUID v4`,
          download: "uuids.txt",
        },
      };
    },
  },

  "password-generator": {
    shuffle: true,
    fields: [
      { id: "length", label: "Length", type: "number", value: "20" },
      { id: "upper", label: "Uppercase letters", type: "checkbox", value: "1" },
      { id: "digits", label: "Numbers", type: "checkbox", value: "1" },
      { id: "symbols", label: "Symbols", type: "checkbox", value: "1" },
      {
        id: "similar",
        label: "Avoid look-alikes (0 O l 1)",
        type: "checkbox",
        value: "1",
      },
    ],
    run: (v) => {
      const len = Math.min(128, Math.max(8, Number(v.length) || 20));
      let set = "abcdefghijklmnopqrstuvwxyz";
      if (v.upper === "1") set += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      if (v.digits === "1") set += "0123456789";
      if (v.symbols === "1") set += "!@#$%^&*()-_=+[]{};:,.?";
      if (v.similar === "1") set = set.replace(/[0Ol1I]/g, "");
      const make = () =>
        Array.from(rand(len), (x) => set[x % set.length]).join("");
      const bits = Math.round(len * Math.log2(set.length));
      const asked = Number(v.length) || 20;
      const note =
        asked < 8
          ? "Passwords here are at least 8 characters, so these are 8 long."
          : asked > 128
            ? "Passwords here are at most 128 characters, so these are 128 long."
            : null;
      return {
        items: Array.from({ length: 5 }, () => ({ text: make() })),
        stats: [
          {
            label: "Strength",
            value: `${bits} bits`,
            tone: bits >= 80 ? "good" : bits >= 60 ? "ok" : "bad",
            hint:
              bits >= 80
                ? "Very strong"
                : bits >= 60
                  ? "Strong"
                  : "Make it longer",
          },
        ],
        notes: [
          ...(note ? [note] : []),
          "Made in your browser with a secure random generator; nothing is sent anywhere. Store passwords in a password manager.",
        ],
      };
    },
  },

  "timestamp-converter": {
    fields: [
      {
        id: "input",
        label: "Unix timestamp or date",
        value: String(Math.floor(Date.now() / 1000)),
        hint: "Seconds, milliseconds, or a date like 2026-11-27 14:30",
        wide: true,
      },
    ],
    run: (v) => {
      const s = v.input.trim();
      let d: Date;
      if (/^-?\d+$/.test(s))
        d = new Date(s.length > 11 ? Number(s) : Number(s) * 1000);
      else d = new Date(s);
      if (Number.isNaN(d.getTime()))
        return {
          error:
            "Enter a number like 1795700000 or a date like 2026-11-27 14:30.",
        };
      return {
        items: [
          {
            label: "Unix (seconds)",
            text: String(Math.floor(d.getTime() / 1000)),
          },
          { label: "Unix (milliseconds)", text: String(d.getTime()) },
          { label: "ISO 8601 (UTC)", text: d.toISOString() },
          {
            label: "Your time zone",
            text: d.toLocaleString("en-US", {
              dateStyle: "full",
              timeStyle: "long",
            }),
          },
          {
            label: "UTC",
            text: d.toLocaleString("en-US", {
              dateStyle: "full",
              timeStyle: "long",
              timeZone: "UTC",
            }),
          },
        ],
      };
    },
  },
};
