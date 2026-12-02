import type { MetadataRoute } from "next";
import { menuProducts } from "@/lib/site-data";
import { absoluteSiteUrl, publicSiteUrl, seoMenuCategories } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!publicSiteUrl) return [];

  const paths = [
    "/",
    "/menu",
    "/about",
    "/gallery",
    "/contact",
    "/catering",
    ...seoMenuCategories.map((category) => `/menu/category/${category.slug}`),
    ...menuProducts.map((product) => `/menu/${product.slug}`)
  ];

  return paths.flatMap((path) => {
    const url = absoluteSiteUrl(path);
    return url ? [{ url }] : [];
  });
}
