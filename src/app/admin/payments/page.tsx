import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AdminNav, Chip, shortDate, usd } from "@/components/admin/AdminNav";
import { SiteShell } from "@/components/SiteShell";
import { adminPayments, lookup } from "@/lib/adminData";
import { requireAdmin } from "@/lib/adminGuard";

export const metadata: Metadata = {
  title: "Admin: payments",
  robots: { index: false, follow: false },
};

export default function PaymentsPage() {
  return (
    <SiteShell>
      <AdminNav active="/admin/payments" />
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        Payments and refunds
      </h1>
      <p className="mt-0.5 text-sm text-slate-500">
        Launches (Premium and Boost), directory packages and promotions. Refunds
        are made in your Dodo Payments dashboard and show here on their own.
      </p>
      <Suspense
        fallback={
          <div className="mt-6 h-96 animate-pulse rounded-3xl bg-slate-200/60" />
        }
      >
        <List />
      </Suspense>
    </SiteShell>
  );
}

const statusChip = (status: string) =>
  status === "succeeded" ? (
    <Chip tone="green">Paid</Chip>
  ) : status === "refunded" ? (
    <Chip tone="rose">Refunded</Chip>
  ) : status === "failed" ? (
    <Chip tone="slate">Failed</Chip>
  ) : (
    <Chip tone="amber">Not finished</Chip>
  );

async function List() {
  await requireAdmin("/admin/payments");
  const { lines, totals } = await adminPayments();
  const { products, people } = await lookup(
    lines.flatMap((l) => (l.productId ? [l.productId] : [])),
    lines.flatMap((l) => (l.userId ? [l.userId] : [])),
  );

  return (
    <>
      <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Paid", value: usd(totals.paid) },
          { label: "Refunded", value: usd(totals.refunded) },
          { label: "Failed", value: String(totals.failed) },
          { label: "Not finished", value: String(totals.pending) },
        ].map((x) => (
          <div
            key={x.label}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3"
          >
            <dt className="text-xs text-slate-500">{x.label}</dt>
            <dd className="mt-1 text-2xl font-bold tabular-nums text-slate-900">
              {x.value}
            </dd>
          </div>
        ))}
      </dl>

      {lines.length === 0 ? (
        <p className="mt-4 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-sm text-slate-500">
          No payments yet.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200 bg-white">
          {lines.map((l) => {
            const product = l.productId ? products.get(l.productId) : null;
            const person = l.userId ? people.get(l.userId) : null;
            return (
              <li
                key={`${l.kind}-${l.id}`}
                className="flex flex-wrap items-center gap-3 p-4"
              >
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold text-slate-900">
                      {l.kind}: {l.what}
                    </span>
                    {statusChip(l.status)}
                  </p>
                  <p className="mt-0.5 flex flex-wrap gap-x-1.5 text-xs text-slate-500">
                    <span>{shortDate(l.at)}</span>
                    {product && (
                      <>
                        ·
                        <Link
                          href={`/admin/launches?show=all&q=${encodeURIComponent(product.slug)}`}
                          className="hover:underline"
                        >
                          {product.name}
                        </Link>
                      </>
                    )}
                    {person && (
                      <>
                        ·
                        <Link
                          href={`/admin/users?q=${encodeURIComponent(person.handle)}`}
                          className="hover:underline"
                        >
                          @{person.handle}
                        </Link>
                      </>
                    )}
                    {l.email && <>· {l.email}</>}
                    {l.providerId && (
                      <span className="font-mono text-[11px] text-slate-400">
                        · {l.providerId}
                      </span>
                    )}
                  </p>
                </div>
                <p
                  className={`text-base font-bold tabular-nums ${
                    l.status === "refunded"
                      ? "text-rose-700 line-through"
                      : l.status === "succeeded"
                        ? "text-slate-900"
                        : "text-slate-400"
                  }`}
                >
                  {usd(l.cents)}
                  {l.currency !== "USD" && (
                    <span className="ml-1 text-xs font-medium">
                      {l.currency}
                    </span>
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
