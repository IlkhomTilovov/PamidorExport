"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

const LANGUAGE_NAMES: Record<Locale, string> = {
  en: "English",
  ru: "Русский",
  uz: "O'zbekcha",
};

export function LanguageSwitcher({
  locale,
  variant = "header",
}: {
  locale: Locale;
  variant?: "header" | "mobile";
}) {
  const pathname = usePathname() ?? `/${locale}`;
  const rest = pathname.split("/").slice(2).join("/");

  if (variant === "mobile") {
    return (
      <div role="group" aria-label="Language" className="flex gap-2">
        {locales.map((l) => {
          const isActive = l === locale;
          return (
            <NextLink
              key={l}
              href={`/${l}${rest ? `/${rest}` : ""}`}
              aria-label={LANGUAGE_NAMES[l]}
              aria-current={isActive ? "page" : undefined}
              className={`flex min-h-touch min-w-touch flex-1 items-center justify-center rounded-lg border text-sm font-semibold transition-colors ${
                isActive
                  ? "border-primary bg-primary text-white"
                  : "border-border text-ink-secondary hover:border-primary hover:text-primary"
              }`}
            >
              {l.toUpperCase()}
            </NextLink>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Language"
      className="hidden items-center gap-1 rounded-full border border-border bg-white p-1 sm:flex"
    >
      {locales.map((l) => {
        const isActive = l === locale;
        return (
          <NextLink
            key={l}
            href={`/${l}${rest ? `/${rest}` : ""}`}
            aria-label={LANGUAGE_NAMES[l]}
            aria-current={isActive ? "page" : undefined}
            className={`flex min-h-touch min-w-touch items-center justify-center rounded-full px-3 text-xs font-bold transition-colors ${
              isActive ? "bg-primary text-white" : "text-ink-secondary hover:text-primary"
            }`}
          >
            {l.toUpperCase()}
          </NextLink>
        );
      })}
    </div>
  );
}
