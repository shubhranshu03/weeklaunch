import { getProduct } from "@/lib/products";
import { apiJson, publicProduct } from "@/lib/publicApi";

// GET /api/v1/products/<slug>: one live launch
export async function GET(
  _request: Request,
  ctx: RouteContext<"/api/v1/products/[slug]">,
) {
  const product = await getProduct((await ctx.params).slug);
  if (!product) return apiJson({ error: "Product not found" }, 404);
  return apiJson({ product: publicProduct(product) });
}
