import type { Metadata } from "next";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { Sprout, Scissors, ShieldCheck, Package, Fingerprint, Globe, Ship, Truck } from "lucide-react";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/Button";
import { BrandVisual } from "@/components/BrandVisual";
import { FeatureCard } from "@/components/FeatureCard";
import { InfoCard } from "@/components/InfoCard";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { getProducts } from "@/lib/api";
import { canonicalUrl, hreflangAlternates } from "@/lib/seo";
import type { ProductListItem } from "@/types";
import type { Locale } from "@/i18n/config";

const WHY_ICONS = [Sprout, Scissors, ShieldCheck, Package, Fingerprint, Globe];
const PROCESS_ICONS = [Sprout, Scissors, ShieldCheck, Package, Ship, Truck];

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "home.meta" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: canonicalUrl(locale as Locale, "/"),
      languages: hreflangAlternates("/"),
    },
  };
}

export default async function HomePage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations("home");

  let products: ProductListItem[] = [];
  try {
    products = await getProducts();
  } catch {
    products = [];
  }

  const whyItems = t.raw("whySection.items") as { title: string; description: string }[];
  const processSteps = t.raw("processSection.steps") as { label: string; description: string }[];

  return (
    <>
      <Hero locale={locale} />

      {/* Per the Admin Panel publishing workflow: the section only appears once real
          published products exist — never a developer-facing placeholder message. */}
      {products.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold text-ink">{t("productsSection.title")}</h2>
            <Button href={`/${locale}/products`} variant="secondary">
              {t("productsSection.viewAll")}
            </Button>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
        </section>
      )}

      <section className="bg-white px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <BrandVisual
            src={null}
            alt={t("farmSection.imageAlt")}
            icon={Sprout}
            tone="green"
            className="aspect-[4/3] w-full rounded-2xl"
          />
          <div>
            <h2 className="font-display text-3xl font-bold text-ink">{t("farmSection.title")}</h2>
            <p className="mt-4 text-ink-secondary">{t("farmSection.description")}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
        <div className="grid gap-8 sm:grid-cols-2">
          <InfoCard
            icon={ShieldCheck}
            title={t("qualitySection.title")}
            description={t("qualitySection.description")}
          />
          <InfoCard
            icon={Ship}
            title={t("exportSection.title")}
            description={t("exportSection.description")}
          />
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center font-display text-3xl font-bold text-ink">{t("whySection.title")}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyItems.map((item, index) => (
              <FeatureCard
                key={item.title}
                icon={WHY_ICONS[index] ?? Sprout}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <h2 className="text-center font-display text-3xl font-bold text-ink">{t("processSection.title")}</h2>
        <ProcessTimeline
          steps={processSteps.map((step, index) => ({
            ...step,
            icon: PROCESS_ICONS[index] ?? Sprout,
          }))}
        />
      </section>

      <section className="bg-primary-dark px-6 py-20 text-center text-white sm:py-24">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold">{t("finalCta.title")}</h2>
        <div className="mt-8">
          <Button href={`/${locale}/request-quote`} variant="primary">
            {t("finalCta.button")}
          </Button>
        </div>
      </section>
    </>
  );
}
