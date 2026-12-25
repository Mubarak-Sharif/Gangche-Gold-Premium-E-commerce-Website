import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartContext";
import { SITE, waLink } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Gangche Gold | Himalayan Shilajit & Tumburuk from Gilgit Baltistan", template: "%s | Gangche Gold" },
  description:
    "Gangche Gold, From the Mountains of Gilgit Baltistan. Buy Himalayan Shilajit and Tumburuk Herbal Sip online in Pakistan with Cash on Delivery. Transparent prices, premium packing.",
  keywords: ["Gangche Gold", "Himalayan Shilajit Pakistan", "Buy Shilajit Online Pakistan", "Shilajit Price in Pakistan", "Tumburuk Herbal Sip", "Gilgit Baltistan Herbal Products"],
  openGraph: {
    type: "website",
    siteName: "Gangche Gold",
    title: "Gangche Gold | From the Mountains of Gilgit Baltistan",
    description: "Himalayan Shilajit aur Tumburuk Herbal Sip, Cash on Delivery all Pakistan.",
    images: [{ url: "/images/gangche-gold-hero.jpg", alt: "Gangche Gold Shilajit and Tumburuk" }],
  },
  robots: { index: true, follow: true },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Gangche Gold",
  slogan: SITE.tagline,
  url: SITE.url,
  logo: `${SITE.url}/images/gangche-gold-hero.jpg`,
  contactPoint: { "@type": "ContactPoint", telephone: "+923405169129", contactType: "sales", areaServed: "PK" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <CartProvider>
          <Header />
          {children}
          <Footer />
          <a
            href={waLink("Assalam-o-Alaikum! Gangche Gold products ki maloomat chahiye.")}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp par rabta karein"
            className="fixed bottom-5 right-5 z-50 flex items-center justify-center rounded-full shadow-lg"
            style={{ width: 58, height: 58, background: "#1faa55", color: "#fff", fontSize: 26 }}
          >
            ✆
          </a>
        </CartProvider>
      </body>
    </html>
  );
}
