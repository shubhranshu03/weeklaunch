import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import d1NextTagCache from "@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache";

export default defineCloudflareConfig({
  // Cached data and pages live in R2
  incrementalCache: r2IncrementalCache,
  // revalidateTag("products") reaches every server through D1
  tagCache: d1NextTagCache,
});
