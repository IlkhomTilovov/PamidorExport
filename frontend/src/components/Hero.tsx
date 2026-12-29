import { getTranslations } from "next-intl/server";
import { Leaf } from "lucide-react";
import { Button } from "./Button";
import { BrandVisual } from "./BrandVisual";

export async function Hero({ locale }: { locale: string }) {
  const t = await getTranslations("home.hero");

  return (
    <section className="relative overflow-hidden px-6 py-24 sm:py-32">
      <BrandVisual
        src={null}
        alt={t("imageAlt")}
        icon={Leaf}
        tone="green"
        priority
        className="absolute inset-0 -z-20 h-full w-full"
      />
      {/* Dark overlay so headline/body text stays readable over any future photograph. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-primary-dark/70" />

      <div className="relative mx-auto max-w-4xl text-center">
        <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white drop-shadow-sm sm:text-5xl">
          {t("headline")}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/95">{t("subtitle")}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href={`/${locale}/request-quote`} variant="primary">
            {t("requestQuote")}
          </Button>
          <Button href={`/${locale}/products`} variant="ghost">
            {t("exploreProducts")}
          </Button>
        </div>
      </div>
    </section>
  );
}
