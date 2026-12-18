import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { isAuthRetryableFetchError } from "@supabase/supabase-js";
import {
  SUPABASE_KEY,
  SUPABASE_URL,
  supabaseConfigured,
} from "./lib/supabase/env";
import { SITE_URL } from "./lib/site";

// Pages that need an account; signed-out visitors go to sign-in first
const privatePaths = ["/dashboard", "/profile", "/settings", "/admin"];

const isPrivate = (pathname: string) =>
  privatePaths.some((p) => pathname === p || pathname.startsWith(`${p}/`));

function toSignIn(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const url = request.nextUrl.clone();
  url.pathname = "/signin";
  url.search = `?next=${encodeURIComponent(pathname + search)}`;
  return NextResponse.redirect(url);
}

// The one public address: www and the old workers.dev address move there
const canonicalHost = new URL(SITE_URL).host;

// How the visitor reached us: Cloudflare says so in cf-visitor, other hosts in
// x-forwarded-proto, and otherwise the request's own address
function visitedOverHttp(request: NextRequest) {
  const visitor = request.headers.get("cf-visitor");
  if (visitor) return /"scheme"\s*:\s*"http"/.test(visitor);
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim() === "http";
  return request.nextUrl.protocol === "http:";
}

function toCanonical(request: NextRequest) {
  const host = request.headers.get("host") ?? request.nextUrl.host;
  // Only page visits; anything that posts data keeps working where it is
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  // http://indieship.app showed the same pages as https: one copy for Google
  const insecure = host === canonicalHost && visitedOverHttp(request);
  if (host === canonicalHost && !insecure) return null;
  if (
    !insecure &&
    !host.startsWith("www.") &&
    !host.endsWith(".workers.dev")
  )
    return null;
  const { pathname, search } = request.nextUrl;
  return NextResponse.redirect(`${SITE_URL}${pathname}${search}`, 301);
}

// Keeps the Supabase session fresh and guards the account pages
export async function proxy(request: NextRequest) {
  const moved = toCanonical(request);
  if (moved) return moved;
  if (!supabaseConfigured) return NextResponse.next();

  // Signed-out visitors have no session to refresh: no call to Supabase at all
  const hasSession = request.cookies
    .getAll()
    .some((c) => c.name.startsWith("sb-") && c.name.includes("-auth-token"));
  if (!hasSession)
    return isPrivate(request.nextUrl.pathname)
      ? toSignIn(request)
      : NextResponse.next();

  let response = NextResponse.next({ request });
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        for (const { name, value } of list) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of list)
          response.cookies.set(name, value, options);
      },
    },
  });

  // Checks the session's signature on our own server (refreshing it when it has
  // expired), instead of asking Supabase on every page load
  const { data, error } = await supabase.auth.getClaims();

  // If Supabase is slow or unreachable, let the page do its own check
  // instead of signing the visitor out
  const signedOut = !data?.claims && !isAuthRetryableFetchError(error);
  if (signedOut && isPrivate(request.nextUrl.pathname))
    return toSignIn(request);

  if (isAdminPath(request.nextUrl.pathname)) {
    // Only admin emails get past here; everyone else sees the normal "not
    // found" page, as if the admin area didn't exist. The pages and actions
    // then run the full checks (confirmed account, authenticator code).
    const email = String(data?.claims?.email ?? "").toLowerCase();
    if (!signedOut && !adminEmails().includes(email)) {
      const notFound = NextResponse.rewrite(
        new URL("/_admin-not-found", request.url),
        { status: 404 },
      );
      lockDown(notFound);
      return notFound;
    }
    lockDown(response);
  }
  return response;
}

const adminEmails = () =>
  (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

const isAdminPath = (pathname: string) =>
  pathname === "/admin" || pathname.startsWith("/admin/");

// Admin pages: never stored by browsers or caches, never indexed, never shown
// inside another site's frame (so no one can trick a click on an admin button),
// and the address isn't passed on to sites the admin opens from there
function lockDown(response: NextResponse) {
  response.headers.set("cache-control", "private, no-store, max-age=0");
  response.headers.set("x-robots-tag", "noindex, nofollow");
  response.headers.set("x-frame-options", "DENY");
  response.headers.set("content-security-policy", "frame-ancestors 'none'");
  response.headers.set("referrer-policy", "no-referrer");
}

export const config = {
  // Skip static files, images, share images and the payment webhook
  matcher: [
    "/((?!_next/static|_next/image|api/webhooks|favicon.ico|icon.svg|robots.txt|sitemap.xml|llms.txt|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico)$).*)",
  ],
};
