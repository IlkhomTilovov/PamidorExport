"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/navigation";
import type { Locale } from "@/i18n/config";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface NavItem {
  href: string;
  label: string;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu({
  locale,
  links,
  ctaLabel,
  openLabel,
  closeLabel,
  languageLabel,
}: {
  locale: Locale;
  links: NavItem[];
  ctaLabel: string;
  openLabel: string;
  closeLabel: string;
  languageLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close automatically if the route changes (e.g. browser back/forward).
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const siteMain = document.getElementById("site-main");
    const siteFooter = document.getElementById("site-footer");

    if (open) {
      document.body.classList.add("mobile-menu-open");
      siteMain?.setAttribute("inert", "");
      siteFooter?.setAttribute("inert", "");

      const firstFocusable = panelRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      firstFocusable?.focus();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          close();
          return;
        }

        if (event.key === "Tab" && panelRef.current) {
          const focusable = Array.from(
            panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
          );
          if (focusable.length === 0) return;

          const first = focusable[0];
          const last = focusable[focusable.length - 1];

          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
        document.body.classList.remove("mobile-menu-open");
        siteMain?.removeAttribute("inert");
        siteFooter?.removeAttribute("inert");
      };
    }

    return undefined;
  }, [open]);

  function close() {
    setOpen(false);
    buttonRef.current?.focus();
  }

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-touch min-w-touch items-center justify-center rounded-lg text-ink hover:text-primary"
      >
        {open ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
      </button>

      {open &&
        createPortal(
          <>
            <div
              aria-hidden="true"
              onClick={close}
              className="fixed inset-0 z-40 animate-fade-in bg-ink/40"
            />
            <div
            id="mobile-nav-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={openLabel}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs animate-slide-in flex-col gap-8 overflow-y-auto bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold text-primary-dark">PAMIDOR</span>
              <button
                type="button"
                aria-label={closeLabel}
                onClick={close}
                className="flex min-h-touch min-w-touch items-center justify-center rounded-lg text-ink hover:text-primary"
              >
                <X aria-hidden="true" className="h-6 w-6" />
              </button>
            </div>

            <nav aria-label="Mobile primary" className="flex flex-col gap-1">
              {links.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    locale={locale}
                    aria-current={isActive ? "page" : undefined}
                    onClick={close}
                    className={`flex min-h-touch items-center rounded-lg px-3 text-base font-medium transition-colors ${
                      isActive ? "bg-primary/10 text-primary" : "text-ink hover:bg-surface"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-secondary">
                {languageLabel}
              </p>
              <LanguageSwitcher locale={locale} variant="mobile" />
            </div>

            <Link
              href="/request-quote"
              locale={locale}
              onClick={close}
              className="mt-auto flex min-h-touch items-center justify-center rounded-xl bg-tomato px-5 py-3 text-sm font-semibold text-white hover:bg-tomato-dark"
            >
              {ctaLabel}
            </Link>
          </div>
          </>,
          document.body
        )}
    </div>
  );
}
