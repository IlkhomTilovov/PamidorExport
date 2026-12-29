import { locales, type Locale } from "@/i18n/config";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pamidor.example.com";

/** Builds the `alternates.languages` map (hreflang) for a path shared across all locales. */
export function hreflangAlternates(path: string) {
  const clean = path === "/" ? "" : path;
  const languages: Record<string, string> = {};

  for (const l of locales) {
    languages[l] = `${SITE_URL}/${l}${clean}`;
  }
  languages["x-default"] = `${SITE_URL}/en${clean}`;

  return languages;
}

export function canonicalUrl(locale: Locale, path: string) {
  const clean = path === "/" ? "" : path;
  return `${SITE_URL}/${locale}${clean}`;
}
