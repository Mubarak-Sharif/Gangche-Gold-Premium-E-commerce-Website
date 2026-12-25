import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop | Shilajit & Tumburuk Prices in Pakistan",
  description: "Gangche Gold ke dono products ek jagah. Himalayan Shilajit Rs 1,300 se aur Tumburuk Herbal Sip Rs 1,200 se, Cash on Delivery all Pakistan.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <main className="wrap py-12">
      <p className="eyebrow text-center">Gangche Gold Shop</p>
      <h1 className="text-4xl sm:text-5xl font-extrabold text-center mt-2">Hamare Products</h1>
      <div className="gold-line mx-auto my-5" />
      <p className="text-center max-w-2xl mx-auto" style={{ color: "#55503f" }}>
        Sirf do products hain aur yehi hamari pehchan hai. Size select karein, price saaf nazar aayegi, order Cash on Delivery par ho jayega.
      </p>
      <div className="grid gap-6 md:grid-cols-2 mt-10">
        {PRODUCTS.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </main>
  );
}
