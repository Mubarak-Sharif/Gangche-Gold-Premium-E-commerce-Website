"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SITE, waLink } from "@/lib/config";
import Logo from "./Logo";

export default function Footer() {
  const [year, setYear] = useState(2027);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer style={{ background: "#101010", color: "#e9e2cf" }} className="mt-8">
      <div className="wrap py-12 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3"><Logo size={52} /><p className="serif" style={{ color: "#d5a735", fontSize: 24, fontWeight: 800 }}>GANGCHE GOLD</p></div>
          <p className="text-sm leading-relaxed" style={{ color: "#bdb49a" }}>
            From the Mountains of Gilgit Baltistan. Sirf do products, Shilajit aur Tumburuk, transparent prices aur saaf packing ke saath.
          </p>
          <p className="text-sm mt-3">
            WhatsApp:{" "}
            <a href={waLink("Assalam-o-Alaikum! Gangche Gold products ki maloomat chahiye.")} target="_blank" rel="noreferrer" style={{ color: "#d5a735", fontWeight: 700 }}>
              {SITE.whatsappDisplay}
            </a>
          </p>
        </div>
        <nav className="flex flex-col gap-2 text-sm">
          <p className="font-bold mb-1" style={{ color: "#d5a735" }}>Products</p>
          <Link href="/products/himalayan-shilajit">Himalayan Shilajit</Link>
          <Link href="/products/tumburuk-herbal-sip">Tumburuk Herbal Sip</Link>
          <Link href="/shop">Shop All</Link>
          <Link href="/cart">Cart</Link>
        </nav>
        <nav className="flex flex-col gap-2 text-sm">
          <p className="font-bold mb-1" style={{ color: "#d5a735" }}>Company</p>
          <Link href="/about">About Us</Link>
          <Link href="/origin">Our Origin</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/track-order">Track Order</Link>
        </nav>
        <nav className="flex flex-col gap-2 text-sm">
          <p className="font-bold mb-1" style={{ color: "#d5a735" }}>Policies</p>
          <Link href="/shipping">Shipping Policy</Link>
          <Link href="/returns">Return Policy</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms and Conditions</Link>
        </nav>
      </div>
      <div className="wrap pb-8 text-xs flex flex-wrap gap-2 justify-between" style={{ color: "#8f876e" }}>
        <span>© {year} Gangche Gold. All rights reserved.</span>
        <span>Delivery all Pakistan · Cash on Delivery</span>
        <span>Made by Mubarak Sharif ❤️</span>
      </div>
    </footer>
  );
}
