"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

// A link to sign in (or sign up) that brings people back to `next` afterwards.
// `next` is added on click and is not in the link's address: with it there,
// every page on the site made its own /signin?next=... address, and Google
// spent hundreds of visits on those instead of on launches.
export function SignInLink({
  href = "/signin",
  next,
  className,
  children,
}: {
  href?: "/signin" | "/signup";
  next: string;
  className?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  return (
    <Link
      href={href}
      rel="nofollow"
      className={className}
      onClick={(e) => {
        // Opening in a new tab uses the plain address
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (next === "/") return;
        e.preventDefault();
        router.push(`${href}?next=${encodeURIComponent(next)}`);
      }}
    >
      {children}
    </Link>
  );
}
