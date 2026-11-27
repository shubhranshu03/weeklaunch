import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { AdminEditForm } from "@/components/admin/AdminEditForm";
import { AdminNav } from "@/components/admin/AdminNav";
import { SiteShell } from "@/components/SiteShell";
import { adminLaunch } from "@/lib/adminData";
import { requireAdmin } from "@/lib/adminGuard";

export const metadata: Metadata = {
  title: "Admin: edit launch",
  robots: { index: false, follow: false },
};


export default function EditLaunchPage({
  params,
}: PageProps<"/admin/launches/[id]">) {
  return (
    <SiteShell>
      <AdminNav active="/admin/launches" />
      <Link
        href="/admin/launches"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft className="size-4" />
        All launches
      </Link>
      <Suspense
        fallback={
          <div className="mt-4 h-96 animate-pulse rounded-3xl bg-slate-200/60" />
        }
      >
        <Edit params={params} />
      </Suspense>
    </SiteShell>
  );
}

async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requireAdmin(`/admin/launches/${id}`);
  const found = /^[0-9a-f-]{36}$/.test(id) ? await adminLaunch(id) : null;
  if (!found) notFound();
  const p = found.product;
  return (
    <>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Edit {p.name}
        </h1>
        {found.status === "approved" && (
          <Link
            href={`/products/${p.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
          >
            View launch page <ArrowUpRight className="size-4" />
          </Link>
        )}
      </div>
      <AdminEditForm
        id={p.id}
        initial={{
          name: p.name,
          tagline: p.tagline,
          description: p.description,
          website: p.website,
          categories: p.tags,
          plan: p.premium ? "premium" : "free",
        }}
      />
    </>
  );
}
