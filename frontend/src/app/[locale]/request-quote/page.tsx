import type { Metadata } from "next";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { RequestQuoteForm } from "@/components/RequestQuoteForm";
import { getProducts } from "@/lib/api";
import { canonicalUrl, hreflangAlternates } from "@/lib/seo";
import type { Locale } from "@/i18n/config";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "quoteForm.meta" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: canonicalUrl(locale as Locale, "/request-quote"),
      languages: hreflangAlternates("/request-quote"),
    },
  };
}

export default async function RequestQuotePage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations("quoteForm");

  const products = await getProducts().catch(() => []);

  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="font-display text-3xl font-bold text-ink">{t("title")}</h1>
      <p className="mt-3 text-ink-secondary">{t("description")}</p>

      <div className="mt-10 rounded-2xl border border-border bg-white p-8">
        <RequestQuoteForm products={products.map((p) => ({ id: p.id, name: p.name }))} />
      </div>
    </section>
  );
}
