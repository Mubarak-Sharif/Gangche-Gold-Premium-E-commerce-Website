"use client";
import { useEffect, useMemo, useState } from "react";
import { PRODUCTS } from "@/lib/products";
import { SITE, formatPkr } from "@/lib/config";
import {
  getCoupons, getOrders, getPriceOverrides, getSettings, saveCoupons, saveSettings,
  setPriceOverride, updateOrder, type Coupon, type Order,
} from "@/lib/store";

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [pass, setPass] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [overrides, setOverrides] = useState<Record<string, Record<string, number>>>({});
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [shippingFee, setShippingFee] = useState<string>("");
  const [newCoupon, setNewCoupon] = useState({ code: "", percent: 10 });
  const [saved, setSaved] = useState("");

  const refresh = () => {
    setOrders(getOrders());
    setOverrides(getPriceOverrides());
    setCoupons(getCoupons());
    const s = getSettings();
    setShippingFee(s.shippingFee === null ? "" : String(s.shippingFee));
  };
  useEffect(() => { if (unlocked) refresh(); }, [unlocked]);

  const stats = useMemo(() => ({
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
    revenue: orders.filter((o) => o.status === "delivered").reduce((s, o) => s + o.total, 0),
    codPending: orders.filter((o) => o.paymentStatus === "pending" && o.status !== "cancelled").reduce((s, o) => s + o.total, 0),
  }), [orders]);

  if (!unlocked) {
    return (
      <main className="wrap py-16" style={{ maxWidth: 440 }}>
        <div className="card p-8 text-center">
          <p className="eyebrow">Gangche Gold Admin</p>
          <h1 className="text-3xl font-extrabold mt-2">Admin Login</h1>
          <p className="text-sm mt-3" style={{ color: "#55503f" }}>
            Passcode Netlify environment variable <code>NEXT_PUBLIC_ADMIN_PASSCODE</code> se set hota hai.
            Default passcode deploy guide mein likha hai, live karne se pehle lazmi change karein.
          </p>
          <input type="password" className="input mt-5" placeholder="Admin passcode" value={pass}
            onChange={(e) => setPass(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && pass === SITE.adminPasscode) setUnlocked(true); }} />
          <button className="btn btn-gold w-full mt-4" onClick={() => (pass === SITE.adminPasscode ? setUnlocked(true) : alert("Passcode ghalat hai."))}>
            Login
          </button>
        </div>
      </main>
    );
  }

  const flash = (msg: string) => { setSaved(msg); setTimeout(() => setSaved(""), 2500); };

  return (
    <main className="wrap py-10">
      <p className="eyebrow">Gangche Gold Admin</p>
      <h1 className="text-4xl font-extrabold mt-1">Dashboard</h1>
      <div className="gold-line my-4" />
      <p className="text-sm max-w-3xl" style={{ color: "#55503f" }}>
        Note: Phase 1 mein orders, prices aur coupons isi browser mein save hotay hain. Asal multi-device admin
        Supabase connect karne par active hoga, us ki SQL file project mein <code>supabase/schema.sql</code> tayyar hai.
        Website par aanay walay asal orders WhatsApp confirmation se aate hain, wohi aap ka asal record hai.
      </p>
      {saved && <p className="font-bold mt-3" style={{ color: "#178a44" }}>{saved}</p>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-8">
        {[
          ["Total Orders", String(stats.total)],
          ["Pending Orders", String(stats.pending)],
          ["Delivered", String(stats.delivered)],
          ["Cancelled", String(stats.cancelled)],
          ["Delivered Revenue", formatPkr(stats.revenue)],
          ["COD Pending Amount", formatPkr(stats.codPending)],
        ].map(([label, value]) => (
          <div key={label} className="card p-5">
            <p className="text-sm font-semibold" style={{ color: "#77705c" }}>{label}</p>
            <p className="text-3xl font-extrabold mt-1" style={{ color: "#a97f22" }}>{value}</p>
          </div>
        ))}
      </div>

      <section className="card p-6 mt-8">
        <h2 className="text-2xl font-bold">Orders</h2>
        {orders.length === 0 ? (
          <p className="mt-3" style={{ color: "#55503f" }}>Is browser mein abhi koi order nahi hai.</p>
        ) : (
          <div className="flex flex-col gap-4 mt-4">
            {orders.map((o) => (
              <div key={o.id} className="p-4 rounded-xl" style={{ border: "1px solid #e8e0cb" }}>
                <div className="flex flex-wrap justify-between gap-2">
                  <strong>{o.id}</strong>
                  <span className="text-sm" style={{ color: "#77705c" }}>{new Date(o.createdAt).toLocaleString("en-PK")}</span>
                </div>
                <p className="text-sm mt-1">{o.customer.name} · {o.customer.phone} · {o.customer.address}, {o.customer.city}, {o.customer.province}</p>
                <p className="text-sm mt-1">{o.items.map((i) => `${i.name} ${i.variant} × ${i.qty}`).join(" · ")}</p>
                <p className="font-bold mt-1">Total: {formatPkr(o.total)} ({o.payment})</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <select className="input" style={{ width: "auto" }} value={o.status}
                    onChange={(e) => { updateOrder(o.id, { status: e.target.value as Order["status"] }); refresh(); }}>
                    <option value="pending">Pending</option><option value="confirmed">Confirmed</option>
                    <option value="shipped">Shipped</option><option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <select className="input" style={{ width: "auto" }} value={o.paymentStatus}
                    onChange={(e) => { updateOrder(o.id, { paymentStatus: e.target.value as Order["paymentStatus"] }); refresh(); }}>
                    <option value="pending">Payment Pending</option><option value="paid">Paid</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="card p-6 mt-8">
        <h2 className="text-2xl font-bold">Product Prices</h2>
        <p className="text-sm mt-1" style={{ color: "#55503f" }}>Yahan price change karne se is browser mein website ki price update ho jayegi. Sab customers ke liye permanent change <code>lib/products.ts</code> mein hota hai ya Phase 2 mein Supabase se.</p>
        {PRODUCTS.map((p) => (
          <div key={p.slug} className="mt-5">
            <h3 className="font-bold text-lg">{p.name}</h3>
            <div className="grid gap-3 sm:grid-cols-5 mt-2">
              {p.variants.map((v) => (
                <label key={v.label} className="text-sm font-semibold">
                  {v.label}
                  <input type="number" className="input mt-1" defaultValue={overrides[p.slug]?.[v.label] ?? v.price}
                    onBlur={(e) => { const n = Number(e.target.value); if (n > 0) { setPriceOverride(p.slug, v.label, n); refresh(); flash(`${p.shortName} ${v.label} price ${formatPkr(n)} save ho gayi.`); } }} />
                </label>
              ))}
            </div>
          </div>
        ))}
      </section>

      <div className="grid gap-8 lg:grid-cols-2 mt-8">
        <section className="card p-6">
          <h2 className="text-2xl font-bold">Coupons</h2>
          <div className="flex gap-2 mt-4">
            <input className="input" placeholder="Code, maslan GOLD10" value={newCoupon.code}
              onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() })} />
            <input type="number" className="input" style={{ width: 110 }} value={newCoupon.percent} min={1} max={90}
              onChange={(e) => setNewCoupon({ ...newCoupon, percent: Number(e.target.value) })} aria-label="Discount percent" />
            <button className="btn btn-dark shrink-0" onClick={() => {
              if (!newCoupon.code) return;
              const next = [...coupons.filter((c) => c.code !== newCoupon.code), { code: newCoupon.code, percent: newCoupon.percent, active: true }];
              saveCoupons(next); setCoupons(next); setNewCoupon({ code: "", percent: 10 }); flash("Coupon save ho gaya.");
            }}>Add</button>
          </div>
          {coupons.map((c) => (
            <div key={c.code} className="flex justify-between items-center py-2" style={{ borderBottom: "1px solid #f0e7cd" }}>
              <span><strong>{c.code}</strong> · {c.percent}% off · {c.active ? "Active" : "Off"}</span>
              <button className="text-sm font-bold" style={{ color: "#b3261e" }}
                onClick={() => { const next = coupons.filter((x) => x.code !== c.code); saveCoupons(next); setCoupons(next); }}>Delete</button>
            </div>
          ))}
        </section>

        <section className="card p-6">
          <h2 className="text-2xl font-bold">Settings</h2>
          <label className="label mt-4" htmlFor="shipping">Shipping fee (Rs), khaali chorne par WhatsApp par confirm hoga</label>
          <div className="flex gap-2">
            <input id="shipping" type="number" className="input" placeholder="Maslan 250" value={shippingFee}
              onChange={(e) => setShippingFee(e.target.value)} />
            <button className="btn btn-dark shrink-0" onClick={() => {
              const fee = shippingFee.trim() === "" ? null : Number(shippingFee);
              saveSettings({ shippingFee: fee, whatsapp: getSettings().whatsapp });
              flash(fee === null ? "Shipping fee hata di, ab WhatsApp par confirm hoga." : `Shipping fee ${formatPkr(fee)} set ho gayi.`);
            }}>Save</button>
          </div>
          <p className="text-sm mt-4" style={{ color: "#55503f" }}>
            WhatsApp number: <strong>{SITE.whatsappDisplay}</strong> (change karna ho to <code>lib/config.ts</code> mein hai).
            Online payment gateway abhi connect nahi hai, checkout par woh option disabled hai taake koi fake payment na ho.
          </p>
        </section>
      </div>
    </main>
  );
}
