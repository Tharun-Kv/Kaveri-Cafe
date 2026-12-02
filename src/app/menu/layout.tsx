import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { createMenuSchema, JsonLd, pageMetadata, seoMenuCategories } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "South Indian Menu & Prices",
  "Browse Kaveri Cafe’s official South Indian tiffins, dosa, Karnataka meals, rice specialties, savoury snacks and hot beverages with listed prices.",
  "/menu",
  "/images/kaveri-menu/meals.webp"
);

export default function MenuLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd data={createMenuSchema()} />
      <nav className="seo-menu-nav" aria-label="Browse menu categories">
        <span>Browse menu:</span>
        {seoMenuCategories.map((category) => (
          <Link href={`/menu/category/${category.slug}`} key={category.slug}>{category.title}</Link>
        ))}
      </nav>
      {children}
    </>
  );
}
