"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartItem = { slug: string; name: string; variant: string; price: number; qty: number; image: string };
type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  remove: (slug: string, variant: string) => void;
  setQty: (slug: string, variant: string, qty: number) => void;
  clear: () => void;
};
const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("gg_cart");
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem("gg_cart", JSON.stringify(items)); } catch {}
  }, [items]);

  const value = useMemo<CartCtx>(() => ({
    items,
    count: items.reduce((s, i) => s + i.qty, 0),
    subtotal: items.reduce((s, i) => s + i.price * i.qty, 0),
    add: (item, qty = 1) =>
      setItems((prev) => {
        const found = prev.find((i) => i.slug === item.slug && i.variant === item.variant);
        if (found) return prev.map((i) => (i === found ? { ...i, qty: i.qty + qty, price: item.price } : i));
        return [...prev, { ...item, qty }];
      }),
    remove: (slug, variant) => setItems((prev) => prev.filter((i) => !(i.slug === slug && i.variant === variant))),
    setQty: (slug, variant, qty) =>
      setItems((prev) => prev.map((i) => (i.slug === slug && i.variant === variant ? { ...i, qty: Math.max(1, qty) } : i))),
    clear: () => setItems([]),
  }), [items]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
