"use client";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { formatPkr, waLink } from "@/lib/config";
import { getOrders, type Order } from "@/lib/store";

function Confirmation() {
  const params = useSearchParams();
  const id = params.get("id") || "";
  const savedInDb = params.get("saved") === "1";
  const [order, setOrder] = useState<Order | null>(null);
  useEffect(() => { setOrder(getOrders().find((o) => o.id === id) || null); }, [id]);

  if (!order) {
    return (
      <main className="wrap py-12 text-center" style={{ maxWidth: 700 }}>
        <h1 className="text-4xl font-extrabold">Order Confirmation</h1>
        <p className="mt-4" style={{ color: "#55503f" }}>Order ki detail is device par nahi mili. Agar aap ne order place kiya tha to WhatsApp par rabta karein, hum check kar denge.</p>
        <Link href="/shop" className="btn btn-gold mt-6">Products Dekhein</Link>
      </main>
    );
  }

  const msg =
    `Assalam-o-Alaikum! Mera Gangche Gold order confirm kar dein.\nOrder ID: ${order.id}\nNaam: ${order.customer.name}\nPhone: ${order.customer.phone}\nAddress: ${order.customer.address}, ${order.customer.city}, ${order.customer.province}\n` +
    order.items.map((i) => `- ${i.name} ${i.variant} x ${i.qty} = ${formatPkr(i.price * i.qty)}`).join("\n") +
    `\nSubtotal: ${formatPkr(order.subtotal)}` +
    (order.discount ? `\nDiscount: -${formatPkr(order.discount)}` : "") +
    `\nDelivery: ${order.shipping === null ? "charges confirm kar dein" : formatPkr(order.shipping)}` +
    `\nTotal: ${formatPkr(order.total)}${order.shipping === null ? " + delivery" : ""}\nPayment: Cash on Delivery`;

  return (
    <main className="wrap py-12" style={{ maxWidth: 760 }}>
      <div className="card p-8 text-center">
        <p className="text-5xl" style={{ color: "#d5a735" }} aria-hidden>✓</p>
        <h1 className="text-4xl font-extrabold mt-2">Shukriya, order mil gaya!</h1>
        <p className="mt-3" style={{ color: "#55503f" }}>
          Aap ka Order ID hai <strong style={{ color: "#101010" }}>{order.id}</strong>.
          {savedInDb
            ? " Aap ka order hamaray system mein save ho gaya hai. Delivery charges confirm karne ke liye neeche wala button dabaa kar WhatsApp par bhi bhej dein."
            : " Aakhri step: neeche wala button dabaa kar ye order WhatsApp par bhej dein taake hum delivery charges ke saath foran confirm kar sakain."}
        </p>
        <a href={waLink(msg)} target="_blank" rel="noreferrer" className="btn btn-wa mt-6">WhatsApp par Order Confirm Karein</a>
      </div>
      <div className="card p-6 mt-6">
        <h2 className="text-2xl font-bold mb-3">Order detail</h2>
        {order.items.map((i) => (
          <div key={`${i.slug}-${i.variant}`} className="flex justify-between py-2 text-sm" style={{ borderBottom: "1px solid #f0e7cd" }}>
            <span>{i.name} {i.variant} × {i.qty}</span><strong>{formatPkr(i.price * i.qty)}</strong>
          </div>
        ))}
        <div className="flex justify-between mt-3"><span>Subtotal</span><span>{formatPkr(order.subtotal)}</span></div>
        {order.discount > 0 && <div className="flex justify-between"><span>Discount</span><span>− {formatPkr(order.discount)}</span></div>}
        <div className="flex justify-between"><span>Delivery</span><span>{order.shipping === null ? "WhatsApp par confirm" : formatPkr(order.shipping)}</span></div>
        <div className="flex justify-between text-xl font-extrabold mt-2"><span>Total (COD)</span><span style={{ color: "#a97f22" }}>{formatPkr(order.total)}</span></div>
        <p className="text-sm mt-4" style={{ color: "#55503f" }}>
          {order.customer.name} · {order.customer.phone}<br />
          {order.customer.address}, {order.customer.city}, {order.customer.province}
        </p>
        <div className="flex flex-wrap gap-3 mt-6">
          <Link href="/track-order" className="btn btn-dark">Order Track Karein</Link>
          <Link href="/shop" className="btn" style={{ border: "1.5px solid #d5a735" }}>Shopping Jaari Rakhein</Link>
        </div>
      </div>
    </main>
  );
}

export default function OrderConfirmationPage() {
  return <Suspense><Confirmation /></Suspense>;
}
