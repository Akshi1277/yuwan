import type { MetadataRoute } from "next";
import { products, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/products", "/about", "/contact", ...products.map((p) => `/products/${p.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
