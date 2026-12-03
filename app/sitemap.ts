import type { MetadataRoute } from "next";
import { categories } from "@/lib/categories";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://notakilat.id";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/nota", "/kategori", "/upgrade", "/tentang", "/kontak", "/kebijakan-privasi", "/syarat-ketentuan"];
  const staticRoutes = paths.map((p) => ({
    url: `${siteUrl}${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8
  }));
  const categoryRoutes = categories.map((c) => ({
    url: `${siteUrl}/nota-${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9
  }));
  return [...staticRoutes, ...categoryRoutes];
}
