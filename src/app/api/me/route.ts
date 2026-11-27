import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { pingTodaysLaunches } from "@/lib/indexnow";

const ids = (rows: unknown) =>
  ((rows ?? []) as { product_id: string }[]).map((r) => r.product_id);

// The signed-in visitor's name, photo, upvotes, follows and saves, for the
// header and the card buttons (the database is only reachable from the server)
export async function GET() {
  // The first visit of a launch day sends that day's launches to IndexNow
  pingTodaysLaunches();
  const user = await getCurrentUser();
  if (!user)
    return Response.json({ user: null, votes: [], follows: [], saves: [] });
  const database = db();
  const [{ data: votes }, { data: follows }, { data: saves }] =
    await Promise.all([
      database.from("upvotes").select("product_id").eq("user_id", user.id),
      database.from("follows").select("product_id").eq("user_id", user.id),
      database.from("saves").select("product_id").eq("user_id", user.id),
    ]);
  return Response.json(
    {
      user: {
        id: user.id,
        name: user.profile.name || user.profile.handle || "You",
        handle: user.profile.handle,
        avatar: user.profile.avatar_url,
      },
      votes: ids(votes),
      follows: ids(follows),
      saves: ids(saves),
    },
    { headers: { "cache-control": "private, no-store" } },
  );
}
