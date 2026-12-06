"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Calculator, SlidersHorizontal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  BuildingCondition,
  calculateIndicativeValuation,
  formatEuro,
  inferPropertyTypeFromUnits,
} from "@/lib/valuation";
import { LeadPrefillData } from "@/components/forms/LeadCaptureForm";

interface ValuationCalculatorProps {
  onApplyToForm: (prefill: LeadPrefillData) => void;
}

const CONDITIONS: BuildingCondition[] = [
  "renovated",
  "well_maintained",
  "needs_renovation",
];

export function ValuationCalculator({
  onApplyToForm,
}: ValuationCalculatorProps) {
  const { language, t } = useLanguage();
  const [monthlyRent, setMonthlyRent] = useState<number>(4800);
  const [units, setUnits] = useState<number>(6);
  const [condition, setCondition] =
    useState<BuildingCondition>("well_maintained");

  const estimate = useMemo(
    () => calculateIndicativeValuation(monthlyRent, units, condition),
    [monthlyRent, units, condition]
  );

  const formattedRange = `${formatEuro(
    estimate.minOffer,
    language
  )} – ${formatEuro(estimate.maxOffer, language)}`;

  const handleApplyClick = () => {
    onApplyToForm({
      propertyType: inferPropertyTypeFromUnits(units),
      units,
      monthlyNetRent: monthlyRent,
      condition,
      indicativeRangeLabel: formattedRange,
      appliedAt: Date.now(),
    });
  };

  return (
    <section
      id="calculator"
      className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200/70 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D97706]">
            <Calculator className="h-4 w-4" />
            <span>{t.calculator.eyebrow}</span>
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            {t.calculator.title}
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            {t.calculator.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Inputs */}
          <div className="lg:col-span-7 rounded-2xl bg-white p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between space-y-7">
            {/* Monthly Net Cold Rent */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="calc-rent-input"
                  className="text-sm font-bold text-[#0F172A]"
                >
                  {t.calculator.monthlyRentLabel}
                </label>
                <div className="flex items-center rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 py-1.5">
                  <span className="text-sm font-bold text-[#475569] mr-1">
                    €
                  </span>
                  <input
                    id="calc-rent-input"
                    type="number"
                    min={500}
                    max={50000}
                    step={100}
                    value={monthlyRent}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!Number.isNaN(val)) {
                        setMonthlyRent(Math.min(50000, Math.max(0, val)));
                      }
                    }}
                    className="w-24 bg-transparent text-right text-sm font-extrabold text-[#0F2942] focus:outline-none"
                  />
                </div>
              </div>
              <p className="mt-1 text-xs text-[#475569]">
                {t.calculator.monthlyRentHelper}
              </p>
              <input
                type="range"
                aria-label={t.calculator.monthlyRentLabel}
                min={500}
                max={35000}
                step={100}
                value={Math.min(35000, Math.max(500, monthlyRent))}
                onChange={(e) => setMonthlyRent(Number(e.target.value))}
                className="huurbaken-range mt-4 w-full"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-medium text-slate-400">
                <span>{formatEuro(500, language)}</span>
                <span>{formatEuro(17500, language)}</span>
                <span>{formatEuro(35000, language)}+</span>
              </div>
            </div>

            {/* Rented Units */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="calc-units-input"
                  className="text-sm font-bold text-[#0F172A]"
                >
                  {t.calculator.unitsLabel}
                </label>
                <div className="flex items-center rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 py-1.5">
                  <input
                    id="calc-units-input"
                    type="number"
                    min={1}
                    max={100}
                    step={1}
                    value={units}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!Number.isNaN(val)) {
                        setUnits(Math.min(100, Math.max(1, Math.round(val))));
                      }
                    }}
                    className="w-14 bg-transparent text-right text-sm font-extrabold text-[#0F2942] focus:outline-none"
                  />
                  <span className="ml-1.5 text-xs font-semibold text-[#475569]">
                    {units === 1
                      ? t.calculator.unitSuffix
                      : t.calculator.unitsSuffix}
                  </span>
                </div>
              </div>
              <p className="mt-1 text-xs text-[#475569]">
                {t.calculator.unitsHelper}
              </p>
              <input
                type="range"
                aria-label={t.calculator.unitsLabel}
                min={1}
                max={40}
                step={1}
                value={Math.min(40, Math.max(1, units))}
                onChange={(e) => setUnits(Number(e.target.value))}
                className="huurbaken-range mt-4 w-full"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-medium text-slate-400">
                <span>1 (ETW)</span>
                <span>12 (MFH)</span>
                <span>40+</span>
              </div>
            </div>

            {/* Condition Selector */}
            <div>
              <span
                id="calc-condition-label"
                className="flex items-center gap-1.5 text-sm font-bold text-[#0F172A] mb-3"
              >
                <SlidersHorizontal className="h-4 w-4 text-[#1E3A5F]" />
                <span>{t.calculator.conditionLabel}</span>
              </span>
              <div
                role="group"
                aria-labelledby="calc-condition-label"
                className="grid grid-cols-1 sm:grid-cols-3 gap-3"
              >
                {CONDITIONS.map((item) => {
                  const selected = condition === item;
                  const meta = t.calculator.conditions[item];
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCondition(item)}
                      aria-pressed={selected}
                      className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                        selected
                          ? "border-[#0F2942] bg-[#0F2942]/5 ring-2 ring-[#0F2942]/15"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#0F172A]">
                          {meta.label}
                        </span>
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            selected ? "bg-[#D97706]" : "bg-slate-200"
                          }`}
                        />
                      </div>
                      <p className="mt-1 text-xs text-[#475569] leading-snug">
                        {meta.hint}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Result Panel */}
          <div className="lg:col-span-5 rounded-2xl bg-[#0F2942] text-white p-6 sm:p-8 shadow-xl shadow-slate-900/15 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#1E3A5F] px-3 py-1 text-xs font-semibold text-amber-300">
                <span className="h-2 w-2 rounded-full bg-[#D97706]" />
                <span>{t.calculator.resultEyebrow}</span>
              </span>

              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-300">
                {t.calculator.resultRangeLabel}
              </p>
              <div className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {formattedRange}
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3">
                <div className="rounded-xl bg-[#1E3A5F]/75 border border-slate-500/25 p-3.5">
                  <p className="text-[11px] font-medium text-slate-300">
                    {t.calculator.annualRentLabel}
                  </p>
                  <p className="mt-1 font-heading text-base font-bold text-white">
                    {formatEuro(estimate.annualNetRent, language)}
                  </p>
                </div>

                <div className="rounded-xl bg-[#1E3A5F]/75 border border-slate-500/25 p-3.5">
                  <p className="text-[11px] font-medium text-slate-300">
                    {t.calculator.multipleLabel}
                  </p>
                  <p className="mt-1 font-heading text-base font-bold text-amber-300">
                    {estimate.minMultiple}x – {estimate.maxMultiple}x
                  </p>
                </div>

                <div className="rounded-xl bg-[#1E3A5F]/75 border border-slate-500/25 p-3.5">
                  <p className="text-[11px] font-medium text-slate-300">
                    {t.calculator.yieldLabel}
                  </p>
                  <p className="mt-1 font-heading text-base font-bold text-emerald-300">
                    {estimate.minYieldPercent}% – {estimate.maxYieldPercent}%
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleApplyClick}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D97706] hover:bg-[#B45309] px-5 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg shadow-amber-950/30 transition-colors cursor-pointer"
              >
                <span>{t.calculator.ctaButton}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <p className="mt-3 text-[11px] text-slate-300 leading-relaxed">
                {t.calculator.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
