import type { Metadata } from "next";
import { Braces, Plug } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Developers: public API and MCP server",
  description:
    "Read IndieShip launches from your app or AI assistant: a free JSON API and an MCP server for Claude, ChatGPT and other assistants.",
  alternates: { canonical: "/developers" },
};

const endpoints = [
  {
    path: "/api/v1/products",
    what: "Search live launches. Filters: q, category, platform, sort (top, new, rating), limit (up to 100).",
    example: "/api/v1/products?category=AI&sort=new&limit=5",
  },
  {
    path: "/api/v1/products/{slug}",
    what: "One launch: description, website, platform, pricing, upvotes, rating and any discount.",
    example: "/api/v1/products/tidylane",
  },
  {
    path: "/api/v1/today",
    what: "Today's launches and the top launches of the day, week and month.",
    example: "/api/v1/today",
  },
  {
    path: "/api/v1/categories",
    what: "The categories launches are listed in.",
    example: "/api/v1/categories",
  },
];

const code =
  "block overflow-x-auto rounded-lg bg-slate-900 px-4 py-3 font-mono text-[13px] leading-relaxed text-slate-100";

export default function DevelopersPage() {
  const mcpUrl = `${SITE_URL}/api/mcp`;
  return (
    <SiteShell>
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-b from-brand-50/80 to-white px-5 py-9 text-center sm:px-10">
        <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600">
          <Braces className="size-6" />
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Developers
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-slate-600">
          Read IndieShip launches from your own app or AI assistant. Free,
          read-only, no key needed.
        </p>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
          <Braces className="size-5 text-brand-600" />
          Public API
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          JSON over HTTPS. Responses are cached for about a minute, and any site
          can call it from the browser.
        </p>
        <ul className="mt-5 space-y-5">
          {endpoints.map((e) => (
            <li key={e.path}>
              <p className="font-mono text-sm font-semibold text-slate-900">
                GET {e.path}
              </p>
              <p className="mt-1 text-sm text-slate-600">{e.what}</p>
              <a
                href={e.example}
                target="_blank"
                rel="noopener"
                className="mt-1 inline-block font-mono text-xs text-brand-700 hover:underline"
              >
                {SITE_URL}
                {e.example}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
          <Plug className="size-5 text-brand-600" />
          MCP server for AI assistants
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Connect IndieShip to Claude, ChatGPT, Cursor or any assistant that
          supports MCP, then ask things like &ldquo;find me an indie tool for
          invoices&rdquo;. Tools: <code>search_products</code>,{" "}
          <code>get_product</code>, <code>todays_launches</code>,{" "}
          <code>list_categories</code>.
        </p>
        <p className="mt-4 text-sm font-semibold text-slate-900">Server URL</p>
        <code className={`${code} mt-1.5`}>{mcpUrl}</code>
        <p className="mt-4 text-sm font-semibold text-slate-900">
          Claude, ChatGPT and other apps
        </p>
        <p className="mt-1 text-sm text-slate-600">
          Add a custom connector (remote MCP server) and paste the server URL.
          No sign-in needed.
        </p>
        <p className="mt-4 text-sm font-semibold text-slate-900">
          Config file (Cursor, Claude Code and similar)
        </p>
        <pre className={`${code} mt-1.5`}>
          {JSON.stringify(
            { mcpServers: { indieship: { url: mcpUrl } } },
            null,
            2,
          )}
        </pre>
      </section>
    </SiteShell>
  );
}
