import { randomInt } from "node:crypto";
import { NextResponse } from "next/server";
import { Language, translations } from "@/data/translations";
import { createLeadSchema } from "@/lib/leadSchema";

function generateReferenceId(): string {
  const year = new Date().getFullYear();
  const code = randomInt(1000, 10000);
  return `HB-${year}-${code}`;
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid JSON payload.",
        fieldErrors: {},
      },
      { status: 400 }
    );
  }

  const rawLocale =
    typeof rawBody === "object" &&
    rawBody !== null &&
    "locale" in rawBody &&
    (rawBody as { locale?: unknown }).locale === "nl"
      ? "nl"
      : ("en" as Language);

  const schema = createLeadSchema(rawLocale);
  const parsed = schema.safeParse(rawBody);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: translations[rawLocale].form.errors.genericServer,
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Honeypot anti-spam check
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json(
      {
        success: false,
        error: "Submission rejected.",
        fieldErrors: {},
      },
      { status: 400 }
    );
  }

  const referenceId = generateReferenceId();

  return NextResponse.json(
    {
      success: true,
      referenceId,
      receivedAt: new Date().toISOString(),
      summary: {
        cityOrPostcode: parsed.data.cityOrPostcode,
        propertyType: parsed.data.propertyType,
        units: parsed.data.units,
        monthlyNetRent: parsed.data.monthlyNetRent,
        condition: parsed.data.condition,
      },
    },
    { status: 201 }
  );
}
