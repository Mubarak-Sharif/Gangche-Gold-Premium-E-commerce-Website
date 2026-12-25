"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/products";
import { formatPkr, waLink } from "@/lib/config";
import { priceFor } from "@/lib/store";
import { useCart } from "./CartContext";

export default function ProductDetail({ product }: { product: Product }) {
  const { add } = useCart();
  const [variant, setVariant] = useState(product.variants[1] || product.variants[0]);
  const [price, setPrice] = useState(variant.price);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeImage, setActiveImage] = useState(product.gallery?.[0] || product.image);

  useEffect(() => {
    setPrice(priceFor(product.slug, variant.label, variant.price));
  }, [product.slug, variant]);

  const addToCart = () => {
    add({ slug: product.slug, name: product.name, variant: variant.label, price, image: product.image }, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div>
        <div className="card" style={{ background: "#f7f3e9" }}>
          <div className="relative" style={{ aspectRatio: "4/5" }}>
            <Image src={activeImage} alt={product.imageAlt} fill priority sizes="(max-width:1024px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </div>
        </div>
        {product.gallery && product.gallery.length > 1 && (
          <div className="flex gap-3 mt-3">
            {product.gallery.map((src, i) => (
              <button key={src} onClick={() => setActiveImage(src)} aria-label={`Product photo ${i + 1}`}
                className="relative overflow-hidden shrink-0"
                style={{ width: 76, height: 76, borderRadius: 14, border: activeImage === src ? "3px solid #d5a735" : "1px solid #e8e0cb", padding: 0, cursor: "pointer", background: "#fff" }}>
                <Image src={src} alt="" fill sizes="76px" style={{ objectFit: "cover" }} />
              </button>
            ))}
          </div>
        )}
      </div>
      <div>
        <p className="eyebrow">{product.tagline} · Gilgit Baltistan</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mt-2">{product.name}</h1>
        <div className="gold-line my-4" />
        <p className="leading-relaxed" style={{ color: "#44403a" }}>{product.description}</p>

        <p className="label mt-6">Size select karein</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Size">
          {product.variants.map((v) => (
            <button key={v.label} className={`chip ${variant.label === v.label ? "active" : ""}`} onClick={() => setVariant(v)}>
              {v.label}
            </button>
          ))}
        </div>

        <p className="mt-5">
          <span className="text-4xl font-extrabold" style={{ color: "#a97f22" }}>{formatPkr(price)}</span>
          <span className="ml-2 text-sm font-semibold" style={{ color: "#55503f" }}>{variant.label} pack</span>
        </p>
        <p className="text-sm mt-1" style={{ color: "#55503f" }}>
          Cash on Delivery all Pakistan. Delivery charges order confirm karte waqt WhatsApp par bataye jayenge.
        </p>

        <div className="flex items-center gap-3 mt-6">
          <span className="label" style={{ margin: 0 }}>Quantity</span>
          <div className="flex items-center gap-2">
            <button className="chip" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Quantity kam karein">−</button>
            <strong className="w-8 text-center">{qty}</strong>
            <button className="chip" onClick={() => setQty(Math.min(50, qty + 1))} aria-label="Quantity barhayein">+</button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <button className="btn btn-dark grow" onClick={addToCart}>{added ? "Cart mein add ho gaya ✓" : "Add to Cart"}</button>
          <Link href="/checkout" className="btn btn-gold grow" onClick={addToCart}>Buy Now</Link>
        </div>
        <a
          className="btn btn-wa w-full mt-3"
          target="_blank"
          rel="noreferrer"
          href={waLink(`Assalam-o-Alaikum! I am interested in ${product.name} ${variant.label} (${formatPkr(price)}). Please share more details.`)}
        >
          WhatsApp par order / maloomat
        </a>
        {added && (
          <p className="mt-3 text-sm font-semibold">
            <Link href="/cart" style={{ color: "#a97f22", textDecoration: "underline" }}>Cart dekhein aur checkout karein →</Link>
          </p>
        )}

        <h2 className="text-2xl font-bold mt-10 mb-2">Product details</h2>
        <table className="specs">
          <tbody>
            {product.specs.map((s) => (
              <tr key={s.label}><td>{s.label}</td><td>{s.value}</td></tr>
            ))}
          </tbody>
        </table>

        <h2 className="text-2xl font-bold mt-8 mb-2">Istimal ki hidayat</h2>
        <ul className="list-disc pl-5 leading-relaxed" style={{ color: "#44403a" }}>
          {product.usage.map((u) => <li key={u}>{u}</li>)}
        </ul>
        <h2 className="text-2xl font-bold mt-8 mb-2">Storage</h2>
        <p className="leading-relaxed" style={{ color: "#44403a" }}>{product.storage}</p>
      </div>
    </div>
  );
}
