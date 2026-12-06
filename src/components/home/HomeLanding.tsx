"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Landmark,
  Layers,
  MapPin,
  SearchCheck,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  LeadCaptureForm,
  LeadPrefillData,
} from "@/components/forms/LeadCaptureForm";
import { ValuationCalculator } from "@/components/home/ValuationCalculator";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export function HomeLanding() {
  const { t } = useLanguage();
  const [prefillData, setPrefillData] = useState<LeadPrefillData | null>(null);

  const handleApplyCalculator = (prefill: LeadPrefillData) => {
    setPrefillData(prefill);
    const el = document.getElementById("offer-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      const firstInput = document.getElementById("offer-form-fullName");
      setTimeout(() => {
        firstInput?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const stepIcons = [FileText, Clock, SearchCheck, Landmark];
  const cardIcons = [Building, Building2, Layers];

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0F2942] text-white">
        {/* Subtle architectural grid & radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 18% 20%, rgba(217, 119, 6, 0.28), transparent 45%), linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 48px 48px, 48px 48px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Value Proposition */}
            <div className="lg:col-span-6 xl:col-span-7 pt-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-[#1E3A5F]/90 px-3.5 py-1.5 text-xs font-semibold text-amber-200">
                <span className="h-2 w-2 rounded-full bg-[#D97706]" />
                <span>{t.hero.badge}</span>
              </div>

              <h1 className="mt-5 font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                {t.hero.title}{" "}
                <span className="block mt-1 text-[#D97706]">
                  {t.hero.titleAccent}
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {t.hero.subtitle}
              </p>

              {/* 3 Key Bullet Guarantees */}
              <ul className="mt-7 space-y-4">
                {t.hero.guarantees.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-heading text-sm sm:text-base font-bold text-white">
                        {item.title}
                      </p>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Trust Stats Strip */}
              <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4 border-t border-slate-500/30 pt-7">
                {t.hero.trustStats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#1E3A5F]/65 border border-slate-500/25 p-2.5 sm:p-4"
                  >
                    <p className="font-heading text-lg sm:text-2xl font-extrabold text-amber-300">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] sm:text-xs text-slate-200 leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Active Corridors */}
              <div className="mt-7 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-300 mr-1">
                  {t.hero.marketsLabel}
                </span>
                {t.hero.markets.map((city, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-100"
                  >
                    <MapPin className="h-3 w-3 text-[#D97706]" />
                    <span>{city}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Conversion Form */}
            <div className="lg:col-span-6 xl:col-span-5 scroll-mt-24">
              <LeadCaptureForm
                id="offer-form"
                prefillData={prefillData}
                onClearPrefill={() => setPrefillData(null)}
                variant="hero"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE VALUATION CALCULATOR */}
      <ValuationCalculator onApplyToForm={handleApplyCalculator} />

      {/* 3. 4-STEP DIRECT ACQUISITION TIMELINE */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
                {t.timeline.eyebrow}
              </span>
              <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                {t.timeline.title}
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                {t.timeline.subtitle}
              </p>
            </div>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F2942] hover:text-[#D97706] transition-colors shrink-0"
            >
              <span>{t.timeline.ctaLink}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.timeline.steps.map((item, idx) => {
              const Icon = stepIcons[idx] ?? FileText;
              return (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F2942] text-white shadow-xs">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-[#B45309]">
                        {item.duration}
                      </span>
                    </div>
                    <p className="mt-5 text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                      {item.step}
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DIRECT SALE VS. TRADITIONAL BROKER COMPARISON */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
              {t.comparison.eyebrow}
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              {t.comparison.title}
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              {t.comparison.subtitle}
            </p>
          </div>

          {/* Desktop & Tablet Table */}
          <div className="mt-10 hidden md:block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80">
                  <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-[#475569] w-1/4">
                    {t.comparison.criteriaHeader}
                  </th>
                  <th className="py-4 px-6 bg-[#0F2942] text-white w-[37.5%]">
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-base font-extrabold">
                        {t.comparison.huurbakenHeader}
                      </span>
                      <span className="rounded-full bg-[#D97706] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        {t.comparison.huurbakenBadge}
                      </span>
                    </div>
                  </th>
                  <th className="py-4 px-6 text-sm font-bold text-[#475569] w-[37.5%]">
                    {t.comparison.brokerHeader}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {t.comparison.rows.map((row, idx) => (
                  <tr key={idx} className="align-top">
                    <td className="py-4 px-6 font-heading text-sm font-bold text-[#0F172A]">
                      {row.criterion}
                    </td>
                    <td className="py-4 px-6 bg-emerald-50/40 text-sm text-[#0F172A] font-medium">
                      <div className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                        <span>{row.huurbaken}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-[#475569]">
                      <div className="flex items-start gap-2.5">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                        <span>{row.broker}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards (375px safe) */}
          <div className="mt-8 space-y-4 md:hidden">
            {t.comparison.rows.map((row, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-white p-4 space-y-3"
              >
                <p className="font-heading text-sm font-extrabold text-[#0F172A]">
                  {row.criterion}
                </p>
                <div className="rounded-lg bg-emerald-50/60 border border-emerald-200/70 p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#059669]">
                    {t.comparison.huurbakenHeader}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0F172A] flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>{row.huurbaken}</span>
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                    {t.comparison.brokerHeader}
                  </p>
                  <p className="mt-1 text-sm text-[#475569] flex items-start gap-2">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <span>{row.broker}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHAT WE BUY CARDS & REGIONS */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
              {t.whatWeBuy.eyebrow}
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              {t.whatWeBuy.title}
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              {t.whatWeBuy.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {t.whatWeBuy.cards.map((card, idx) => {
              const Icon = cardIcons[idx] ?? Building2;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7 flex flex-col justify-between hover:border-[#0F2942]/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F2942] text-white">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-bold text-[#1E3A5F]">
                        {card.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 font-heading text-xl font-extrabold text-[#0F172A]">
                      {card.title}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#D97706] mt-0.5">
                      {card.germanTerm}
                    </p>
                    <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-slate-200 pt-5">
                    {card.bullets.map((b, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2 text-sm text-[#0F172A]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Regions */}
          <div className="mt-12 rounded-2xl bg-[#0F2942] text-white p-6 sm:p-8">
            <div className="max-w-2xl">
              <h3 className="font-heading text-xl sm:text-2xl font-bold">
                {t.whatWeBuy.regionsTitle}
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                {t.whatWeBuy.regionsSubtitle}
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {t.whatWeBuy.regions.map((region, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[#1E3A5F]/80 border border-slate-500/25 p-4"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
                    {region.region}
                  </p>
                  <p className="mt-1 font-heading text-base font-bold text-white">
                    {region.city}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                    {region.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE LANDLORD FAQ ACCORDION */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
              {t.faq.eyebrow}
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              {t.faq.title}
            </h2>
            <p className="mt-3 text-base text-[#475569]">{t.faq.subtitle}</p>
          </div>

          <div className="mt-10">
            <FaqAccordion items={t.faq.items} />
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/about-faq"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F2942] hover:text-[#D97706] transition-colors"
            >
              <span>{t.faq.moreLink}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
