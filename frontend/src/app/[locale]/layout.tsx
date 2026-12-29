import type { ReactNode } from "react";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_URL, canonicalUrl, hreflangAlternates } from "@/lib/seo";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("title"),
      template: `%s — PAMIDOR`,
    },
    description: t("description"),
    alternates: {
      canonical: canonicalUrl(locale as Locale, "/"),
      languages: hreflangAlternates("/"),
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: canonicalUrl(locale as Locale, "/"),
      siteName: "PAMIDOR",
      locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
  };
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as Locale)) {
    notFound();
  }
  const typedLocale = locale as Locale;
  unstable_setRequestLocale(typedLocale);

  const messages = await getMessages();
  const t = await getTranslations({ locale: typedLocale, namespace: "a11y" });

  return (
    <html lang={typedLocale}>
      <body className="font-sans text-ink antialiased">
        <a href="#main-content" className="skip-link">
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider locale={typedLocale} messages={messages}>
          <Header locale={typedLocale} />
          <main id="site-main">
            <div id="main-content" tabIndex={-1}>
              {children}
            </div>
          </main>
          <Footer locale={typedLocale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
