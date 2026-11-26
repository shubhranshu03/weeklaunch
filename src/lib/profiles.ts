import "server-only";
import { db } from "./db";

// What a new profile is made from: the Supabase sign-in
export type SignedInUser = {
  id: string;
  email: string;
  meta: Record<string, unknown>;
};

const text = (v: unknown) => (typeof v === "string" ? v : "");

// Same rules as the old database trigger: a unique handle from the email,
// name and photo from Google when there are any
export async function createProfile(user: SignedInUser) {
  let base = (user.email.split("@")[0] || "maker")
    .replace(/[^a-zA-Z0-9_]/g, "")
    .toLowerCase();
  if (base.length < 3) base += "maker";
  base = base.slice(0, 16);

  const name = (
    text(user.meta.full_name) ||
    text(user.meta.name) ||
    base
  ).slice(0, 50);
  const avatar = text(user.meta.avatar_url) || text(user.meta.picture) || null;

  const database = db();
  for (let attempt = 0; attempt < 5; attempt++) {
    const { data: taken } = await database
      .from("profiles")
      .select("handle")
      .like("handle", `${base}%`);
    const used = new Set(
      ((taken ?? []) as { handle: string }[]).map((r) => r.handle),
    );
    let handle = base;
    for (let n = 1; used.has(handle); n++) handle = `${base}${n}`;

    const { error } = await database
      .from("profiles")
      .upsert(
        { id: user.id, handle, name, avatar_url: avatar },
        { onConflict: "id", ignoreDuplicates: true },
      );
    // Someone took that handle a moment ago: pick again
    if (error?.code === "23505") continue;
    if (error) throw new Error(`Couldn't create the profile: ${error.message}`);
    return;
  }
  throw new Error("Couldn't find a free handle");
}
