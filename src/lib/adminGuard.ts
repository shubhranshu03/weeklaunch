import "server-only";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { logAdmin } from "./adminData";
import { getCurrentUser, isAdmin, type CurrentUser } from "./auth";
import { supabaseAdmin, supabaseServer } from "./supabase/server";

// How long an authenticator code keeps the admin area open
export const ADMIN_CODE_HOURS = 12;

export type AdminState =
  | { state: "ok"; user: CurrentUser }
  // Has the admin email but no authenticator app set up yet
  | { state: "setup"; user: CurrentUser }
  // Needs a fresh code from the authenticator app
  | { state: "verify"; user: CurrentUser }
  | { state: "signin" }
  | { state: "denied" };

// Who may use the admin area, checked in layers on every request:
// 1. signed in, with an email listed in ADMIN_EMAILS
// 2. the account, read fresh from Supabase (not the session), still has that
//    email, and it is confirmed, so a sign-up using the address can't pass
// 3. an authenticator app is set up, and its code was entered in this session
//    within the last ADMIN_CODE_HOURS hours
export const adminState = cache(async (): Promise<AdminState> => {
  const user = await getCurrentUser();
  if (!user) return { state: "signin" };
  if (!isAdmin(user.email)) return { state: "denied" };

  const { data, error } = await supabaseAdmin().auth.admin.getUserById(user.id);
  const account = data?.user;
  if (
    error ||
    !account?.email ||
    !isAdmin(account.email) ||
    !account.email_confirmed_at ||
    (account.banned_until && new Date(account.banned_until) > new Date())
  )
    return { state: "denied" };

  const hasApp = (account.factors ?? []).some(
    (f) => f.factor_type === "totp" && f.status === "verified",
  );
  if (!hasApp) return { state: "setup", user };

  const { data: session } = await (await supabaseServer()).auth.getClaims();
  const claims = session?.claims;
  const since = Date.now() / 1000 - ADMIN_CODE_HOURS * 3600;
  const codeAt = Math.max(
    0,
    ...((claims?.amr ?? []) as unknown[]).map((e) =>
      typeof e === "object" && e && (e as { method?: string }).method === "totp"
        ? Number((e as { timestamp?: number }).timestamp) || 0
        : 0,
    ),
  );
  if (claims?.sub !== user.id || claims.aal !== "aal2" || codeAt < since)
    return { state: "verify", user };

  return { state: "ok", user };
});

// For admin pages. Anyone who isn't an admin sees "not found", so the admin
// area doesn't show it exists.
export async function requireAdmin(path: string) {
  const s = await adminState();
  if (s.state === "signin")
    redirect(`/signin?next=${encodeURIComponent(path)}`);
  if (s.state === "denied") {
    const user = await getCurrentUser();
    if (user)
      await logAdmin(user, "blocked", path, "Tried to open the admin area");
    notFound();
  }
  if (s.state !== "ok")
    redirect(`/admin/secure?next=${encodeURIComponent(path)}`);
  return s.user;
}

// For admin actions: the admin, or null when any check fails
export async function adminForAction() {
  const s = await adminState();
  return s.state === "ok" ? s.user : null;
}
