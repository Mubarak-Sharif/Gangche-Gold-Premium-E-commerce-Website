import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ProductDetail from "@/components/ProductDetail";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, getProduct } from "@/lib/products";
import { SITE } from "@/lib/config";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.seoTitle,
    description: product.seoDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.seoTitle, description: product.seoDescription, images: [{ url: product.image, alt: product.imageAlt }] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const other = PRODUCTS.find((p) => p.slug !== slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.seoDescription,
    image: `${SITE.url}${product.image}`,
    brand: { "@type": "Brand", name: "Gangche Gold" },
    offers: product.variants.map((v) => ({
      "@type": "Offer",
      name: `${product.name} ${v.label}`,
      price: v.price,
      priceCurrency: "PKR",
      availability: "https://schema.org/InStock",
      url: `${SITE.url}/products/${product.slug}`,
    })),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${SITE.url}/shop` },
      { "@type": "ListItem", position: 3, name: product.shortName, item: `${SITE.url}/products/${product.slug}` },
    ],
  };

  return (
    <main className="wrap py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <nav className="text-sm mb-6" style={{ color: "#77705c" }} aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/shop">Shop</Link> / <strong style={{ color: "#101010" }}>{product.shortName}</strong>
      </nav>
      <ProductDetail product={product} />
      <section className="mt-14 max-w-3xl">
        <h2 className="text-3xl font-bold">Product ki kahani</h2>
        <div className="gold-line my-4" />
        {product.longDescription.map((para) => (
          <p key={para} className="leading-relaxed mb-4" style={{ color: "#44403a" }}>{para}</p>
        ))}
      </section>
      {other && (
        <section className="mt-14">
          <h2 className="text-3xl font-bold">Ye bhi dekhein</h2>
          <div className="gold-line my-4" />
          <div className="grid gap-6 md:grid-cols-2">
            <ProductCard product={other} />
          </div>
        </section>
      )}
    </main>
  );
}
