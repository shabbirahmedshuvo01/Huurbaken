"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Globe2, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export function AboutFaqView() {
  const { t } = useLanguage();
  const pillarIcons = [ShieldCheck, Globe2, Compass];

  return (
    <>
      {/* Header */}
      <section className="bg-[#0F2942] text-white py-14 sm:py-20 border-b border-[#1E3A5F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-[#1E3A5F] px-3.5 py-1 text-xs font-semibold text-amber-200">
            <span className="h-2 w-2 rounded-full bg-[#D97706]" />
            <span>{t.aboutFaqPage.badge}</span>
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            {t.aboutFaqPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            {t.aboutFaqPage.subtitle}
          </p>
        </div>
      </section>

      {/* Mission & Pillars */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-heading text-3xl font-extrabold text-[#0F172A]">
                {t.aboutFaqPage.missionTitle}
              </h2>
              {t.aboutFaqPage.missionParagraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-base text-[#475569] leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="lg:col-span-6 space-y-4">
              {t.aboutFaqPage.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx] ?? ShieldCheck;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 flex items-start gap-4"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F2942] text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Acquisition Criteria Matrix */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
            {t.aboutFaqPage.criteriaEyebrow}
          </span>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#0F172A]">
            {t.aboutFaqPage.criteriaTitle}
          </h2>
          <p className="mt-2 text-base text-[#475569]">
            {t.aboutFaqPage.criteriaSubtitle}
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white divide-y divide-slate-200">
            {t.aboutFaqPage.criteriaRows.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6 px-6 py-4"
              >
                <div className="font-heading text-sm font-bold text-[#0F2942]">
                  {row.label}
                </div>
                <div className="sm:col-span-2 text-sm text-[#475569]">
                  {row.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expanded Categorized FAQs */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
          {t.aboutFaqPage.faqCategories.map((cat, idx) => (
            <div key={idx}>
              <h2 className="font-heading text-2xl font-extrabold text-[#0F172A] mb-5">
                {cat.category}
              </h2>
              <FaqAccordion items={cat.items} />
            </div>
          ))}

          {/* Bottom CTA */}
          <div className="rounded-2xl bg-[#0F2942] text-white p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="font-heading text-2xl font-extrabold">
                {t.aboutFaqPage.ctaTitle}
              </h3>
              <p className="mt-1.5 text-sm text-slate-200">
                {t.aboutFaqPage.ctaSubtitle}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D97706] hover:bg-[#B45309] px-5 py-3.5 text-sm font-bold text-white transition-colors"
            >
              <span>{t.aboutFaqPage.ctaButton}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
