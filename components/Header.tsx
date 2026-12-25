"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartContext";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/products/himalayan-shilajit", label: "Shilajit" },
  { href: "/products/tumburuk-herbal-sip", label: "Tumburuk" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50" style={{ background: "rgba(16,16,16,.97)", color: "#f7f3e9" }}>
      <div className="text-center text-xs sm:text-sm py-2 px-3" style={{ background: "#d5a735", color: "#101010", fontWeight: 700 }}>
        Cash on Delivery all Pakistan · Order on WhatsApp 0340 5169129
      </div>
      <div className="wrap flex items-center justify-between py-3 gap-3">
        <Link href="/" className="flex items-center gap-2" aria-label="Gangche Gold home">
          <span aria-hidden style={{ color: "#d5a735", fontSize: 26, lineHeight: 1 }}>▲</span>
          <span>
            <span className="serif block" style={{ fontSize: 22, fontWeight: 800, letterSpacing: ".04em", color: "#d5a735" }}>GANGCHE GOLD</span>
            <span className="hidden sm:block text-[11px]" style={{ color: "#cfc7ae", letterSpacing: ".14em" }}>FROM THE MOUNTAINS OF GILGIT BALTISTAN</span>
          </span>
        </Link>
        <nav className="hidden lg:flex items-center gap-6 font-semibold text-sm">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:opacity-80">{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/track-order" className="hidden md:inline text-sm font-semibold hover:opacity-80">Track Order</Link>
          <Link href="/cart" className="btn btn-gold" style={{ padding: ".55rem 1.1rem" }} aria-label="Cart">
            Cart{count > 0 ? ` (${count})` : ""}
          </Link>
          <button className="lg:hidden text-2xl px-2" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden wrap pb-4 flex flex-col gap-1 font-semibold">
          {[...LINKS, { href: "/track-order", label: "Track Order" }, { href: "/faq", label: "FAQ" }].map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2" style={{ borderTop: "1px solid #2c2c2c" }}>
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
