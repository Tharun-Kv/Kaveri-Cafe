"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { menuProducts, type MenuProduct } from "@/lib/site-data";

type CartLine = { product: MenuProduct; quantity: number };
type CartContextValue = {
  items: CartLine[];
  count: number;
  subtotal: number;
  isReady: boolean;
  error: string;
  addItem: (product: MenuProduct) => void;
  setQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function restoreCart(value: unknown): CartLine[] | null {
  if (!Array.isArray(value)) return null;
  const restored: CartLine[] = [];
  for (const entry of value) {
    if (!entry || typeof entry !== "object") return null;
    const line = entry as { product?: { slug?: unknown }; quantity?: unknown };
    if (typeof line.product?.slug !== "string" || !Number.isInteger(line.quantity) || Number(line.quantity) < 1) return null;
    const product = menuProducts.find((item) => item.slug === line.product?.slug);
    if (!product || product.available === false) return null;
    restored.push({ product, quantity: Number(line.quantity) });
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

  const addItem = useCallback((product: MenuProduct) => {
    setError("");
    setItems((current) => {
      const existing = current.find((line) => line.product.slug === product.slug);
      if (existing) {
        return current.map((line) =>
          line.product.slug === product.slug ? { ...line, quantity: line.quantity + 1 } : line
        );
      }
      return [...current, { product, quantity: 1 }];
    });
  }, []);

  const setQuantity = useCallback((slug: string, quantity: number) => {
    setError("");
    setItems((current) =>
      quantity < 1
        ? current.filter((line) => line.product.slug !== slug)
        : current.map((line) => (line.product.slug === slug ? { ...line, quantity } : line))
    );
  }, []);

  const removeItem = useCallback(
    (slug: string) => setQuantity(slug, 0),
    [setQuantity]
  );

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((total, line) => total + line.quantity, 0),
      subtotal: items.reduce((total, line) => total + line.product.priceRupees * line.quantity, 0),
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
