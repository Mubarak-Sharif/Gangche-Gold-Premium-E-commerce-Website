"use client";
import { useState, type FormEvent } from "react";
import { formatPkr, waLink } from "@/lib/config";
import { getOrders, type Order } from "@/lib/store";

const STATUS_LABEL: Record<Order["status"], string> = {
  pending: "Pending, confirmation ka intezar",
  confirmed: "Confirmed, packing ho rahi hai",
  shipped: "Shipped, courier ke paas hai",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default function TrackOrderPage() {
  const [result, setResult] = useState<Order | null | "notfound">(null);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const id = String(fd.get("id") || "").trim().toLowerCase();
    const phone = String(fd.get("phone") || "").replace(/[\s-]/g, "");
    const found = getOrders().find(
      (o) => o.id.toLowerCase() === id && o.customer.phone.replace(/[\s-]/g, "").endsWith(phone.slice(-10))
    );
    setResult(found || "notfound");
  };
  return (
    <main className="wrap py-12" style={{ maxWidth: 700 }}>
      <p className="eyebrow">Track Order</p>
      <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">Apna Order Track Karein</h1>
      <div className="gold-line my-5" />
      <form onSubmit={submit} className="card p-6 grid gap-4">
        <div><label className="label" htmlFor="id">Order ID</label><input id="id" name="id" className="input" required placeholder="GG-20261225-1234" /></div>
        <div><label className="label" htmlFor="phone">Mobile number</label><input id="phone" name="phone" className="input" required placeholder="0340 5169129" inputMode="tel" /></div>
        <button className="btn btn-gold" type="submit">Status Dekhein</button>
      </form>
      {result === "notfound" && (
        <div className="card p-6 mt-6">
          <p className="font-semibold">Is Order ID aur number par order nahi mila.</p>
          <p className="text-sm mt-2" style={{ color: "#55503f" }}>
            Note: abhi order isi device/browser mein save hota hai. Agar aap ne doosre phone se order kiya tha ya detail yaad nahi,
            to WhatsApp par apna naam aur number bhej dein, hum status bata denge.
          </p>
          <a className="btn btn-wa mt-4" target="_blank" rel="noreferrer" href={waLink("Assalam-o-Alaikum! Mere Gangche Gold order ka status bata dein.")}>WhatsApp par Status Poochein</a>
        </div>
      )}
      {result && result !== "notfound" && (
        <div className="card p-6 mt-6">
          <p className="eyebrow">{result.id}</p>
          <h2 className="text-2xl font-bold mt-1">{STATUS_LABEL[result.status]}</h2>
          {result.items.map((i) => (
            <div key={`${i.slug}-${i.variant}`} className="flex justify-between py-2 text-sm" style={{ borderBottom: "1px solid #f0e7cd" }}>
              <span>{i.name} {i.variant} × {i.qty}</span><strong>{formatPkr(i.price * i.qty)}</strong>
            </div>
          ))}
          <div className="flex justify-between font-extrabold mt-3"><span>Total (COD)</span><span style={{ color: "#a97f22" }}>{formatPkr(result.total)}</span></div>
          <p className="text-sm mt-3" style={{ color: "#55503f" }}>Delivery charges aur courier detail WhatsApp confirmation mein batayi jati hai.</p>
        </div>
      )}
    </main>
  );
}
