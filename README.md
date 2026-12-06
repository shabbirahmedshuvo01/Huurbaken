# Huurbaken — Direct Acquisition of Rented German Real Estate

**Live Demo:** [https://huurbaken-gules.vercel.app](https://huurbaken-gules.vercel.app)  
**Repository:** [https://github.com/shabbirahmedshuvo01/Huurbaken](https://github.com/shabbirahmedshuvo01/Huurbaken)

**Huurbaken** is a production-ready, bilingual (`NL` / `EN`) web application for a fictional German real estate acquisition company that purchases rented apartments (*Eigentumswohnung*), multi-family buildings (*Mehrfamilienhaus*), and residential portfolios directly from Dutch and international landlords.

> **Fictional Demo Notice:** Huurbaken is a fictional real estate acquisition brand created for demonstration purposes. All office details (Düsseldorf), phone numbers, emails, and valuation figures represent realistic test data only.

---

## Key Features & Domain Focus

- **German Acquisition Nuance:** Tailored specifically to cross-border owners of rented German residential property across Düsseldorf & North Rhine-Westphalia, Berlin, Hamburg, Rhine-Main, and Munich—featuring Euro (`€`) yield multiples (*Vervielfältiger*), German property classifications (*Eigentumswohnung*, *Mehrfamilienhaus*), § 566 BGB tenancy protection, and German notary (*Notar*) closing mechanics.
- **High-Converting Lead Capture (`#offer-form` & `/contact`):** Validated Offer / Valuation Request Form backed by a Next.js App Router API Route (`POST /api/leads`) with `zod` schema validation, honeypot spam protection, localized error messages, and unique reference ID generation (`HB-2026-XXXX`).
- **Interactive Rental Property Estimator:** Real-time yield-based German valuation calculator allowing owners to adjust monthly net cold rent (*Nettokaltmiete*), unit count, and building condition (`Renovated`, `Well Maintained`, `Needs Renovation`) with a 1-click handoff that scrolls up and pre-fills the Hero `LeadCaptureForm`.
- **100% Bilingual (`NL | EN`):** Instant client-side language switching via `LanguageContext` + strongly typed `translations.ts`, persisting preference in `localStorage` and syncing `<html lang="nl|en">` without page reloads.
- **Responsive Architecture:** Crafted cleanly across mobile (`375px`), tablet (`768px`), and desktop (`1440px`) viewports.

---

## Custom Brand Identity

### Visual Assets

| Primary Horizontal Logo (`260×56`) | Favicon / App Icon (`64×64`) |
| --- | --- |
| ![Huurbaken Logo](./public/brand/logo.svg) | ![Huurbaken Favicon](./public/favicon.svg) |
| [`public/brand/logo.svg`](./public/brand/logo.svg) | [`public/favicon.svg`](./public/favicon.svg) & [`src/app/icon.svg`](./src/app/icon.svg) |

### Brand Color Palette

| Color Name | Hex Code | Usage |
| --- | --- | --- |
| **Primary Navy** | `#0F2942` | Authority headers, hero backdrop, dark calculator result panel & footer |
| **Secondary Slate** | `#1E3A5F` | Subtle borders, dark badge containers, gradient accents |
| **Accent Amber Copper** | `#D97706` | Primary CTAs, beacon dot, active slider thumbs (`hover: #B45309`) |
| **Background Alabaster Stone** | `#F8FAFC` | Page canvas background |
| **Surface White** | `#FFFFFF` | Elevated forms, architectural cards, and sticky navbar |
| **Text Primary Charcoal** | `#0F172A` | Headings and primary body copy |
| **Text Muted Pewter** | `#475569` | Secondary descriptions, table labels, and helper text |
| **Verified Emerald** | `#059669` | Guarantee checkmarks, comparison wins & lead confirmation state |

### Typography Pairing (`next/font/google`)

- **Headings (`--font-jakarta`):** `Plus Jakarta Sans` (`600`, `700`, `800`) — geometric architectural authority for display titles, section headers, and metrics.
- **Body & UI (`--font-inter`):** `Inter` (`400`, `500`, `600`) — crisp legibility for dense financial copy, forms, and comparison tables.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Validation:** Zod v4 (`zod`)
- **Icons:** Lucide React (`lucide-react`)

---

## Project Architecture

```text
├── public/
│   ├── brand/
│   │   └── logo.svg                 # 260x56 horizontal Huurbaken logo
│   └── favicon.svg                  # 64x64 architectural gable + beacon icon
├── src/
│   ├── app/
│   │   ├── api/leads/route.ts       # POST /api/leads (Zod + honeypot + HB-2026-XXXX)
│   │   ├── about-faq/page.tsx       # Mission, acquisition criteria & categorized FAQ
│   │   ├── contact/page.tsx         # Valuation desk, Düsseldorf test office & form
│   │   ├── how-it-works/page.tsx    # 4-phase process & German notary timeline
│   │   ├── globals.css              # Tailwind v4 theme variables & custom slider styles
│   │   ├── icon.svg                 # Next.js App Router icon
│   │   ├── layout.tsx               # Fonts, LanguageProvider, Navbar & Footer
│   │   └── page.tsx                 # Flagship landing page
│   ├── components/
│   │   ├── forms/LeadCaptureForm.tsx
│   │   ├── home/
│   │   │   ├── FaqAccordion.tsx
│   │   │   ├── HomeLanding.tsx
│   │   │   └── ValuationCalculator.tsx
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   └── pages/
│   │       ├── AboutFaqView.tsx
│   │       ├── ContactView.tsx
│   │       └── HowItWorksView.tsx
│   ├── context/LanguageContext.tsx  # NL | EN state, localStorage & <html lang> sync
│   ├── data/translations.ts         # Strongly typed TranslationDictionary (NL & EN)
│   └── lib/
│       ├── leadSchema.ts            # Shared localized Zod validation schema
│       └── valuation.ts             # German yield multiple & EUR formatting helpers
```

---

## Bilingual Implementation (`NL` & `EN`)

- `src/data/translations.ts` defines a strict `TranslationDictionary` TypeScript interface implemented identically by both `en` and `nl` dictionaries, ensuring compile-time parity across all routes, form labels, validation errors, calculator inputs, comparison rows, FAQs, accessibility labels, and footer copy.
- `src/context/LanguageContext.tsx` exposes `useLanguage()` (`{ language, setLanguage, t }`).
- Switching via the sticky `NL | EN` control in `Navbar` immediately updates React state, persists `"nl"` or `"en"` to `localStorage` (`huurbaken-lang`), and updates `document.documentElement.lang` without reloading the page.

---

## API Contract: `POST /api/leads`

- **Validation:** Uses `createLeadSchema(locale)` (`zod` v4) to validate `fullName`, `email`, `phone` (min 7 digits), `cityOrPostcode`, `propertyType` (`etw | mfh | portfolio`), `units`, `monthlyNetRent`, `condition` (`renovated | well_maintained | needs_renovation`), `notes`, and `consent: true`.
- **Spam Protection:** Rejects requests where the hidden `website` honeypot field is populated (`HTTP 400`).
- **Error Handling:** Gracefully handles malformed JSON payloads (`HTTP 400`) and returns field-level validation errors in the active locale (`nl` or `en`).
- **Success Response (`HTTP 201`):**

```json
{
  "success": true,
  "referenceId": "HB-2026-4821",
  "receivedAt": "2026-12-06T08:30:00.000Z",
  "summary": {
    "cityOrPostcode": "40212 Düsseldorf",
    "propertyType": "mfh",
    "units": 6,
    "monthlyNetRent": 4800,
    "condition": "well_maintained"
  }
}
```

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.
3. **Run typecheck, lint & production build:**
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```
