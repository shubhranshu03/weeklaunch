import { apiJson, publicCategories } from "@/lib/publicApi";

// GET /api/v1/categories: the categories launches are listed in
export function GET() {
  return apiJson({ categories: publicCategories() });
}
