"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/products";
import { formatPkr } from "@/lib/config";
import { priceFor } from "@/lib/store";

export default function ProductCard({ product }: { product: Product }) {
  const [prices, setPrices] = useState(product.variants.map((v) => v.price));
  useEffect(() => {
    setPrices(product.variants.map((v) => priceFor(product.slug, v.label, v.price)));
  }, [product]);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return (
    <article className="card flex flex-col">
      <Link href={`/products/${product.slug}`} aria-label={product.name}>
        <div className="relative" style={{ aspectRatio: "1/1", background: "#101010" }}>
          <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width:768px) 100vw, 50vw" style={{ objectFit: "cover" }} />
        </div>
      </Link>
      <div className="p-5 flex flex-col gap-2 grow">
        <p className="eyebrow">{product.tagline}</p>
        <h3 className="text-2xl font-bold leading-tight">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "#55503f" }}>{product.description}</p>
        <p className="mt-auto pt-2">
          <span className="font-extrabold text-lg" style={{ color: "#a97f22" }}>{formatPkr(min)} – {formatPkr(max)}</span>
          <span className="block text-xs" style={{ color: "#77705c" }}>Sizes: {product.variants.map((v) => v.label).join(" · ")}</span>
        </p>
        <div className="flex gap-2 mt-2">
          <Link href={`/products/${product.slug}`} className="btn btn-dark grow">Order Karein</Link>
          <Link href={`/products/${product.slug}`} className="btn grow" style={{ borderColor: "#d5a735", borderWidth: 1.5 }}>Details</Link>
        </div>
      </div>
    </article>
  );
}
