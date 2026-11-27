import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BadgeCheck, Search } from "lucide-react";
import { ActionButton } from "@/components/admin/ActionButton";
import { AdminNav, Chip, shortDate } from "@/components/admin/AdminNav";
import { SiteShell } from "@/components/SiteShell";
import { banUser, unbanUser } from "@/lib/actions/admin";
import { adminUsers } from "@/lib/adminData";
import { requireAdmin } from "@/lib/adminGuard";
import { isAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin: users",
  robots: { index: false, follow: false },
};

export default function UsersPage({ searchParams }: PageProps<"/admin/users">) {
  return (
    <SiteShell>
      <AdminNav active="/admin/users" />
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        Users
      </h1>
      <p className="mt-0.5 text-sm text-slate-500">
        Everyone with an account, newest first. Ban spam accounts here.
      </p>
      <Suspense
        fallback={
          <div className="mt-6 h-96 animate-pulse rounded-3xl bg-slate-200/60" />
        }
      >
        <List searchParams={searchParams} />
      </Suspense>
    </SiteShell>
  );
}

async function List({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const me = await requireAdmin("/admin/users");
  const sp = await searchParams;
  const q = (Array.isArray(sp.q) ? sp.q[0] : sp.q)?.slice(0, 80) ?? "";
  const { total, banned, canBan, users } = await adminUsers(q);

  return (
    <>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">
          <strong className="text-slate-900">
            {total.toLocaleString("en-US")}
          </strong>{" "}
          accounts · {banned} banned
        </p>
        <form action="/admin/users" className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input
            name="q"
            defaultValue={q}
            placeholder="Search name, @handle or email"
            aria-label="Search users"
            className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-brand-400"
          />
        </form>
      </div>

      {!canBan && (
        <p className="mt-3 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Banning needs database migration 014 (admin tools) first.
        </p>
      )}

      {users.length === 0 ? (
        <p className="mt-4 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-sm text-slate-500">
          No accounts match.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200 bg-white">
          {users.map((u) => {
            const admin = u.email && isAdmin(u.email);
            return (
              <li
                key={u.id}
                className={`flex flex-wrap items-center gap-3 p-4 ${u.banned_at ? "bg-rose-50/40" : ""}`}
              >
                <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100 text-sm font-bold text-slate-500">
                  {u.avatar_url ? (
                    // eslint-disable-next-line @next/next/no-img-element -- user avatar
                    <img
                      src={u.avatar_url}
                      alt=""
                      className="size-full object-cover"
                    />
                  ) : (
                    (u.name || u.handle).slice(0, 1).toUpperCase()
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-1.5">
                    <Link
                      href={`/makers/${u.handle}`}
                      className="truncate font-semibold text-slate-900 hover:underline"
                    >
                      {u.name || u.handle}
                    </Link>
                    {u.verified && (
                      <BadgeCheck
                        aria-label="Verified"
                        className="size-4 text-sky-500"
                      />
                    )}
                    <span className="text-sm text-slate-500">@{u.handle}</span>
                    {admin && <Chip tone="brand">Admin</Chip>}
                    {u.banned_at && <Chip tone="rose">Banned</Chip>}
                  </p>
                  <p className="truncate text-sm text-slate-600">
                    {u.email || "No email"}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Joined {shortDate(u.created_at)} ·{" "}
                    {u.launches.total ? (
                      <Link
                        href={`/admin/launches?show=all&q=${encodeURIComponent(u.handle)}`}
                        className="hover:underline"
                      >
                        {u.launches.total} launch
                        {u.launches.total === 1 ? "" : "es"}
                      </Link>
                    ) : (
                      "No launches"
                    )}
                    {u.launches.premium > 0 &&
                      ` · ${u.launches.premium} Premium`}
                  </p>
                </div>
                {canBan && u.id !== me.id && !admin && (
                  <div>
                    {u.banned_at ? (
                      <ActionButton action={unbanUser.bind(null, u.id)}>
                        Unban
                      </ActionButton>
                    ) : (
                      <ActionButton
                        tone="danger"
                        action={banUser.bind(null, u.id)}
                        confirm={`Ban @${u.handle}? They can't sign in to do anything, their launches come off the site, and their upvotes, comments and reviews are deleted. The deleted items can't be brought back.`}
                      >
                        Ban
                      </ActionButton>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
