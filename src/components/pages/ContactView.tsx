"use client";

import React from "react";
import {
  Building2,
  Clock,
  Info,
  Languages,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LeadCaptureForm } from "@/components/forms/LeadCaptureForm";

export function ContactView() {
  const { t } = useLanguage();

  return (
    <>
      <section className="bg-[#0F2942] text-white py-14 sm:py-16 border-b border-[#1E3A5F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-[#1E3A5F] px-3.5 py-1 text-xs font-semibold text-amber-200">
            <span className="h-2 w-2 rounded-full bg-[#D97706]" />
            <span>{t.contactPage.badge}</span>
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl sm:text-5xl font-extrabold tracking-tight">
            {t.contactPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            {t.contactPage.subtitle}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Office Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2.5 text-[#0F2942]">
                  <Building2 className="h-5 w-5 text-[#D97706]" />
                  <h2 className="font-heading text-xl font-bold text-[#0F172A]">
                    {t.contactPage.officeTitle}
                  </h2>
                </div>
                <p className="mt-2 text-sm font-semibold text-[#1E3A5F]">
                  {t.contactPage.officeCompany}
                </p>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                    <div className="text-[#475569]">
                      {t.contactPage.officeAddressLines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                    <div>
                      <p className="text-xs font-semibold text-[#0F172A]">
                        {t.contactPage.phoneLabel}
                      </p>
                      <p className="text-[#475569] font-medium">
                        {t.contactPage.phoneValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                    <div>
                      <p className="text-xs font-semibold text-[#0F172A]">
                        {t.contactPage.emailLabel}
                      </p>
                      <p className="text-[#475569] font-medium">
                        {t.contactPage.emailValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                    <div>
                      <p className="text-xs font-semibold text-[#0F172A]">
                        {t.contactPage.hoursLabel}
                      </p>
                      <p className="text-[#475569]">
                        {t.contactPage.hoursValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Languages className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                    <div>
                      <p className="text-xs font-semibold text-[#0F172A]">
                        {t.contactPage.languagesLabel}
                      </p>
                      <p className="text-[#475569]">
                        {t.contactPage.languagesValue}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* SLA Card */}
              <div className="rounded-2xl bg-[#0F2942] text-white p-6">
                <div className="flex items-center gap-2 text-emerald-300">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-heading text-base font-bold text-white">
                    {t.contactPage.slaTitle}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                  {t.contactPage.slaDescription}
                </p>
              </div>

              {/* Fictional Demo Notice */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-xs text-[#475569] leading-relaxed">
                <div className="flex items-center gap-2 font-bold text-[#0F172A] mb-1">
                  <Info className="h-4 w-4 text-[#D97706]" />
                  <span>{t.contactPage.demoNoticeTitle}</span>
                </div>
                <p>{t.contactPage.demoNoticeText}</p>
              </div>
            </div>

            {/* Right Conversion Form */}
            <div className="lg:col-span-7">
              <LeadCaptureForm id="contact-offer-form" variant="standalone" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
