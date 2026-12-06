"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Landmark,
  Scale,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function HowItWorksView() {
  const { t } = useLanguage();

  return (
    <>
      {/* Header Banner */}
      <section className="bg-[#0F2942] text-white py-14 sm:py-20 border-b border-[#1E3A5F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-[#1E3A5F] px-3.5 py-1 text-xs font-semibold text-amber-200">
            <Scale className="h-3.5 w-3.5 text-[#D97706]" />
            <span>{t.howItWorksPage.badge}</span>
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            {t.howItWorksPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            {t.howItWorksPage.subtitle}
          </p>
        </div>
      </section>

      {/* 4 Detailed Phases */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
              {t.howItWorksPage.phasesEyebrow}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#0F172A]">
              {t.howItWorksPage.phasesTitle}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.howItWorksPage.phases.map((phase) => (
              <div
                key={phase.number}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-heading text-2xl font-extrabold text-[#D97706]">
                    {phase.number}
                  </span>
                  <span className="rounded-full bg-[#0F2942] px-3 py-1 text-xs font-bold text-white">
                    {phase.timing}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-[#0F172A]">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#1E3A5F]">
                  {phase.summary}
                </p>
                <ul className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
                  {phase.details.map((detail, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#475569]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* German Notary Timeline */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D97706]">
              <Landmark className="h-4 w-4" />
              <span>{t.howItWorksPage.notaryEyebrow}</span>
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#0F172A]">
              {t.howItWorksPage.notaryTitle}
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              {t.howItWorksPage.notarySubtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.howItWorksPage.notaryMilestones.map((m, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-md bg-amber-100 px-2.5 py-1 text-xs font-bold text-[#B45309]">
                    {m.week}
                  </span>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#1E3A5F]">
                    {m.germanTerm}
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-bold text-[#0F172A]">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Document Checklist + CTA */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#0F2942]">
                <FileCheck2 className="h-5 w-5 text-[#D97706]" />
                <h2 className="font-heading text-2xl font-bold text-[#0F172A]">
                  {t.howItWorksPage.checklistTitle}
                </h2>
              </div>
              <p className="mt-2 text-sm text-[#475569]">
                {t.howItWorksPage.checklistSubtitle}
              </p>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {t.howItWorksPage.checklistItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-3 text-sm text-[#0F172A]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#0F2942] text-white p-8 shadow-lg">
              <h3 className="font-heading text-2xl font-extrabold">
                {t.howItWorksPage.ctaTitle}
              </h3>
              <p className="mt-3 text-sm text-slate-200 leading-relaxed">
                {t.howItWorksPage.ctaSubtitle}
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D97706] hover:bg-[#B45309] px-5 py-3.5 text-sm font-bold text-white transition-colors"
              >
                <span>{t.howItWorksPage.ctaButton}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
