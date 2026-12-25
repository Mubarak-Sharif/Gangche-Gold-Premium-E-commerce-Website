"use client";
// Phase 1 local store: orders, price overrides, coupons aur settings browser mein save hotay hain.
// Phase 2 mein yehi structure Supabase tables mein chala jayega (supabase/schema.sql tayyar hai).

export type OrderItem = { slug: string; name: string; variant: string; price: number; qty: number };
export type Order = {
  id: string;
  createdAt: string;
  customer: { name: string; phone: string; email?: string; address: string; city: string; province: string; postal?: string; notes?: string };
  items: OrderItem[];
  subtotal: number;
  shipping: number | null;
  discount: number;
  total: number;
  payment: "COD" | "ONLINE";
  paymentStatus: "pending" | "paid";
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
};

const KEYS = {
  orders: "gg_orders",
  prices: "gg_price_overrides",
  coupons: "gg_coupons",
  settings: "gg_settings",
};

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export const getOrders = () => read<Order[]>(KEYS.orders, []);
export const saveOrder = (o: Order) => write(KEYS.orders, [o, ...getOrders()]);
export const updateOrder = (id: string, patch: Partial<Order>) =>
  write(KEYS.orders, getOrders().map((o) => (o.id === id ? { ...o, ...patch } : o)));

export type PriceOverrides = Record<string, Record<string, number>>;
export const getPriceOverrides = () => read<PriceOverrides>(KEYS.prices, {});
export const setPriceOverride = (slug: string, variant: string, price: number) => {
  const all = getPriceOverrides();
  all[slug] = { ...(all[slug] || {}), [variant]: price };
  write(KEYS.prices, all);
};
export const priceFor = (slug: string, variant: string, base: number) =>
  getPriceOverrides()[slug]?.[variant] ?? base;

export type Coupon = { code: string; percent: number; active: boolean };
export const getCoupons = () => read<Coupon[]>(KEYS.coupons, []);
export const saveCoupons = (c: Coupon[]) => write(KEYS.coupons, c);

export type Settings = { shippingFee: number | null; whatsapp: string };
export const getSettings = () => read<Settings>(KEYS.settings, { shippingFee: null, whatsapp: "923405169129" });
export const saveSettings = (s: Settings) => write(KEYS.settings, s);

export function newOrderId() {
  const d = new Date();
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `GG-${stamp}-${Math.floor(1000 + Math.random() * 9000)}`;
}
