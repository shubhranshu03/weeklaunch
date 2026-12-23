import Link from "next/link";
import {
  BarChart3,
  CreditCard,
  Inbox,
  Megaphone,
  MessageSquare,
  Rocket,
  Users,
} from "lucide-react";

const tabs = [
  { href: "/admin", label: "Inbox", icon: Inbox },
  { href: "/admin/stats", label: "Numbers", icon: BarChart3 },
  { href: "/admin/launches", label: "Launches", icon: Rocket },
  { href: "/admin/ads", label: "Ads", icon: Megaphone },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/comments", label: "Comments", icon: MessageSquare },
  { href: "/admin/payments", label: "Payments", icon: CreditCard },
] as const;

export type AdminTab = (typeof tabs)[number]["href"];

// The admin area's tabs, shown on every admin page
export function AdminNav({ active }: { active: AdminTab }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        Admin
      </p>
      <nav
        aria-label="Admin"
        className="no-scrollbar -mx-1 mt-2 flex gap-1 overflow-x-auto px-1 pb-1"
      >
        {tabs.map((t) => {
          const on = t.href === active;
          return (
            <Link
              key={t.href}
              href={t.href}
              aria-current={on ? "page" : undefined}
              className={`flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-3 text-sm font-medium transition ${
                on
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              <t.icon className="size-4" />
              {t.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

// "$1,234.50"
export const usd = (cents: number) =>
  `$${(cents / 100).toLocaleString("en-US", {
    minimumFractionDigits: cents % 100 ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;

export const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

// One bar per day for the last 30 days
export function MiniBars({
  values,
  label,
  color = "bg-brand-500",
}: {
  values: number[];
  label: string;
  color?: string;
}) {
  const max = Math.max(1, ...values);
  return (
    <div
      role="img"
      aria-label={`${label} per day, last 30 days`}
      className="flex h-12 items-end gap-[2px]"
    >
      {values.map((v, i) => (
        <span
          key={i}
          className={`flex-1 rounded-t-[2px] ${v ? color : "bg-slate-100"}`}
          style={{ height: `${Math.max(6, (v / max) * 100)}%` }}
        />
      ))}
    </div>
  );
}

export function Chip({
  tone,
  children,
}: {
  tone: "green" | "amber" | "rose" | "slate" | "brand";
  children: React.ReactNode;
}) {
  const tones = {
    green: "bg-emerald-100 text-emerald-800",
    amber: "bg-amber-100 text-amber-800",
    rose: "bg-rose-100 text-rose-800",
    slate: "bg-slate-100 text-slate-700",
    brand: "bg-brand-50 text-brand-700",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
