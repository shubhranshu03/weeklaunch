import { runAutoReview } from "@/lib/autoReview";
import { runFirstUpvoteOffers, runWaitOffers } from "@/lib/launchOffers";
import { runUpgradeOffers } from "@/lib/upgradeOffers";

// Called every 15 minutes by the worker's scheduled handler (see worker.ts).
// Cloudflare adds cf-connecting-ip to every request from the internet, and nobody
// can remove it, so a request without it can only come from inside the worker.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (request.headers.has("cf-connecting-ip"))
    return new Response("Not found", { status: 404 });
  const review = await runAutoReview();
  // The day before a free launch: offer to go live today with Premium
  const offers = await runUpgradeOffers().catch((e) => ({
    sent: [],
    skipped: String(e),
  }));
  // A day after a free launch is submitted: offer to skip the wait with Premium
  const waitOffers = await runWaitOffers().catch((e) => ({
    sent: [],
    skipped: String(e),
  }));
  // A live launch's first upvote: offer the directory submission service
  const directoryOffers = await runFirstUpvoteOffers().catch((e) => ({
    sent: [],
    skipped: String(e),
  }));
  return Response.json({ ...review, offers, waitOffers, directoryOffers });
}
