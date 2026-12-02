"use client";

import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { formatRupees, type MenuLanguage, type MenuProduct } from "@/lib/site-data";

const addLabels: Record<MenuLanguage, { add: string; unavailable: string; viewCart: string }> = {
  en: { add: "Add to bag", unavailable: "Currently unavailable", viewCart: "View your bag" },
  kn: { add: "ಚೀಲಕ್ಕೆ ಸೇರಿಸಿ", unavailable: "ಲಭ್ಯವಿಲ್ಲ", viewCart: "ನಿಮ್ಮ ಚೀಲವನ್ನು ನೋಡಿ" },
  hi: { add: "बैग में जोड़ें", unavailable: "उपलब्ध नहीं", viewCart: "अपना बैग देखें" },
  te: { add: "బ్యాగ్‌లో చేర్చండి", unavailable: "అందుబాటులో లేదు", viewCart: "మీ బ్యాగ్‌ను చూడండి" }
};

export function ProductPurchase({ product, language = "en" }: { product: MenuProduct; language?: MenuLanguage }) {
  const { addItem } = useCart();
  const labels = addLabels[language];
  const [portionId, setPortionId] = useState<"half" | "full">(product.portionOptions?.[0]?.id ?? "half");
  const portion = product.portionOptions?.find((option) => option.id === portionId);
  return (
    <div className="product-purchase">
      {product.portionOptions && <label className="portion-select">Portion<select value={portionId} onChange={(event) => {
        const selected = event.target.value;
        if (selected === "half" || selected === "full") setPortionId(selected);
      }}>{product.portionOptions.map((option) => <option value={option.id} key={option.id}>{option.label} — {formatRupees(option.priceRupees)}</option>)}</select></label>}
      {portion && <strong className="product-purchase-price">{formatRupees(portion.priceRupees)}</strong>}
      <button className="button button-dark" type="button" disabled={product.available === false} onClick={() => addItem(product, portion?.id)}>
        <ShoppingBag size={15} /> {product.available === false ? labels.unavailable : labels.add}
      </button>
      <Link href="/cart" className="text-link">{labels.viewCart} <ArrowUpRight size={14} /></Link>
    </div>
  );
}
