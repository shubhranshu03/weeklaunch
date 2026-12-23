import "server-only";
import { db } from "./db";

// What a new profile is made from: the Supabase sign-in
export type SignedInUser = {
  id: string;
  email: string;
  meta: Record<string, unknown>;
};

const text = (v: unknown) => (typeof v === "string" ? v : "");

// The start of a public username: from the name they gave, never the email,
// which would give part of their address away
export function handleBase(name: string) {
  const base = name
    .normalize("NFKD")
    .replace(/[^a-zA-Z0-9_]/g, "")
    .toLowerCase()
    .slice(0, 16);
  return base.length >= 3
    ? base
    : `maker${crypto.randomUUID().replace(/-/g, "").slice(0, 6)}`;
}

// A unique handle, and the name and photo from Google when there are any
export async function createProfile(user: SignedInUser) {
  const given = text(user.meta.full_name) || text(user.meta.name);
  // Someone may type their email as their name: that isn't shown either
  const shown = given.includes("@") ? "" : given.trim();
  const base = handleBase(shown);
  const name = (shown || base).slice(0, 50);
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
