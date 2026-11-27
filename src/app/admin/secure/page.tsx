import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { AdminMfa } from "@/components/admin/AdminMfa";
import { SiteShell } from "@/components/SiteShell";
import { logAdmin } from "@/lib/adminData";
import { adminState } from "@/lib/adminGuard";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin security",
  robots: { index: false, follow: false },
};

export default function SecurePage({
  searchParams,
}: PageProps<"/admin/secure">) {
  return (
    <SiteShell>
      <Suspense
        fallback={
          <div className="mx-auto mt-6 h-96 max-w-md animate-pulse rounded-3xl bg-slate-200/60" />
        }
      >
        <Step searchParams={searchParams} />
      </Suspense>
    </SiteShell>
  );
}

async function Step({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const raw = (Array.isArray(sp.next) ? sp.next[0] : sp.next) ?? "/admin";
  // Only back into the admin area, never to another site
  const next =
    /^\/admin(\/|\?|$)/.test(raw) && !raw.startsWith("/admin/secure")
      ? raw
      : "/admin";

  const s = await adminState();
  if (s.state === "signin")
    redirect(
      `/signin?next=${encodeURIComponent(`/admin/secure?next=${encodeURIComponent(next)}`)}`,
    );
  if (s.state === "denied") {
    const user = await getCurrentUser();
    if (user)
      await logAdmin(
        user,
        "blocked",
        "/admin/secure",
        "Tried to open the admin area",
      );
    notFound();
  }
  if (s.state === "ok") redirect(next);
  return <AdminMfa mode={s.state} next={next} />;
}
