import { NextResponse } from "next/server";
import { menuCategories, menuProducts } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export function GET() {
  const categoryNames = new Map(menuCategories.map((category) => [category.slug, category.name]));
  return NextResponse.json({
    categories: menuCategories.map(({ slug, name }) => ({ slug, name })),
    products: menuProducts.map((product) => ({
      ...product,
      categoryName: categoryNames.get(product.category) ?? product.category
    }))
  });
}
