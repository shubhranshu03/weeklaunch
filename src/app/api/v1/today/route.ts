import { dayStart } from "@/lib/days";
import { getHomeFeed } from "@/lib/feed";
import { apiJson, publicProduct } from "@/lib/publicApi";

// Reads the database (Cloudflare D1), which only exists while serving a
// request; the data itself is cached (see src/lib/products.ts)
export const dynamic = "force-dynamic";

// GET /api/v1/today: today's launches and the top of the day, week and month
export async function GET() {
  const feed = await getHomeFeed();
  return apiJson({
    date: dayStart(feed.today).toISOString().slice(0, 10),
    launches: feed.launches.filter((p) => !p.sample).map(publicProduct),
    top: feed.top.map((s) => ({
      period: s.title,
      products: s.products.filter((p) => !p.sample).map(publicProduct),
    })),
  });
}
