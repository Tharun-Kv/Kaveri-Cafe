"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { menuProducts, type MenuPortionOption, type MenuProduct } from "@/lib/site-data";

type CartLine = { id: string; product: MenuProduct; quantity: number; portion?: MenuPortionOption };
type CartContextValue = {
  items: CartLine[];
  count: number;
  subtotal: number;
  isReady: boolean;
  error: string;
  addItem: (product: MenuProduct, portionId?: MenuPortionOption["id"]) => void;
  setQuantity: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function cartLineId(product: MenuProduct, portion?: MenuPortionOption) {
  return portion ? `${product.slug}:${portion.id}` : product.slug;
}

export function cartLinePrice(line: CartLine) {
  return line.portion?.priceRupees ?? line.product.priceRupees;
}

function createCartLine(product: MenuProduct, quantity: number, portion?: MenuPortionOption): CartLine {
  return { id: cartLineId(product, portion), product, quantity, portion };
}

function restoreCart(value: unknown): CartLine[] | null {
  if (!Array.isArray(value)) return null;
  const restored: CartLine[] = [];
  for (const entry of value) {
    if (!entry || typeof entry !== "object") return null;
    const line = entry as { product?: { slug?: unknown }; quantity?: unknown; portion?: { id?: unknown } };
    if (typeof line.product?.slug !== "string" || !Number.isInteger(line.quantity) || Number(line.quantity) < 1) return null;
    const legacyPortionMatch = /^(.*)-(half|full)$/.exec(line.product.slug);
    const product = menuProducts.find((item) => item.slug === line.product?.slug) ??
      (legacyPortionMatch
        ? menuProducts.find((item) => item.slug === legacyPortionMatch[1] && item.portionOptions)
        : undefined);
    if (!product || product.available === false) return null;
    if ("portion" in line && (!line.portion || typeof line.portion.id !== "string")) return null;
    const portionId = line.portion && typeof line.portion.id === "string"
      ? line.portion.id
      : legacyPortionMatch?.[2];
    const portion = product.portionOptions
      ? portionId === undefined
        ? product.portionOptions[0]
        : product.portionOptions.find((option) => option.id === portionId)
      : undefined;
    if (product.portionOptions && !portion) return null;
    if (!product.portionOptions && portionId) return null;
    restored.push(createCartLine(product, Number(line.quantity), portion));
  }
  return restored;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("kaveri-cafe-cart");
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        const restored = restoreCart(parsed);
        if (!restored) {
          throw new Error("Saved bag data is invalid.");
        }
        setItems(restored);
      }
    } catch {
      setError("Your saved bag could not be restored. You can still add items during this visit.");
    } finally {
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    if (!isReady) return;
    try {
      window.localStorage.setItem("kaveri-cafe-cart", JSON.stringify(items));
    } catch {
      setError("Your bag is available for this visit but cannot be saved on this browser.");
    }
  }, [items, isReady]);

  const addItem = useCallback((product: MenuProduct, portionId?: MenuPortionOption["id"]) => {
    const portion = product.portionOptions?.find((option) => option.id === portionId);
    if (product.portionOptions && !portion) {
      setError("Choose a portion before adding this item.");
      return;
    }
    setError("");
    setItems((current) => {
      const id = cartLineId(product, portion);
      const existing = current.find((line) => line.id === id);
      if (existing) {
        return current.map((line) =>
          line.id === id ? { ...line, quantity: line.quantity + 1 } : line
        );
      }
      return [...current, createCartLine(product, 1, portion)];
    });
  }, []);

  const setQuantity = useCallback((lineId: string, quantity: number) => {
    setError("");
    setItems((current) =>
      quantity < 1
        ? current.filter((line) => line.id !== lineId)
        : current.map((line) => (line.id === lineId ? { ...line, quantity } : line))
    );
  }, []);

  const removeItem = useCallback(
    (lineId: string) => setQuantity(lineId, 0),
    [setQuantity]
  );

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((total, line) => total + line.quantity, 0),
      subtotal: items.reduce((total, line) => total + cartLinePrice(line) * line.quantity, 0),
      isReady,
      error,
      addItem,
      setQuantity,
      removeItem
    }),
    [items, isReady, error, addItem, setQuantity, removeItem]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
