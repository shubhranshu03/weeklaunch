import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Star, Trash2 } from "lucide-react";
import { ActionButton } from "@/components/admin/ActionButton";
import { AdminNav, Chip, shortDate } from "@/components/admin/AdminNav";
import { SiteShell } from "@/components/SiteShell";
import {
  adminDeleteComment,
  adminDeleteReview,
  banUser,
} from "@/lib/actions/admin";
import { adminComments, adminReviews, lookup } from "@/lib/adminData";
import { requireAdmin } from "@/lib/adminGuard";

export const metadata: Metadata = {
  title: "Admin: comments",
  robots: { index: false, follow: false },
};

export default function CommentsPage() {
  return (
    <SiteShell>
      <AdminNav active="/admin/comments" />
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        Comments and reviews
      </h1>
      <p className="mt-0.5 text-sm text-slate-500">
        The newest 150 of each. Delete spam, or ban the account behind it.
      </p>
      <Suspense
        fallback={
          <div className="mt-6 h-96 animate-pulse rounded-3xl bg-slate-200/60" />
        }
      >
        <Lists />
      </Suspense>
    </SiteShell>
  );
}

async function Lists() {
  const me = await requireAdmin("/admin/comments");
  const [comments, reviews] = await Promise.all([
    adminComments(),
    adminReviews(),
  ]);
  const { products, people } = await lookup(
    [...comments, ...reviews].map((x) => x.product_id),
    [...comments, ...reviews].map((x) => x.user_id),
  );

  // Where it was written, and by whom
  const meta = (productId: string, userId: string, at: string) => {
    const product = products.get(productId);
    const person = people.get(userId);
    return (
      <p className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
        {person ? (
          <Link
            href={`/admin/users?q=${encodeURIComponent(person.handle)}`}
            className="font-semibold text-slate-800 hover:underline"
          >
            {person.name || person.handle} @{person.handle}
          </Link>
        ) : (
          <span>Deleted account</span>
        )}
        {person?.banned_at && <Chip tone="rose">Banned</Chip>}
        <span>on</span>
        {product ? (
          <Link
            href={`/products/${product.slug}`}
            className="font-medium text-brand-700 hover:underline"
          >
            {product.name}
          </Link>
        ) : (
          <span>a removed launch</span>
        )}
        <span>· {shortDate(at)}</span>
      </p>
    );
  };

  const banButton = (userId: string) => {
    const person = people.get(userId);
    if (!person || person.banned_at || userId === me.id) return null;
    return (
      <ActionButton
        tone="danger"
        action={banUser.bind(null, userId)}
        confirm={`Ban @${person.handle}? They can't sign in to do anything, their launches come off the site, and all their upvotes, comments and reviews are deleted. The deleted items can't be brought back.`}
      >
        Ban author
      </ActionButton>
    );
  };

  return (
    <div className="mt-6 space-y-8">
      <section aria-labelledby="comments">
        <h2 id="comments" className="text-lg font-semibold text-slate-900">
          Comments{" "}
          <span className="text-sm font-normal text-slate-500">
            ({comments.length})
          </span>
        </h2>
        {comments.length === 0 ? (
          <p className="mt-3 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-8 text-center text-sm text-slate-500">
            No comments yet.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200 bg-white">
            {comments.map((c) => (
              <li key={c.id} className="flex flex-wrap items-start gap-3 p-4">
                <div className="min-w-0 flex-1">
                  {meta(c.product_id, c.user_id, c.created_at)}
                  <p className="mt-1 whitespace-pre-line break-words text-sm text-slate-800">
                    {c.body}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <ActionButton
                    tone="danger"
                    action={adminDeleteComment.bind(null, c.id, c.product_id)}
                    confirm="Delete this comment? It can't be brought back."
                  >
                    <Trash2 className="size-3.5" />
                    Delete
                  </ActionButton>
                  {banButton(c.user_id)}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="reviews">
        <h2 id="reviews" className="text-lg font-semibold text-slate-900">
          Reviews{" "}
          <span className="text-sm font-normal text-slate-500">
            ({reviews.length})
          </span>
        </h2>
        {reviews.length === 0 ? (
          <p className="mt-3 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-8 text-center text-sm text-slate-500">
            No reviews yet.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200 bg-white">
            {reviews.map((r) => (
              <li
                key={`${r.product_id}-${r.user_id}`}
                className="flex flex-wrap items-start gap-3 p-4"
              >
                <div className="min-w-0 flex-1">
                  {meta(r.product_id, r.user_id, r.created_at)}
                  <p
                    aria-label={`${r.rating} out of 5 stars`}
                    className="mt-1 flex gap-0.5"
                  >
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        aria-hidden
                        className={`size-3.5 ${
                          i < r.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-300"
                        }`}
                      />
                    ))}
                  </p>
                  {r.body && (
                    <p className="mt-1 whitespace-pre-line break-words text-sm text-slate-800">
                      {r.body}
                    </p>
                  )}
                </div>
                <div className="flex gap-1.5">
                  <ActionButton
                    tone="danger"
                    action={adminDeleteReview.bind(
                      null,
                      r.product_id,
                      r.user_id,
                    )}
                    confirm="Delete this review? It can't be brought back."
                  >
                    <Trash2 className="size-3.5" />
                    Delete
                  </ActionButton>
                  {banButton(r.user_id)}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
