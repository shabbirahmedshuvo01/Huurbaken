export type BuildingCondition = "renovated" | "well_maintained" | "needs_renovation";

export type PropertyTypeOption = "etw" | "mfh" | "portfolio";

export interface ValuationEstimate {
  monthlyNetRent: number;
  annualNetRent: number;
  units: number;
  condition: BuildingCondition;
  minMultiple: number;
  maxMultiple: number;
  minOffer: number;
  maxOffer: number;
  minYieldPercent: number;
  maxYieldPercent: number;
}

const CONDITION_MULTIPLES: Record<
  BuildingCondition,
  { min: number; max: number }
> = {
  renovated: { min: 18.5, max: 21.0 },
  well_maintained: { min: 16.0, max: 18.2 },
  needs_renovation: { min: 13.0, max: 15.2 },
};

/**
 * Calculates an indicative German yield-based offer range using
 * annual net cold rent (Jahresnettokaltmiete) and condition-adjusted multiples.
 */
export function calculateIndicativeValuation(
  monthlyNetRent: number,
  units: number,
  condition: BuildingCondition
): ValuationEstimate {
  const safeMonthly = Math.max(0, monthlyNetRent);
  const safeUnits = Math.max(1, Math.round(units));
  const annualNetRent = safeMonthly * 12;

  const base = CONDITION_MULTIPLES[condition];
  // Institutional scale adjustment for multi-family / portfolio assets (6+ units)
  const scaleBonus = safeUnits >= 12 ? 0.6 : safeUnits >= 6 ? 0.35 : 0;

  const minMultiple = Number((base.min + scaleBonus).toFixed(1));
  const maxMultiple = Number((base.max + scaleBonus).toFixed(1));

  // Round to nearest €1,000 for clean display
  const minOffer = Math.round((annualNetRent * minMultiple) / 1000) * 1000;
  const maxOffer = Math.round((annualNetRent * maxMultiple) / 1000) * 1000;

  const minYieldPercent =
    maxMultiple > 0 ? Number(((1 / maxMultiple) * 100).toFixed(1)) : 0;
  const maxYieldPercent =
    minMultiple > 0 ? Number(((1 / minMultiple) * 100).toFixed(1)) : 0;

  return {
    monthlyNetRent: safeMonthly,
    annualNetRent,
    units: safeUnits,
    condition,
    minMultiple,
    maxMultiple,
    minOffer,
    maxOffer,
    minYieldPercent,
    maxYieldPercent,
  };
}

export function inferPropertyTypeFromUnits(units: number): PropertyTypeOption {
  if (units <= 1) return "etw";
  if (units <= 15) return "mfh";
  return "portfolio";
}

export function formatEuro(amount: number, locale: "nl" | "en"): string {
  return new Intl.NumberFormat(locale === "nl" ? "nl-NL" : "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount);
}
