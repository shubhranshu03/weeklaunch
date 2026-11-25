import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

// The signed-in visitor's name, photo and upvotes, for the header and the
// vote buttons (the database is only reachable from the server)
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ user: null, votes: [] });
  const { data: votes } = await db()
    .from("upvotes")
    .select("product_id")
    .eq("user_id", user.id);
  return Response.json(
    {
      user: {
        id: user.id,
        name: user.profile.name || user.profile.handle || "You",
        handle: user.profile.handle,
        avatar: user.profile.avatar_url,
      },
      votes: ((votes ?? []) as { product_id: string }[]).map((v) => v.product_id),
    },
    { headers: { "cache-control": "private, no-store" } },
  );
}
