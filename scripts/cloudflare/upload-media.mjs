// Puts the images downloaded by export-supabase.mjs into the R2 bucket.
//   node scripts/cloudflare/upload-media.mjs --local    (local test bucket)
//   node scripts/cloudflare/upload-media.mjs --remote   (real Cloudflare bucket)
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const where = process.argv.includes("--remote") ? "--remote" : "--local";
const manifest = JSON.parse(readFileSync("d1/export/media.json", "utf8"));
for (const { key, file, type } of manifest) {
  execFileSync(
    "npx",
    [
      "wrangler", "r2", "object", "put", `weeklaunch-media/${key}`,
      "--file", file, "--content-type", type,
      "--cache-control", "public, max-age=31536000, immutable", where,
    ],
    { stdio: "ignore" },
  );
}
console.log(`Uploaded ${manifest.length} images (${where.slice(2)})`);
