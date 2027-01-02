"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { useCart } from "@/components/CartContext";
import { formatPkr } from "@/lib/config";
import { getCoupons, getSettings, newOrderId, saveOrder, type Order } from "@/lib/store";
import { getSupabase } from "@/lib/supabase";

const PROVINCES = ["Punjab", "Sindh", "Khyber Pakhtunkhwa", "Balochistan", "Gilgit Baltistan", "Azad Kashmir", "Islamabad Capital Territory"];

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [shipping, setShipping] = useState<number | null>(null);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");
  const [error, setError] = useState("");
  const [placing, setPlacing] = useState(false);

  useEffect(() => { setShipping(getSettings().shippingFee); }, []);
  const total = subtotal - discount + (shipping ?? 0);

  const applyCoupon = () => {
    const coupon = getCoupons().find((c) => c.active && c.code.toLowerCase() === couponCode.trim().toLowerCase());
    if (!coupon) { setDiscount(0); setCouponMsg("Ye coupon code durust nahi hai."); return; }
    const d = Math.round((subtotal * coupon.percent) / 100);
    setDiscount(d);
    setCouponMsg(`Coupon lag gaya, ${coupon.percent}% discount (${formatPkr(d)}).`);
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) || "").trim();
    const customer = {
      name: get("name"), phone: get("phone"), email: get("email") || undefined,
      address: get("address"), city: get("city"), province: get("province"),
      postal: get("postal") || undefined, notes: get("notes") || undefined,
    };
    if (customer.name.length < 3) return setError("Apna poora naam likhein.");
    if (!/^(\+92|0)3\d{9}$/.test(customer.phone.replace(/[\s-]/g, ""))) return setError("Durust Pakistani mobile number likhein, maslan 0340 5169129.");
    if (customer.address.length < 10) return setError("Poora delivery address likhein taake parcel asani se pohanchay.");
    if (!customer.city || !customer.province) return setError("Sheher aur province select karein.");
    if (items.length === 0) return setError("Cart khaali hai, pehle product add karein.");
    setError("");
    setPlacing(true);
    // Pehle Supabase mein guest order save karne ki koshish hoti hai (bina login).
    // Prices database se aati hain. Agar env na ho ya RPC fail ho jaye to order
    // local save + WhatsApp confirmation se phir bhi mukammal hota hai, order zaya nahi hota.
    let dbOrderCode: string | null = null;
    let dbTotal: number | null = null;
    try {
      const supabase = getSupabase();
      if (supabase) {
        const notes = [customer.notes, discount > 0 ? `Coupon ${couponCode.trim().toUpperCase()} discount Rs ${discount}` : ""]
          .filter(Boolean).join(" | ") || null;
        const { data, error: rpcError } = await supabase.rpc("place_order", {
          p_customer_name: customer.name,
          p_phone: customer.phone,
          p_address: customer.address,
          p_city: customer.city,
          p_province: customer.province,
          p_postal_code: customer.postal || null,
          p_notes: notes,
          p_items: items.map((i) => ({ slug: i.slug, variant_label: i.variant, quantity: i.qty })),
        });
        const row = Array.isArray(data) ? data[0] : data;
        if (!rpcError && row?.order_code) { dbOrderCode = row.order_code; dbTotal = row.total_pkr; }
      }
    } catch { /* WhatsApp fallback neeche hai */ }
    const order: Order = {
      id: dbOrderCode || newOrderId(),
      createdAt: new Date().toISOString(),
      customer,
      items: items.map((i) => ({ slug: i.slug, name: i.name, variant: i.variant, price: i.price, qty: i.qty })),
      subtotal, shipping, discount, total: dbTotal !== null ? dbTotal - discount + (shipping ?? 0) : total,
      payment: "COD", paymentStatus: "pending", status: "pending",
    };
    saveOrder(order);
    clear();
    router.push(`/order-confirmation?id=${order.id}${dbOrderCode ? "&saved=1" : ""}`);
  };

  if (items.length === 0) {
    return (
      <main className="wrap py-12 text-center" style={{ maxWidth: 700 }}>
        <h1 className="text-4xl font-extrabold">Checkout</h1>
        <div className="card p-8 mt-6">
          <p className="font-semibold">Cart khaali hai, checkout ke liye pehle product add karein.</p>
          <Link href="/shop" className="btn btn-gold mt-5">Products Dekhein</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="wrap py-12">
      <p className="eyebrow">Checkout</p>
      <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">Order Mukammal Karein</h1>
      <div className="gold-line my-5" />
      <form onSubmit={submit} className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3 card p-6">
          <h2 className="text-2xl font-bold mb-4">Delivery details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="name">Poora naam *</label><input id="name" name="name" className="input" required autoComplete="name" /></div>
            <div><label className="label" htmlFor="phone">Mobile number (WhatsApp) *</label><input id="phone" name="phone" className="input" required inputMode="tel" placeholder="0340 5169129" autoComplete="tel" /></div>
            <div className="sm:col-span-2"><label className="label" htmlFor="email">Email (optional)</label><input id="email" name="email" type="email" className="input" autoComplete="email" /></div>
            <div className="sm:col-span-2"><label className="label" htmlFor="address">Poora address *</label><textarea id="address" name="address" className="input" rows={3} required placeholder="Ghar / gali / mohalla / mashhoor jagah" autoComplete="street-address" /></div>
            <div><label className="label" htmlFor="city">Sheher *</label><input id="city" name="city" className="input" required autoComplete="address-level2" /></div>
            <div>
              <label className="label" htmlFor="province">Province *</label>
              <select id="province" name="province" className="input" required defaultValue="">
                <option value="" disabled>Select karein</option>
                {PROVINCES.map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div><label className="label" htmlFor="postal">Postal code (optional)</label><input id="postal" name="postal" className="input" inputMode="numeric" /></div>
            <div><label className="label" htmlFor="notes">Order notes (optional)</label><input id="notes" name="notes" className="input" /></div>
          </div>

          <h2 className="text-2xl font-bold mt-8 mb-3">Payment method</h2>
          <label className="flex gap-3 items-start p-4 rounded-xl cursor-pointer" style={{ border: "1.5px solid #d5a735", background: "#fdf8ea" }}>
            <input type="radio" name="payment" value="COD" defaultChecked className="mt-1" />
            <span><strong>Cash on Delivery (COD)</strong><span className="block text-sm" style={{ color: "#55503f" }}>Product milne par courier ko payment dein. All Pakistan.</span></span>
          </label>
          <label className="flex gap-3 items-start p-4 rounded-xl mt-3" style={{ border: "1.5px solid #e3d9bd", opacity: .65 }}>
            <input type="radio" name="payment" value="ONLINE" disabled className="mt-1" />
            <span><strong>Online Payment (jald aa raha hai)</strong><span className="block text-sm" style={{ color: "#55503f" }}>Payment gateway connect hote hi ye option active ho jayega. Abhi online payment ke liye WhatsApp par rabta karein.</span></span>
          </label>
          {error && <p className="mt-4 font-semibold" style={{ color: "#b3261e" }} role="alert">{error}</p>}
        </div>

        <aside className="lg:col-span-2 card p-6 h-fit">
          <h2 className="text-2xl font-bold mb-4">Order summary</h2>
          {items.map((i) => (
            <div key={`${i.slug}-${i.variant}`} className="flex justify-between gap-3 py-2 text-sm" style={{ borderBottom: "1px solid #f0e7cd" }}>
              <span>{i.name} <strong>{i.variant}</strong> × {i.qty}</span>
              <strong>{formatPkr(i.price * i.qty)}</strong>
            </div>
          ))}
          <div className="flex gap-2 mt-4">
            <input className="input" placeholder="Coupon code" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} aria-label="Coupon code" />
            <button type="button" className="btn btn-dark shrink-0" onClick={applyCoupon}>Apply</button>
          </div>
          {couponMsg && <p className="text-sm mt-2 font-semibold">{couponMsg}</p>}
          <div className="mt-4 space-y-2">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPkr(subtotal)}</span></div>
            {discount > 0 && <div className="flex justify-between" style={{ color: "#178a44" }}><span>Discount</span><span>− {formatPkr(discount)}</span></div>}
            <div className="flex justify-between"><span>Delivery charges</span><span>{shipping === null ? "WhatsApp par confirm" : formatPkr(shipping)}</span></div>
            <div className="flex justify-between text-xl font-extrabold pt-2" style={{ borderTop: "2px solid #e8e0cb" }}>
              <span>Total payable</span><span style={{ color: "#a97f22" }}>{formatPkr(total)}{shipping === null ? " + delivery" : ""}</span>
            </div>
          </div>
          <button type="submit" className="btn btn-gold w-full mt-6" disabled={placing}>
            {placing ? "Order place ho raha hai..." : "Order Place Karein (COD)"}
          </button>
          <p className="text-xs mt-3 text-center" style={{ color: "#77705c" }}>
            Order ke baad ek confirmation page aayega jahan se WhatsApp par order bhejna hoga, taake hum foran confirm kar sakain.
          </p>
        </aside>
      </form>
    </main>
  );
}
