// Copies every WeekLaunch table from Supabase (Postgres) into a SQL file for
// Cloudflare D1. Reads only; Supabase is not changed. Run from the project root:
//
//   node --env-file=.env.local scripts/cloudflare/export-supabase.mjs
//   npx wrangler d1 execute weeklaunch --local  --file d1/export/data.sql
//   node scripts/cloudflare/upload-media.mjs --local
//
// (use --remote instead of --local for the real Cloudflare database and bucket)
//
// Images in Supabase storage are downloaded to d1/export/media/ and their
// addresses in the data become /media/<user id>/<file>, served from R2.
// The files hold real user data, so d1/export/ is ignored by git.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) throw new Error("Needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY");
const supabase = createClient(url, key, { auth: { persistSession: false } });

// In link order, so every row's parent is already there
const tables = [
  "profiles",
  "products",
  "upvotes",
  "comments",
  "payments",
  "directory_orders",
  "contact_messages",
  "sidebar_ads",
];

async function all(table) {
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase
      .from(table)
      .select("*")
      .range(from, from + 999);
    if (error) throw new Error(`${table}: ${error.message}`);
    rows.push(...data);
    if (data.length < 1000) return rows;
  }
}

const literal = (v) => {
  if (v === null || v === undefined) return "NULL";
  if (typeof v === "boolean") return v ? "1" : "0";
  if (typeof v === "number") return String(v);
  if (typeof v === "object") v = JSON.stringify(v);
  return `'${String(v).replaceAll("'", "''")}'`;
};

// Postgres times come as "2026-11-24T10:00:00.123+00:00"; D1 uses "...Z"
const time = (v) =>
  typeof v === "string" && /^\d{4}-\d\d-\d\dT[\d:.]+\+00:00$/.test(v)
    ? new Date(v).toISOString()
    : v;

// Supabase storage addresses become this site's /media/ addresses
const storagePrefix = `${url}/storage/v1/object/public/media/`;
const images = new Set();
const moveUrls = (v) => {
  if (typeof v === "string" && v.startsWith(storagePrefix)) {
    const key = v.slice(storagePrefix.length).split("?")[0];
    images.add(key);
    return `/media/${key}`;
  }
  if (Array.isArray(v)) return v.map(moveUrls);
  return v;
};

const lines = ["PRAGMA defer_foreign_keys = true;"];
const counts = {};
let products = [];
for (const table of tables) {
  const rows = await all(table);
  counts[table] = rows.length;
  if (table === "products") products = rows;
  for (const row of rows) {
    const cols = Object.keys(row);
    lines.push(
      `INSERT INTO ${table} (${cols.map((c) => `"${c}"`).join(", ")}) VALUES (${cols
        .map((c) => literal(time(moveUrls(row[c]))))
        .join(", ")});`,
    );
  }
}
// Copying votes and comments ran the counters again; put the real numbers back
for (const p of products)
  lines.push(
    `UPDATE products SET upvotes_count = ${p.upvotes_count}, comments_count = ${p.comments_count} WHERE id = ${literal(p.id)};`,
  );

mkdirSync("d1/export", { recursive: true });
writeFileSync("d1/export/data.sql", lines.join("\n") + "\n");

// Download every image the data uses
const manifest = [];
for (const key of images) {
  if (key.includes("..")) continue;
  const { data, error } = await supabase.storage.from("media").download(key);
  if (error) {
    console.warn(`Skipped missing image ${key}: ${error.message}`);
    continue;
  }
  const file = `d1/export/media/${key}`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, Buffer.from(await data.arrayBuffer()));
  manifest.push({ key, file, type: data.type || "application/octet-stream" });
}
writeFileSync("d1/export/media.json", JSON.stringify(manifest, null, 1));
console.log(`Downloaded ${manifest.length} of ${images.size} images to d1/export/media/`);
console.log(
  "Wrote d1/export/data.sql:",
  Object.entries(counts)
    .map(([t, n]) => `${t} ${n}`)
    .join(", "),
);
