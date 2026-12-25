import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";
import { PRODUCTS } from "@/lib/products";
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/shop", "/about", "/origin", "/contact", "/faq", "/shipping", "/returns", "/privacy", "/terms", "/track-order"];
  return [
    ...routes.map((r) => ({ url: `${SITE.url}${r}`, changeFrequency: "weekly" as const, priority: r === "" ? 1 : 0.7 })),
    ...PRODUCTS.map((p) => ({ url: `${SITE.url}/products/${p.slug}`, changeFrequency: "weekly" as const, priority: 0.9 })),
  ];
}
