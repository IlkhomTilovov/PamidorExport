import { getTranslations } from "next-intl/server";
import { Link } from "@/navigation";
import type { Locale } from "@/i18n/config";
import { LanguageSwitcher } from "./LanguageSwitcher";

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations("footer");
  const year = new Date().getFullYear();

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/products", label: t("nav.products") },
    { href: "/about", label: t("nav.about") },
    { href: "/contact", label: t("nav.contact") },
  ];

  const businessLinks = [
    { href: "/request-quote", label: t("business.requestQuote") },
    { href: "/contact", label: t("business.exportInquiries") },
    { href: "/about", label: t("business.buyerInformation") },
  ];

  return (
    <footer id="site-footer" className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-bold text-primary-dark">PAMIDOR</p>
            <p className="mt-2 text-sm font-medium text-ink-secondary">{t("tagline")}</p>
            <p className="mt-4 text-sm text-ink-secondary">{t("description")}</p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-semibold text-ink">{t("navHeading")}</h2>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    locale={locale}
                    className="flex min-h-touch items-center text-sm text-ink-secondary hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-ink">{t("contactHeading")}</h2>
            <p className="mt-4 text-sm text-ink-secondary">{t("contactUnavailable")}</p>
            <Link
              href="/request-quote"
              locale={locale}
              className="mt-3 flex min-h-touch items-center text-sm font-semibold text-primary hover:text-primary-dark"
            >
              {t("business.requestQuote")}
            </Link>
          </div>

          <nav aria-label="Business">
            <h2 className="text-sm font-semibold text-ink">{t("businessHeading")}</h2>
            <ul className="mt-4 space-y-3">
              {businessLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    locale={locale}
                    className="flex min-h-touch items-center text-sm text-ink-secondary hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-secondary">
            © {year} PAMIDOR. {t("rights")}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy"
              locale={locale}
              className="flex min-h-touch items-center text-xs text-ink-secondary hover:text-primary"
            >
              {t("privacy")}
            </Link>
            <Link
              href="/terms"
              locale={locale}
              className="flex min-h-touch items-center text-xs text-ink-secondary hover:text-primary"
            >
              {t("terms")}
            </Link>
            <LanguageSwitcher locale={locale} />
          </div>
        </div>
      </div>
    </footer>
  );
}
