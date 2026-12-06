"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Loader2,
  RotateCcw,
  AlertCircle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { createLeadSchema } from "@/lib/leadSchema";
import { BuildingCondition, PropertyTypeOption } from "@/lib/valuation";

export interface LeadPrefillData {
  propertyType: PropertyTypeOption;
  units: number;
  monthlyNetRent: number;
  condition: BuildingCondition;
  indicativeRangeLabel: string;
  appliedAt: number;
}

interface LeadCaptureFormProps {
  id?: string;
  prefillData?: LeadPrefillData | null;
  onClearPrefill?: () => void;
  variant?: "hero" | "standalone";
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  cityOrPostcode: string;
  propertyType: PropertyTypeOption;
  units: string;
  monthlyNetRent: string;
  condition: BuildingCondition;
  notes: string;
  consent: boolean;
  website: string; // honeypot
}

const INITIAL_STATE: FormState = {
  fullName: "",
  email: "",
  phone: "",
  cityOrPostcode: "",
  propertyType: "mfh",
  units: "6",
  monthlyNetRent: "4800",
  condition: "well_maintained",
  notes: "",
  consent: false,
  website: "",
};

export function LeadCaptureForm({
  id = "offer-form",
  prefillData,
  onClearPrefill,
  variant = "hero",
}: LeadCaptureFormProps) {
  const { language, t } = useLanguage();
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [activePrefillLabel, setActivePrefillLabel] = useState<string | null>(
    null
  );
  const [lastAppliedAt, setLastAppliedAt] = useState<number | null>(null);

  // Sync prefill values from ValuationCalculator without an effect
  if (prefillData && prefillData.appliedAt !== lastAppliedAt) {
    setLastAppliedAt(prefillData.appliedAt);
    setSubmittedRef(null);
    setServerError(null);
    setFieldErrors({});
    setForm((prev) => ({
      ...prev,
      propertyType: prefillData.propertyType,
      units: String(prefillData.units),
      monthlyNetRent: String(prefillData.monthlyNetRent),
      condition: prefillData.condition,
    }));
    setActivePrefillLabel(prefillData.indicativeRangeLabel);
  }

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (serverError) setServerError(null);
  };

  const handleReset = () => {
    setForm(INITIAL_STATE);
    setFieldErrors({});
    setServerError(null);
    setSubmittedRef(null);
    setActivePrefillLabel(null);
    onClearPrefill?.();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const payload = {
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      cityOrPostcode: form.cityOrPostcode,
      propertyType: form.propertyType,
      units: Number(form.units),
      monthlyNetRent: Number(form.monthlyNetRent),
      condition: form.condition,
      notes: form.notes,
      consent: form.consent,
      locale: language,
      indicativeEstimate: activePrefillLabel ?? undefined,
      website: form.website,
    };

    const schema = createLeadSchema(language);
    const localValidation = schema.safeParse(payload);

    if (!localValidation.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of localValidation.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data?.success) {
        if (data?.fieldErrors && typeof data.fieldErrors === "object") {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(data?.error || t.form.errors.genericServer);
        return;
      }

      setSubmittedRef(data.referenceId);
    } catch {
      setServerError(t.form.errors.genericServer);
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerClasses =
    variant === "hero"
      ? "rounded-2xl bg-white p-6 sm:p-7 shadow-2xl shadow-slate-950/25 border border-slate-200/90 text-[#0F172A]"
      : "rounded-2xl bg-white p-6 sm:p-8 shadow-lg shadow-slate-900/5 border border-slate-200 text-[#0F172A]";

  if (submittedRef) {
    return (
      <div id={id} className={containerClasses}>
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-[#059669] border border-emerald-200">
          <CheckCircle2 className="h-4 w-4" />
          <span>{t.form.success.badge}</span>
        </div>

        <h3 className="mt-4 font-heading text-2xl font-bold text-[#0F172A] leading-snug">
          {t.form.success.title}
        </h3>
        <p className="mt-2 text-sm text-[#475569] leading-relaxed">
          {t.form.success.description}
        </p>

        <div className="mt-5 rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
            {t.form.success.referenceLabel}
          </span>
          <span className="font-heading text-lg font-extrabold tracking-wide text-[#0F2942]">
            {submittedRef}
          </span>
        </div>

        <div className="mt-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
            {t.form.success.nextStepsTitle}
          </h4>
          <ul className="mt-3 space-y-2.5">
            {t.form.success.nextSteps.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-[#475569]"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F2942] text-[11px] font-bold text-white">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#0F2942] hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{t.form.success.resetButton}</span>
        </button>
      </div>
    );
  }

  return (
    <div id={id} className={`${containerClasses} scroll-mt-24`}>
      <div className="border-b border-slate-100 pb-4">
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#0F172A]">
          {t.form.heading}
        </h2>
        <p className="mt-1 text-sm text-[#475569]">{t.form.subheading}</p>
      </div>

      {activePrefillLabel && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-2 text-[#0F2942]">
            <Sparkles className="h-4 w-4 shrink-0 text-[#D97706]" />
            <div>
              <p className="font-semibold">{t.form.prefillBannerTitle}</p>
              <p className="text-[#475569]">
                {t.form.prefillBannerSubtitle}{" "}
                <span className="font-bold text-[#0F172A]">
                  {activePrefillLabel}
                </span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setActivePrefillLabel(null);
              onClearPrefill?.();
            }}
            className="shrink-0 font-semibold text-[#B45309] hover:underline cursor-pointer"
          >
            {t.form.clearPrefill}
          </button>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${id}-website`}>Website</label>
          <input
            id={`${id}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => updateField("website", e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor={`${id}-fullName`}
              className="block text-xs font-semibold text-[#0F172A] mb-1"
            >
              {t.form.fields.fullName.label} *
            </label>
            <input
              id={`${id}-fullName`}
              type="text"
              required
              aria-invalid={Boolean(fieldErrors.fullName)}
              value={form.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              placeholder={t.form.fields.fullName.placeholder}
              className={`w-full rounded-lg border px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
                fieldErrors.fullName
                  ? "border-red-400 focus:ring-red-200"
                  : "border-slate-300 focus:border-[#0F2942] focus:ring-[#0F2942]/15"
              }`}
            />
            {fieldErrors.fullName && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${id}-email`}
              className="block text-xs font-semibold text-[#0F172A] mb-1"
            >
              {t.form.fields.email.label} *
            </label>
            <input
              id={`${id}-email`}
              type="email"
              required
              aria-invalid={Boolean(fieldErrors.email)}
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder={t.form.fields.email.placeholder}
              className={`w-full rounded-lg border px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
                fieldErrors.email
                  ? "border-red-400 focus:ring-red-200"
                  : "border-slate-300 focus:border-[#0F2942] focus:ring-[#0F2942]/15"
              }`}
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor={`${id}-phone`}
              className="block text-xs font-semibold text-[#0F172A] mb-1"
            >
              {t.form.fields.phone.label} *
            </label>
            <input
              id={`${id}-phone`}
              type="tel"
              required
              aria-invalid={Boolean(fieldErrors.phone)}
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder={t.form.fields.phone.placeholder}
              className={`w-full rounded-lg border px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
                fieldErrors.phone
                  ? "border-red-400 focus:ring-red-200"
                  : "border-slate-300 focus:border-[#0F2942] focus:ring-[#0F2942]/15"
              }`}
            />
            {fieldErrors.phone && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${id}-city`}
              className="block text-xs font-semibold text-[#0F172A] mb-1"
            >
              {t.form.fields.cityOrPostcode.label} *
            </label>
            <input
              id={`${id}-city`}
              type="text"
              required
              aria-invalid={Boolean(fieldErrors.cityOrPostcode)}
              value={form.cityOrPostcode}
              onChange={(e) => updateField("cityOrPostcode", e.target.value)}
              placeholder={t.form.fields.cityOrPostcode.placeholder}
              className={`w-full rounded-lg border px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
                fieldErrors.cityOrPostcode
                  ? "border-red-400 focus:ring-red-200"
                  : "border-slate-300 focus:border-[#0F2942] focus:ring-[#0F2942]/15"
              }`}
            />
            {fieldErrors.cityOrPostcode && (
              <p className="mt-1 text-xs text-red-600">
                {fieldErrors.cityOrPostcode}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor={`${id}-propertyType`}
              className="block text-xs font-semibold text-[#0F172A] mb-1"
            >
              {t.form.fields.propertyType.label}
            </label>
            <select
              id={`${id}-propertyType`}
              value={form.propertyType}
              onChange={(e) =>
                updateField(
                  "propertyType",
                  e.target.value as PropertyTypeOption
                )
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]/15"
            >
              <option value="etw">{t.form.fields.propertyType.options.etw}</option>
              <option value="mfh">{t.form.fields.propertyType.options.mfh}</option>
              <option value="portfolio">
                {t.form.fields.propertyType.options.portfolio}
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor={`${id}-condition`}
              className="block text-xs font-semibold text-[#0F172A] mb-1"
            >
              {t.form.fields.condition.label}
            </label>
            <select
              id={`${id}-condition`}
              value={form.condition}
              onChange={(e) =>
                updateField("condition", e.target.value as BuildingCondition)
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]/15"
            >
              <option value="renovated">
                {t.form.fields.condition.options.renovated}
              </option>
              <option value="well_maintained">
                {t.form.fields.condition.options.well_maintained}
              </option>
              <option value="needs_renovation">
                {t.form.fields.condition.options.needs_renovation}
              </option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor={`${id}-units`}
              className="block text-xs font-semibold text-[#0F172A] mb-1"
            >
              {t.form.fields.units.label} *
            </label>
            <input
              id={`${id}-units`}
              type="number"
              min={1}
              max={500}
              required
              aria-invalid={Boolean(fieldErrors.units)}
              value={form.units}
              onChange={(e) => updateField("units", e.target.value)}
              placeholder={t.form.fields.units.placeholder}
              className={`w-full rounded-lg border px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
                fieldErrors.units
                  ? "border-red-400 focus:ring-red-200"
                  : "border-slate-300 focus:border-[#0F2942] focus:ring-[#0F2942]/15"
              }`}
            />
            {fieldErrors.units && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.units}</p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${id}-rent`}
              className="block text-xs font-semibold text-[#0F172A] mb-1"
            >
              {t.form.fields.monthlyNetRent.label} *
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#475569]">
                €
              </span>
              <input
                id={`${id}-rent`}
                type="number"
                min={100}
                step={50}
                required
                aria-invalid={Boolean(fieldErrors.monthlyNetRent)}
                value={form.monthlyNetRent}
                onChange={(e) => updateField("monthlyNetRent", e.target.value)}
                placeholder={t.form.fields.monthlyNetRent.placeholder}
                className={`w-full rounded-lg border pl-7 pr-3 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
                  fieldErrors.monthlyNetRent
                    ? "border-red-400 focus:ring-red-200"
                    : "border-slate-300 focus:border-[#0F2942] focus:ring-[#0F2942]/15"
                }`}
              />
            </div>
            {fieldErrors.monthlyNetRent && (
              <p className="mt-1 text-xs text-red-600">
                {fieldErrors.monthlyNetRent}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor={`${id}-notes`}
            className="block text-xs font-semibold text-[#0F172A] mb-1"
          >
            {t.form.fields.notes.label}
          </label>
          <textarea
            id={`${id}-notes`}
            rows={2}
            value={form.notes}
            onChange={(e) => updateField("notes", e.target.value)}
            placeholder={t.form.fields.notes.placeholder}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]/15"
          />
        </div>

        <div>
          <label
            htmlFor={`${id}-consent`}
            className="flex items-start gap-2.5 cursor-pointer select-none"
          >
            <input
              id={`${id}-consent`}
              type="checkbox"
              aria-invalid={Boolean(fieldErrors.consent)}
              checked={form.consent}
              onChange={(e) => updateField("consent", e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#D97706] focus:ring-[#D97706]"
            />
            <span className="text-xs text-[#475569] leading-relaxed">
              {t.form.fields.consent}
            </span>
          </label>
          {fieldErrors.consent && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.consent}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D97706] hover:bg-[#B45309] disabled:opacity-70 px-5 py-3.5 text-sm sm:text-base font-bold text-white shadow-md shadow-amber-900/15 transition-colors cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{t.form.submitLoading}</span>
            </>
          ) : (
            <span>{t.form.submitIdle}</span>
          )}
        </button>

        <div className="flex items-center justify-center gap-1.5 pt-1 text-xs text-[#475569]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#059669]" />
          <span>{t.form.privacyNote}</span>
        </div>
      </form>
    </div>
  );
}
