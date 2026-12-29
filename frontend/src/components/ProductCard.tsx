import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { ProductListItem } from "@/types";
import { Button } from "./Button";

export async function ProductCard({ product, locale }: { product: ProductListItem; locale: string }) {
  const t = await getTranslations("products");
  const image = product.images[0];

  const availabilityLabel: Record<ProductListItem["availability_status"], string> = {
    in_stock: t("availabilityValues.inStock"),
    limited: t("availabilityValues.limited"),
    out_of_season: t("availabilityValues.outOfSeason"),
    coming_soon: t("availabilityValues.comingSoon"),
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] bg-surface">
        {image ? (
          <Image
            src={image.file_url}
            alt={image.alt_text ?? product.name}
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-4 text-center text-sm text-ink-secondary">
            {product.name}
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-display text-lg font-bold text-ink">{product.name}</h3>
        {product.variety && <p className="mt-1 text-sm text-ink-secondary">{product.variety}</p>}

        <dl className="mt-4 space-y-1 text-sm text-ink-secondary">
          {product.grade && (
            <div className="flex justify-between">
              <dt>{t("grade")}</dt>
              <dd className="font-medium text-ink">{product.grade}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt>{t("availability")}</dt>
            <dd className="font-medium text-ink">{availabilityLabel[product.availability_status]}</dd>
          </div>
        </dl>

        <div className="mt-6">
          <Button href={`/${locale}/products/${product.slug}`} variant="secondary">
            {t("viewDetails")}
          </Button>
        </div>
      </div>
    </div>
  );
}
