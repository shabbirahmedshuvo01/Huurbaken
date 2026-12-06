"use client";

import React from "react";
import Link from "next/link";
import { Building2, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0F2942] text-slate-200 border-t border-[#1E3A5F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              {/* Inverse architectural icon mark */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
              >
                <rect width="64" height="64" rx="16" fill="#1E3A5F" />
                <path
                  d="M14 31L32 16.5L50 31"
                  stroke="#FFFFFF"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M18.5 27.5V49H45.5V27.5"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M27.5 49V39.5H36.5V49"
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="32" cy="29" r="4.5" fill="#D97706" />
              </svg>
              <span className="font-heading text-2xl font-extrabold tracking-tight">
                <span className="text-white">Huur</span>
                <span className="text-[#D97706]">baken</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              {t.footer.tagline}
            </p>
            <span className="mt-4 inline-flex items-center rounded-full bg-[#1E3A5F] px-3 py-1 text-xs font-semibold text-amber-300 border border-amber-500/30">
              {t.footer.demoBadge}
            </span>
          </div>

          {/* Düsseldorf Office */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#D97706]" />
              <span>{t.footer.officeHeading}</span>
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {t.footer.officeLines.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.navigationHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {t.nav.howItWorks}
                </Link>
              </li>
              <li>
                <Link
                  href="/about-faq"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {t.nav.aboutFaq}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Acquisition Markets */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#D97706]" />
              <span>{t.footer.marketsHeading}</span>
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {t.footer.marketsList.map((market, idx) => (
                <li key={idx}>{market}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Fictional demo notice */}
        <div className="mt-12 rounded-xl bg-[#1E3A5F]/60 border border-slate-600/40 p-4 text-xs text-slate-300 leading-relaxed">
          {t.footer.demoNotice}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#1E3A5F] pt-6 text-xs text-slate-400">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.marketsShortLine}</p>
        </div>
      </div>
    </footer>
  );
}
