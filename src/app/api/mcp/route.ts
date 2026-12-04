import { dayStart } from "@/lib/days";
import { getHomeFeed } from "@/lib/feed";
import { getProduct } from "@/lib/products";
import { findProducts, publicCategories, publicProduct } from "@/lib/publicApi";
import { SITE_NAME } from "@/lib/site";

// IndieShip's MCP server (Model Context Protocol, Streamable HTTP, stateless).
// AI assistants connect to https://<site>/api/mcp and can search launches.
// Read-only: it only shares what the public pages already show.

const PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];

const tools = [
  {
    name: "search_products",
    description:
      "Search products launched by indie makers on IndieShip. Use it to find tools for a need (e.g. 'invoices for freelancers'), or to list the top launches in a category or platform.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Words to search for" },
        category: {
          type: "string",
          description:
            "AI, Productivity, DevTool, Design, Marketing, Analytics, Finance, Social Media, No-Code, E-commerce, Education or Health & Fitness",
        },
        platform: {
          type: "string",
          enum: ["web", "mac", "ios", "android", "chrome", "windows", "other"],
        },
        sort: { type: "string", enum: ["top", "new", "rating"] },
        limit: { type: "number", minimum: 1, maximum: 50 },
      },
    },
  },
  {
    name: "get_product",
    description:
      "Full details of one IndieShip launch by its slug (from search results): description, website, platform, pricing, upvotes, rating and any discount.",
    inputSchema: {
      type: "object",
      properties: { slug: { type: "string" } },
      required: ["slug"],
    },
  },
  {
    name: "todays_launches",
    description:
      "Products launching on IndieShip today, plus the top launches of the day, week and month.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_categories",
    description: "The categories products are listed in on IndieShip.",
    inputSchema: { type: "object", properties: {} },
  },
];

type Rpc = {
  jsonrpc: "2.0";
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
};

const headers = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers":
    "content-type, accept, mcp-session-id, mcp-protocol-version",
  "access-control-allow-methods": "POST, GET, OPTIONS",
};

const reply = (id: Rpc["id"], result: unknown) => ({
  jsonrpc: "2.0" as const,
  id: id ?? null,
  result,
});
const fail = (id: Rpc["id"], code: number, message: string) => ({
  jsonrpc: "2.0" as const,
  id: id ?? null,
  error: { code, message },
});

const text = (data: unknown) => ({
  content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
  structuredContent: data,
});

async function callTool(name: string, args: Record<string, unknown>) {
  const str = (v: unknown) => (typeof v === "string" ? v : null);
  switch (name) {
    case "search_products":
      return text(
        await findProducts({
          q: str(args.query),
          category: str(args.category),
          platform: str(args.platform),
          sort: str(args.sort),
          limit: Math.min(Number(args.limit) || 10, 50),
        }),
      );
    case "get_product": {
      const p = await getProduct(String(args.slug ?? ""));
      if (!p)
        return {
          content: [{ type: "text", text: "No product with that slug." }],
          isError: true,
        };
      return text({ product: publicProduct(p) });
    }
    case "todays_launches": {
      const feed = await getHomeFeed();
      return text({
        date: dayStart(feed.today).toISOString().slice(0, 10),
        launches: feed.launches.filter((p) => !p.sample).map(publicProduct),
        top: feed.top.map((s) => ({
          period: s.title,
          products: s.products.filter((p) => !p.sample).map(publicProduct),
        })),
      });
    }
    case "list_categories":
      return text({ categories: publicCategories() });
    default:
      return null;
  }
}

async function handle(msg: Rpc) {
  const id = msg.id;
  switch (msg.method) {
    case "initialize": {
      const asked = String(msg.params?.protocolVersion ?? "");
      return reply(id, {
        protocolVersion: PROTOCOL_VERSIONS.includes(asked)
          ? asked
          : PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: SITE_NAME, version: "1.0.0" },
        instructions:
          "Search and read product launches from indie makers on IndieShip. Link people to each product's IndieShip page (the url field).",
      });
    }
    case "ping":
      return reply(id, {});
    case "tools/list":
      return reply(id, { tools });
    case "tools/call": {
      const name = String(msg.params?.name ?? "");
      const args = (msg.params?.arguments ?? {}) as Record<string, unknown>;
      const result = await callTool(name, args);
      return result
        ? reply(id, result)
        : fail(id, -32602, `Unknown tool: ${name}`);
    }
    default:
      return fail(id, -32601, `Method not found: ${msg.method}`);
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(fail(null, -32700, "Parse error"), {
      status: 400,
      headers,
    });
  }
  if (Array.isArray(body) && body.length === 0)
    return Response.json(fail(null, -32600, "Invalid request"), {
      status: 400,
      headers,
    });
  const batch = Array.isArray(body) ? body : [body];
  const out = [];
  for (const m of batch as Rpc[]) {
    if (!m || m.jsonrpc !== "2.0" || typeof m.method !== "string") {
      out.push(fail(null, -32600, "Invalid request"));
      continue;
    }
    // Notifications (no id) get no answer
    if (m.id === undefined) continue;
    out.push(await handle(m));
  }
  if (out.length === 0) return new Response(null, { status: 202, headers });
  return Response.json(Array.isArray(body) ? out : out[0], { headers });
}

// This server doesn't stream events to clients
export function GET() {
  return new Response("Use POST for MCP requests.", {
    status: 405,
    headers: { ...headers, allow: "POST, OPTIONS" },
  });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers });
}
