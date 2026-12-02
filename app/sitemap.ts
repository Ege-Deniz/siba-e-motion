import type { MetadataRoute } from "next";
import { models } from "@/lib/catalog";

const base = "https://siba-e-motion.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ["en", "tr"];
  const paths = ["", "/models", "/range", "/price-list", "/about", "/contact"];
  const pages = locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${base}/${locale}${path}`,
      lastModified: new Date("2026-12-02"),
    })),
  );
  const vehicles = locales.flatMap((locale) =>
    models.map((model) => ({
      url: `${base}/${locale}/models/${model.slug}`,
      lastModified: new Date("2026-12-02"),
    })),
  );
  return [...pages, ...vehicles];
}
