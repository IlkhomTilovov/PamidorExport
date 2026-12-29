import type { Metadata } from "next";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { canonicalUrl, hreflangAlternates } from "@/lib/seo";
import type { Locale } from "@/i18n/config";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "legal.privacy" });
  return {
    title: t("title"),
    alternates: {
      canonical: canonicalUrl(locale as Locale, "/privacy"),
      languages: hreflangAlternates("/privacy"),
    },
  };
}

export default async function PrivacyPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations("legal.privacy");

  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="font-display text-3xl font-bold text-ink">{t("title")}</h1>
      <p className="mt-4 text-ink-secondary">{t("pending")}</p>
    </section>
  );
}
