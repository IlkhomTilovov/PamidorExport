import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { SITE_URL, hreflangAlternates } from "@/lib/seo";

const PATHS = ["/", "/products", "/about", "/contact", "/request-quote", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const path of PATHS) {
    for (const locale of locales) {
      const clean = path === "/" ? "" : path;
      entries.push({
        url: `${SITE_URL}/${locale}${clean}`,
        lastModified: new Date(),
        alternates: { languages: hreflangAlternates(path) },
      });
    }
  }

  return entries;
}
