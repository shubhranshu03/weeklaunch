import "server-only";
import { cookies } from "next/headers";
import { after, connection } from "next/server";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db } from "./db";
import { emailConfigured, sendEmail } from "./email";
import { welcomeEmail, type WelcomeProduct } from "./emails/welcome";
import { SITE_URL } from "./site";
import { createProfile } from "./profiles";
import { supabaseConfigured } from "./supabase/env";
import { supabaseServer } from "./supabase/server";

export type Profile = {
  id: string;
  handle: string;
  name: string;
  avatar_url: string | null;
  bio: string;
  location: string;
  website: string;
  x_handle: string;
  notify: { launch: boolean; comments: boolean; newsletter: boolean };
  verified: boolean;
  created_at: string;
  // Set when an admin banned the account (migration 0006)
  banned_at?: string | null;
};

export type CurrentUser = { id: string; email: string; profile: Profile };

// The signed-in visitor, or null. The session's signature is checked on our own
// server, so it can't be faked. Runs once per request, however many parts ask.
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  // Always render per visitor: the session check below reads the clock,
  // which Next.js doesn't allow while building a page ahead of time
  await cookies();
  await connection();
  if (!supabaseConfigured) return null;
  const supabase = await supabaseServer();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) return null;

  const findProfile = () =>
    db()
      .from("profiles")
      .select("*")
      .eq("id", claims.sub)
      .maybeSingle<Profile>()
      .then((r) => r.data as Profile | null);
  let profile = await findProfile();

  // First visit after signing up: make the profile. Ask Supabase first, so a
  // deleted account's leftover session can't bring its profile back.
  if (!profile) {
    const { data: live } = await supabase.auth.getUser();
    if (live.user?.id !== claims.sub) return null;
    await createProfile({
      id: live.user.id,
      email: live.user.email ?? "",
      meta: live.user.user_metadata ?? {},
    });
    profile = await findProfile();
    if (!profile) return null;
    sendWelcomeLater(live.user.email ?? "", profile);
  }

  // A banned account works like a signed-out visitor
  if (profile.banned_at) return null;

  return { id: claims.sub, email: claims.email ?? "", profile };
});

// A new maker gets a welcome email 5 minutes after their first sign-in.
// Resend holds it until then; the key makes sure it's sent once per account.
const WELCOME_DELAY_MS = 5 * 60_000;

// Three live launches to show in the welcome email: today's first, then recent
async function welcomeProducts(): Promise<WelcomeProduct[]> {
  try {
    const { getHomeFeed } = await import("./feed");
    const feed = await getHomeFeed();
    const seen = new Set<string>();
    return [...feed.launches, ...feed.recent]
      .filter((p) => !p.sample && !seen.has(p.slug) && seen.add(p.slug))
      .slice(0, 3)
      .map((p) => ({
        slug: p.slug,
        name: p.name,
        tagline: p.tagline,
        glyph: p.logo.glyph,
        color: p.logo.from,
        logoUrl: p.logo.url
          ? new URL(p.logo.url, SITE_URL).toString()
          : undefined,
      }));
  } catch {
    // The email still goes out without the launches
    return [];
  }
}

function sendWelcomeLater(email: string, profile: Profile) {
  if (!email || !emailConfigured()) return;
  // After the page is sent, so signing in never waits on email
  after(async () => {
    try {
      await sendEmail({
        to: email,
        ...welcomeEmail(profile.name, await welcomeProducts()),
        sendAt: new Date(Date.now() + WELCOME_DELAY_MS),
        idempotencyKey: `welcome-${profile.id}`,
      });
    } catch (e) {
      console.error("Welcome email failed:", e);
    }
  });
}

// For pages and actions that need an account
export async function requireUser(next: string) {
  const user = await getCurrentUser();
  if (!user) redirect(`/signin?next=${encodeURIComponent(next)}`);
  return user;
}

// Admins are listed by email in ADMIN_EMAILS, separated by commas
export function isAdmin(email: string) {
  const admins = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return admins.includes(email.toLowerCase());
}
