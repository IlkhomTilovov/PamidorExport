import type { Metadata } from "next";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/Button";
import { getProducts } from "@/lib/api";
import { canonicalUrl, hreflangAlternates } from "@/lib/seo";
import type { ProductListItem } from "@/types";
import type { Locale } from "@/i18n/config";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "products.meta" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: canonicalUrl(locale as Locale, "/products"),
      languages: hreflangAlternates("/products"),
    },
  };
}

export default async function ProductsPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations("products");

  let products: ProductListItem[] = [];
  try {
    products = await getProducts();
  } catch {
    products = [];
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <h1 className="font-display text-3xl font-bold text-ink">{t("title")}</h1>

      {products.length > 0 ? (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-border bg-white px-8 py-16 text-center">
          <h2 className="font-display text-xl font-bold text-ink">{t("emptyTitle")}</h2>
          <p className="mx-auto mt-3 max-w-md text-ink-secondary">{t("emptyDescription")}</p>
          <div className="mt-6 flex justify-center">
            <Button href={`/${locale}/request-quote`} variant="secondary">
              {t("emptyCta")}
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
