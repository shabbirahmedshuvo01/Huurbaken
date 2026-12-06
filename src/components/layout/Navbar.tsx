"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/how-it-works", label: t.nav.howItWorks },
    { href: "/about-faq", label: t.nav.aboutFaq },
    { href: "/contact", label: t.nav.contact },
  ];

  const ctaHref =
    pathname === "/"
      ? "/#offer-form"
      : pathname === "/contact"
        ? "/contact#contact-offer-form"
        : "/contact";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942] rounded-lg"
          onClick={() => setMobileOpen(false)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo.svg"
            alt="Huurbaken"
            width={260}
            height={56}
            className="h-8 sm:h-10 w-auto"
          />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label={t.nav.mainNavLabel}>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#0F2942] underline decoration-[#D97706] decoration-2 underline-offset-8"
                    : "text-[#475569] hover:text-[#0F2942]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right controls: NL|EN switcher + Primary CTA */}
        <div className="hidden lg:flex items-center gap-3.5">
          <div
            role="group"
            aria-label={t.nav.langSwitchLabel}
            className="inline-flex items-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-1"
          >
            <button
              type="button"
              onClick={() => setLanguage("nl")}
              aria-pressed={language === "nl"}
              className={`rounded-md px-2.5 py-1 text-xs font-bold tracking-wide transition-colors cursor-pointer ${
                language === "nl"
                  ? "bg-[#0F2942] text-white shadow-xs"
                  : "text-[#475569] hover:text-[#0F2942]"
              }`}
            >
              NL
            </button>
            <span className="px-0.5 text-slate-300 text-xs select-none">|</span>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              className={`rounded-md px-2.5 py-1 text-xs font-bold tracking-wide transition-colors cursor-pointer ${
                language === "en"
                  ? "bg-[#0F2942] text-white shadow-xs"
                  : "text-[#475569] hover:text-[#0F2942]"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href={ctaHref}
            className="inline-flex items-center justify-center rounded-xl bg-[#D97706] hover:bg-[#B45309] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors"
          >
            {t.nav.cta}
          </Link>
        </div>

        {/* Mobile quick controls */}
        <div className="flex lg:hidden items-center gap-2">
          <div
            role="group"
            aria-label={t.nav.langSwitchLabel}
            className="inline-flex items-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLanguage("nl")}
              aria-pressed={language === "nl"}
              className={`rounded-md px-2 py-1 text-xs font-bold cursor-pointer ${
                language === "nl"
                  ? "bg-[#0F2942] text-white"
                  : "text-[#475569]"
              }`}
            >
              NL
            </button>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              className={`rounded-md px-2 py-1 text-xs font-bold cursor-pointer ${
                language === "en"
                  ? "bg-[#0F2942] text-white"
                  : "text-[#475569]"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? t.nav.menuCloseLabel : t.nav.menuOpenLabel
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0F2942] hover:bg-slate-50 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          <nav className="flex flex-col space-y-1" aria-label={t.nav.mobileNavLabel}>
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    isActive
                      ? "bg-slate-100 text-[#0F2942]"
                      : "text-[#475569] hover:bg-slate-50 hover:text-[#0F2942]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href={ctaHref}
            onClick={() => setMobileOpen(false)}
            className="block w-full rounded-xl bg-[#D97706] hover:bg-[#B45309] px-4 py-3 text-center text-sm font-bold text-white transition-colors"
          >
            {t.nav.cta}
          </Link>
        </div>
      )}
    </header>
  );
}
