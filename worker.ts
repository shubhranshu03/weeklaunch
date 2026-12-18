// The site's Cloudflare Worker: the Next.js app built by OpenNext, plus a schedule.
// wrangler.jsonc points here; `opennextjs-cloudflare build` makes .open-next/worker.js first.
// @ts-ignore: built by `opennextjs-cloudflare build`, not present before
import handler from "./.open-next/worker.js";

type Env = Record<string, unknown>;
type Ctx = { waitUntil(p: Promise<unknown>): void };

export default {
  fetch: handler.fetch,

  // Every 15 minutes (triggers.crons in wrangler.jsonc): approve waiting free
  // launches and pick up badges, so nobody has to do it in the admin
  async scheduled(_event: unknown, env: Env, ctx: Ctx) {
    ctx.waitUntil(
      handler
        .fetch(new Request("https://indieship.app/api/cron"), env, ctx)
        .then(async (r: Response) => console.log("auto review", r.status, await r.text())),
    );
  },
};

// @ts-ignore: built by `opennextjs-cloudflare build`
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";
