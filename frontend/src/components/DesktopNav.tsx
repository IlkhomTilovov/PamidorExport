"use client";

import { Link, usePathname } from "@/navigation";
import type { Locale } from "@/i18n/config";

interface NavItem {
  href: string;
  label: string;
}

export function DesktopNav({ locale, links }: { locale: Locale; links: NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            locale={locale}
            aria-current={isActive ? "page" : undefined}
            className={`flex min-h-touch items-center text-sm font-medium transition-colors ${
              isActive ? "text-primary" : "text-ink-secondary hover:text-primary"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
