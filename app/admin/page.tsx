"use client";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { PRODUCTS } from "@/lib/products";
import { SITE, formatPkr } from "@/lib/config";
import { getSupabase } from "@/lib/supabase";
import {
  getCoupons, getPriceOverrides, getSettings, saveCoupons, saveSettings,
  setPriceOverride, type Coupon,
} from "@/lib/store";

type DbOrderItem = { id: string; product_name: string; variant_label: string; unit_price_pkr: number; quantity: number };
type DbOrder = {
  id: string; order_code: string; created_at: string;
  customer_name: string; phone: string; address: string; city: string; province: string;
  postal_code: string | null; notes: string | null;
  subtotal_pkr: number; shipping_pkr: number | null; discount_pkr: number; total_pkr: number;
  payment_method: string; payment_status: string; status: string;
  order_items: DbOrderItem[];
};
const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

export default function AdminPage() {
  const [state, setState] = useState<"loading" | "no-env" | "login" | "denied" | "ready">("loading");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [orders, setOrders] = useState<DbOrder[]>([]);
  const [ordersError, setOrdersError] = useState("");
  const [overrides, setOverrides] = useState<Record<string, Record<string, number>>>({});
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [shippingFee, setShippingFee] = useState<string>("");
  const [newCoupon, setNewCoupon] = useState({ code: "", percent: 10 });
  const [saved, setSaved] = useState("");

  const refreshLocal = () => {
    setOverrides(getPriceOverrides());
    setCoupons(getCoupons());
    const s = getSettings();
    setShippingFee(s.shippingFee === null ? "" : String(s.shippingFee));
  };

  const loadOrders = useCallback(async () => {
    const supabase = getSupabase();
    if (!supabase) return;
    const { data, error } = await supabase
      .from("orders")
      .select("*, order_items(*)")
      .order("created_at", { ascending: false });
    if (error) { setOrdersError("Orders load nahi hue: " + error.message); return; }
    setOrdersError("");
    setOrders((data || []) as DbOrder[]);
  }, []);

  const checkAdmin = useCallback(async () => {
    const supabase = getSupabase();
    if (!supabase) { setState("no-env"); return; }
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { setState("login"); return; }
    const { data: profile } = await supabase
      .from("profiles").select("role").eq("id", session.user.id).single();
    if (profile?.role !== "admin") { setState("denied"); return; }
    setState("ready");
    refreshLocal();
    loadOrders();
  }, [loadOrders]);

  useEffect(() => { checkAdmin(); }, [checkAdmin]);

  const login = async (e: FormEvent) => {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return;
    setLoggingIn(true); setLoginError("");
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setLoggingIn(false);
    if (error) { setLoginError("Email ya password ghalat hai."); return; }
    setPassword("");
    checkAdmin();
  };

  const logout = async () => {
    await getSupabase()?.auth.signOut();
    setOrders([]);
    setState("login");
  };

  const updateDbOrder = async (id: string, patch: { status?: string; payment_status?: string }) => {
    const supabase = getSupabase();
    if (!supabase) return;
    const { error } = await supabase.from("orders").update(patch).eq("id", id);
    if (error) { setOrdersError("Update nahi hua: " + error.message); return; }
    loadOrders();
  };

  const stats = useMemo(() => ({
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
    revenue: orders.filter((o) => o.status === "delivered").reduce((s, o) => s + o.total_pkr, 0),
    codPending: orders.filter((o) => o.payment_status === "pending" && o.status !== "cancelled").reduce((s, o) => s + o.total_pkr, 0),
  }), [orders]);

  if (state !== "ready") {
    return (
      <main className="wrap py-16" style={{ maxWidth: 440 }}>
        <div className="card p-8 text-center">
          <p className="eyebrow">Gangche Gold Admin</p>
          <h1 className="text-3xl font-extrabold mt-2">Admin Login</h1>
          {state === "loading" && <p className="text-sm mt-3" style={{ color: "#55503f" }}>Check ho raha hai...</p>}
          {state === "no-env" && (
            <p className="text-sm mt-3" style={{ color: "#55503f" }}>
              Supabase connect nahi hai. Netlify mein <code>NEXT_PUBLIC_SUPABASE_URL</code> aur
              <code> NEXT_PUBLIC_SUPABASE_ANON_KEY</code> add karke dobara deploy karein.
            </p>
          )}
          {state === "denied" && (
            <>
              <p className="text-sm mt-3" style={{ color: "#b3261e" }}>
                Ye account admin nahi hai. Sirf owner ka admin account orders dekh sakta hai.
              </p>
              <button className="btn btn-dark w-full mt-4" onClick={logout}>Logout</button>
            </>
          )}
          {state === "login" && (
            <form onSubmit={login}>
              <p className="text-sm mt-3" style={{ color: "#55503f" }}>
                Apne admin email aur password se login karein.
              </p>
              <input type="email" className="input mt-5" placeholder="Admin email" value={email}
                onChange={(e) => setEmail(e.target.value)} required autoComplete="username" />
              <input type="password" className="input mt-3" placeholder="Admin password" value={password}
                onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
              {loginError && <p className="text-sm mt-3 font-semibold" style={{ color: "#b3261e" }} role="alert">{loginError}</p>}
              <button type="submit" className="btn btn-gold w-full mt-4" disabled={loggingIn}>
                {loggingIn ? "Login ho raha hai..." : "Login"}
              </button>
            </form>
          )}
        </div>
      </main>
    );
  }

  const flash = (msg: string) => { setSaved(msg); setTimeout(() => setSaved(""), 2500); };
  const refresh = refreshLocal;

  return (
    <main className="wrap py-10">
      <p className="eyebrow">Gangche Gold Admin</p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-4xl font-extrabold mt-1">Dashboard</h1>
        <div className="flex gap-2">
          <button className="btn btn-dark" onClick={loadOrders}>Orders Refresh</button>
          <button className="btn" style={{ border: "1.5px solid #d5a735" }} onClick={logout}>Logout</button>
        </div>
      </div>
      <div className="gold-line my-4" />
      <p className="text-sm max-w-3xl" style={{ color: "#55503f" }}>
        Orders database (Supabase) se aa rahe hain, customer bina login order karta hai.
        Neeche prices, coupons aur shipping settings abhi isi browser mein save hoti hain.
      </p>
      {saved && <p className="font-bold mt-3" style={{ color: "#178a44" }}>{saved}</p>}
      {ordersError && <p className="font-bold mt-3" style={{ color: "#b3261e" }} role="alert">{ordersError}</p>}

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
          <p className="mt-3" style={{ color: "#55503f" }}>Database mein abhi koi order nahi hai.</p>
        ) : (
          <div className="flex flex-col gap-4 mt-4">
            {orders.map((o) => (
              <div key={o.id} className="p-4 rounded-xl" style={{ border: "1px solid #e8e0cb" }}>
                <div className="flex flex-wrap justify-between gap-2">
                  <strong>{o.order_code}</strong>
                  <span className="text-sm" style={{ color: "#77705c" }}>{new Date(o.created_at).toLocaleString("en-PK")}</span>
                </div>
                <p className="text-sm mt-1">{o.customer_name} · {o.phone} · {o.address}, {o.city}, {o.province}{o.postal_code ? ` · ${o.postal_code}` : ""}</p>
                {o.notes && <p className="text-sm mt-1">Notes: {o.notes}</p>}
                <p className="text-sm mt-1">{o.order_items.map((i) => `${i.product_name} ${i.variant_label} × ${i.quantity} (${formatPkr(i.unit_price_pkr)})`).join(" · ")}</p>
                <p className="font-bold mt-1">Total: {formatPkr(o.total_pkr)} ({o.payment_method}){o.shipping_pkr === null ? " + delivery WhatsApp par confirm" : ""}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <select className="input" style={{ width: "auto" }} value={o.status}
                    onChange={(e) => updateDbOrder(o.id, { status: e.target.value })}>
                    {STATUSES.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
                  </select>
                  <select className="input" style={{ width: "auto" }} value={o.payment_status}
                    onChange={(e) => updateDbOrder(o.id, { payment_status: e.target.value })}>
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
        <p className="text-sm mt-1" style={{ color: "#55503f" }}>Yahan price change karne se is browser mein website ki price update ho jayegi. Sab customers ke liye permanent change <code>lib/products.ts</code> aur database prices dono mein karna hota hai.</p>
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
