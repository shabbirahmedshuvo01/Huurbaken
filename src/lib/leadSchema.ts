import { z } from "zod";
import { Language, translations } from "@/data/translations";

export function createLeadSchema(lang: Language = "en") {
  const err = translations[lang].form.errors;

  return z.object({
    fullName: z.string().trim().min(2, err.fullNameRequired).max(120),
    email: z.string().trim().email(err.emailInvalid),
    phone: z
      .string()
      .trim()
      .refine((val) => val.replace(/\D/g, "").length >= 7, {
        message: err.phoneInvalid,
      }),
    cityOrPostcode: z.string().trim().min(2, err.cityRequired).max(120),
    propertyType: z.enum(["etw", "mfh", "portfolio"]),
    units: z.coerce
      .number({ message: err.unitsInvalid })
      .int(err.unitsInvalid)
      .min(1, err.unitsInvalid)
      .max(500),
    monthlyNetRent: z.coerce
      .number({ message: err.rentInvalid })
      .min(100, err.rentInvalid)
      .max(1000000),
    condition: z.enum(["renovated", "well_maintained", "needs_renovation"]),
    notes: z.string().trim().max(1500).optional().default(""),
    consent: z.boolean().refine((val) => val === true, {
      message: err.consentRequired,
    }),
    locale: z.enum(["nl", "en"]).optional().default(lang),
    indicativeEstimate: z.string().trim().max(120).optional(),
    // Honeypot field: must remain empty for legitimate human submissions
    website: z.string().optional().default(""),
  });
}

export type LeadSubmissionInput = z.input<ReturnType<typeof createLeadSchema>>;
export type LeadSubmissionData = z.output<ReturnType<typeof createLeadSchema>>;
