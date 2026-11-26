import type { NextRequest } from "next/server";
import { apiJson, findProducts } from "@/lib/publicApi";

// GET /api/v1/products?q=&category=&platform=&sort=top|new|rating&limit=
// Live launches on IndieShip. Public, read-only, no key needed.
export async function GET(request: NextRequest) {
  const p = request.nextUrl.searchParams;
  const { total, products } = await findProducts({
    q: p.get("q"),
    category: p.get("category"),
    platform: p.get("platform"),
    sort: p.get("sort"),
    limit: Number(p.get("limit")) || 20,
  });
  return apiJson({ total, count: products.length, products });
}
