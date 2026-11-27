import { isBot, recordEvent, sourceOf, type EventKind } from "@/lib/analytics";
import { pingTodaysLaunches } from "@/lib/indexnow";
import { getProduct } from "@/lib/products";

// Counts a product page view or a click to the maker's website (sent by the
// browser with navigator.sendBeacon). Always answers 204: tracking never
// gets in a visitor's way.
export async function POST(request: Request) {
  const done = new Response(null, { status: 204 });
  // The first visit of a launch day sends that day's launches to IndexNow
  pingTodaysLaunches();
  if (isBot(request.headers.get("user-agent"))) return done;
  let body: { slug?: unknown; kind?: unknown; referrer?: unknown };
  try {
    body = JSON.parse(await request.text());
  } catch {
    return done;
  }
  const kind =
    body.kind === "click" ? "click" : body.kind === "view" ? "view" : null;
  const slug = typeof body.slug === "string" ? body.slug.slice(0, 80) : "";
  if (!kind || !slug) return done;
  const product = await getProduct(slug);
  if (!product || product.sample) return done;
  const host = new URL(request.url).hostname;
  const referrer = typeof body.referrer === "string" ? body.referrer : null;
  await recordEvent(product.id, kind as EventKind, sourceOf(referrer, host));
  return done;
}
