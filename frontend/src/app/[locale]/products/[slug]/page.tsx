import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { getProductBySlug } from "@/lib/api";
import { RequestQuoteForm } from "@/components/RequestQuoteForm";
import { canonicalUrl, hreflangAlternates } from "@/lib/seo";
import type { Locale } from "@/i18n/config";

export async function generateMetadata({
  params: { slug, locale },
}: {
  params: { slug: string; locale: string };
}): Promise<Metadata> {
  const product = await getProductBySlug(slug).catch(() => null);
  if (!product) return {};

  const title = product.seo_title || product.name;
  const description = product.seo_description || product.description || undefined;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl(locale as Locale, `/products/${slug}`),
      languages: hreflangAlternates(`/products/${slug}`),
    },
  };
}

export default async function ProductDetailPage({
  params: { slug, locale },
}: {
  params: { slug: string; locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations("products");

  const product = await getProductBySlug(slug).catch(() => null);
  if (!product) {
    notFound();
  }

  const image = product.images[0];

  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
          {image && (
            <Image
              src={image.file_url}
              alt={image.alt_text ?? product.name}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          )}
        </div>

        <div>
          <h1 className="font-display text-3xl font-bold text-ink">{product.name}</h1>
          {product.variety && <p className="mt-2 text-ink-secondary">{product.variety}</p>}
          {product.description && <p className="mt-6 text-ink-secondary">{product.description}</p>}

          <dl className="mt-8 space-y-3 border-t border-border pt-6 text-sm">
            {product.grade && <Row label={t("grade")} value={product.grade} />}
            {product.packaging_options && <Row label={t("packaging")} value={product.packaging_options} />}
            {product.minimum_order_quantity && (
              <Row label={t("moq")} value={product.minimum_order_quantity} />
            )}
            {product.growing_location && <Row label="Growing Location" value={product.growing_location} />}
          </dl>
        </div>
      </div>

      <div className="mt-16 rounded-2xl border border-border bg-white p-8">
        <h2 className="font-display text-xl font-bold text-ink">{t("requestQuote")}</h2>
        <div className="mt-6">
          <RequestQuoteForm productId={product.id} lockedProductName={product.name} />
        </div>
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-ink-secondary">{label}</dt>
      <dd className="font-medium text-ink">{value}</dd>
    </div>
  );
}
