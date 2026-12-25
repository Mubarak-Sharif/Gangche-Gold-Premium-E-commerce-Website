"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartContext";
import { formatPkr, waLink } from "@/lib/config";

export default function CartPage() {
  const { items, subtotal, remove, setQty } = useCart();
  const waMsg =
    "Assalam-o-Alaikum! Main ye order karna chahta hun:\n" +
    items.map((i) => `- ${i.name} ${i.variant} x ${i.qty} = ${formatPkr(i.price * i.qty)}`).join("\n") +
    `\nTotal: ${formatPkr(subtotal)} (delivery charges confirm kar dein)`;

  return (
    <main className="wrap py-12" style={{ maxWidth: 900 }}>
      <p className="eyebrow">Shopping Cart</p>
      <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">Aap ki Cart</h1>
      <div className="gold-line my-5" />
      {items.length === 0 ? (
        <div className="card p-8 text-center">
          <p className="text-lg font-semibold">Cart abhi khaali hai.</p>
          <p className="mt-2" style={{ color: "#55503f" }}>Shilajit ya Tumburuk select karke order shuru karein.</p>
          <Link href="/shop" className="btn btn-gold mt-5">Products Dekhein</Link>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-4">
            {items.map((i) => (
              <div key={`${i.slug}-${i.variant}`} className="card p-4 flex gap-4 items-center">
                <div className="relative shrink-0 overflow-hidden" style={{ width: 84, height: 84, borderRadius: 14 }}>
                  <Image src={i.image} alt={i.name} fill sizes="84px" style={{ objectFit: "cover" }} />
                </div>
                <div className="grow">
                  <p className="font-bold leading-snug">{i.name}</p>
                  <p className="text-sm" style={{ color: "#55503f" }}>Size {i.variant} · {formatPkr(i.price)}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button className="chip" style={{ padding: ".25rem .7rem" }} onClick={() => setQty(i.slug, i.variant, i.qty - 1)} aria-label="Quantity kam">−</button>
                    <strong>{i.qty}</strong>
                    <button className="chip" style={{ padding: ".25rem .7rem" }} onClick={() => setQty(i.slug, i.variant, i.qty + 1)} aria-label="Quantity zyada">+</button>
                    <button className="text-sm font-semibold ml-2" style={{ color: "#b3261e" }} onClick={() => remove(i.slug, i.variant)}>Remove</button>
                  </div>
                </div>
                <p className="font-extrabold" style={{ color: "#a97f22" }}>{formatPkr(i.price * i.qty)}</p>
              </div>
            ))}
          </div>
          <div className="card p-6 mt-6">
            <div className="flex justify-between text-lg"><span>Subtotal</span><strong>{formatPkr(subtotal)}</strong></div>
            <p className="text-sm mt-2" style={{ color: "#55503f" }}>Delivery charges order confirm karte waqt WhatsApp par bataye jayenge. Cash on Delivery available hai.</p>
            <div className="flex flex-col sm:flex-row gap-3 mt-5">
              <Link href="/checkout" className="btn btn-gold grow">Checkout Karein</Link>
              <a href={waLink(waMsg)} target="_blank" rel="noreferrer" className="btn btn-wa grow">WhatsApp par Order Bhejein</a>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
