"use client";

import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import type { MenuProduct } from "@/lib/site-data";

export function ProductPurchase({ product }: { product: MenuProduct }) {
  const { addItem } = useCart();
  return (
    <div className="product-purchase">
      <button className="button button-dark" type="button" disabled={!product.available} onClick={() => addItem(product)}>
        <ShoppingBag size={15} /> {product.available ? "Add to bag" : "Currently unavailable"}
      </button>
      <Link href="/cart" className="text-link">View your bag <ArrowUpRight size={14} /></Link>
    </div>
  );
}
