import { Link } from "@/navigation";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { DesktopNav } from "./DesktopNav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";

export async function Header({ locale }: { locale: Locale }) {
  const t = await getTranslations("nav");

  const links = [
    { href: "/", label: t("home") },
    { href: "/products", label: t("products") },
    { href: "/about", label: t("about") },
    { href: "/contact", label: t("contact") },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-[var(--header-height)] max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          locale={locale}
          className="flex min-h-touch items-center font-display text-xl font-bold text-primary-dark"
        >
          PAMIDOR
        </Link>

        <DesktopNav locale={locale} links={links} />

        <div className="flex items-center gap-3">
          <LanguageSwitcher locale={locale} />

          <Link
            href="/request-quote"
            locale={locale}
            className="hidden min-h-touch items-center justify-center rounded-xl bg-tomato px-5 text-sm font-semibold text-white hover:bg-tomato-dark md:flex"
          >
            {t("cta")}
          </Link>

          <MobileMenu
            locale={locale}
            links={links}
            ctaLabel={t("cta")}
            openLabel={t("openMenu")}
            closeLabel={t("closeMenu")}
            languageLabel={t("language")}
          />
        </div>
      </div>
    </header>
  );
}
