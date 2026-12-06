export type Language = "nl" | "en";

export interface TranslationDictionary {
  meta: {
    siteTitle: string;
    siteDescription: string;
  };
  nav: {
    home: string;
    howItWorks: string;
    aboutFaq: string;
    contact: string;
    cta: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    langSwitchLabel: string;
    mainNavLabel: string;
    mobileNavLabel: string;
  };
  hero: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    guarantees: [
      { title: string; description: string },
      { title: string; description: string },
      { title: string; description: string }
    ];
    trustStats: [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string }
    ];
    marketsLabel: string;
    markets: string[];
  };
  form: {
    heading: string;
    subheading: string;
    prefillBannerTitle: string;
    prefillBannerSubtitle: string;
    clearPrefill: string;
    fields: {
      fullName: { label: string; placeholder: string };
      email: { label: string; placeholder: string };
      phone: { label: string; placeholder: string };
      cityOrPostcode: { label: string; placeholder: string };
      propertyType: {
        label: string;
        options: {
          etw: string;
          mfh: string;
          portfolio: string;
        };
      };
      units: { label: string; placeholder: string };
      monthlyNetRent: { label: string; placeholder: string };
      condition: {
        label: string;
        options: {
          renovated: string;
          well_maintained: string;
          needs_renovation: string;
        };
      };
      notes: { label: string; placeholder: string };
      consent: string;
    };
    submitIdle: string;
    submitLoading: string;
    privacyNote: string;
    errors: {
      fullNameRequired: string;
      emailInvalid: string;
      phoneInvalid: string;
      cityRequired: string;
      unitsInvalid: string;
      rentInvalid: string;
      consentRequired: string;
      genericServer: string;
    };
    success: {
      badge: string;
      title: string;
      description: string;
      referenceLabel: string;
      nextStepsTitle: string;
      nextSteps: string[];
      resetButton: string;
    };
  };
  calculator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    monthlyRentLabel: string;
    monthlyRentHelper: string;
    unitsLabel: string;
    unitsHelper: string;
    conditionLabel: string;
    conditions: {
      renovated: { label: string; hint: string };
      well_maintained: { label: string; hint: string };
      needs_renovation: { label: string; hint: string };
    };
    resultEyebrow: string;
    resultRangeLabel: string;
    annualRentLabel: string;
    multipleLabel: string;
    yieldLabel: string;
    unitSuffix: string;
    unitsSuffix: string;
    ctaButton: string;
    disclaimer: string;
  };
  timeline: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaLink: string;
    steps: [
      { step: string; title: string; duration: string; description: string },
      { step: string; title: string; duration: string; description: string },
      { step: string; title: string; duration: string; description: string },
      { step: string; title: string; duration: string; description: string }
    ];
  };
  comparison: {
    eyebrow: string;
    title: string;
    subtitle: string;
    criteriaHeader: string;
    huurbakenHeader: string;
    huurbakenBadge: string;
    brokerHeader: string;
    rows: Array<{
      criterion: string;
      huurbaken: string;
      broker: string;
    }>;
  };
  whatWeBuy: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: [
      {
        tag: string;
        title: string;
        germanTerm: string;
        description: string;
        bullets: string[];
      },
      {
        tag: string;
        title: string;
        germanTerm: string;
        description: string;
        bullets: string[];
      },
      {
        tag: string;
        title: string;
        germanTerm: string;
        description: string;
        bullets: string[];
      }
    ];
    regionsTitle: string;
    regionsSubtitle: string;
    regions: Array<{ city: string; region: string; focus: string }>;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    moreLink: string;
    items: Array<{ question: string; answer: string }>;
  };
  howItWorksPage: {
    badge: string;
    title: string;
    subtitle: string;
    phasesEyebrow: string;
    phasesTitle: string;
    phases: Array<{
      number: string;
      title: string;
      timing: string;
      summary: string;
      details: string[];
    }>;
    notaryEyebrow: string;
    notaryTitle: string;
    notarySubtitle: string;
    notaryMilestones: Array<{
      week: string;
      germanTerm: string;
      title: string;
      description: string;
    }>;
    checklistTitle: string;
    checklistSubtitle: string;
    checklistItems: string[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  aboutFaqPage: {
    badge: string;
    title: string;
    subtitle: string;
    missionTitle: string;
    missionParagraphs: string[];
    pillars: Array<{ title: string; description: string }>;
    criteriaEyebrow: string;
    criteriaTitle: string;
    criteriaSubtitle: string;
    criteriaRows: Array<{ label: string; value: string }>;
    faqCategories: Array<{
      category: string;
      items: Array<{ question: string; answer: string }>;
    }>;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  contactPage: {
    badge: string;
    title: string;
    subtitle: string;
    officeTitle: string;
    officeCompany: string;
    officeAddressLines: string[];
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
    hoursLabel: string;
    hoursValue: string;
    languagesLabel: string;
    languagesValue: string;
    slaTitle: string;
    slaDescription: string;
    demoNoticeTitle: string;
    demoNoticeText: string;
  };
  footer: {
    tagline: string;
    officeHeading: string;
    officeLines: string[];
    navigationHeading: string;
    marketsHeading: string;
    marketsList: string[];
    demoBadge: string;
    demoNotice: string;
    copyright: string;
    marketsShortLine: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    meta: {
      siteTitle: "Huurbaken | Direct Acquisition of Rented German Real Estate",
      siteDescription:
        "Sell your rented German apartment, Mehrfamilienhaus, or residential portfolio directly to Huurbaken. Non-binding offer within 48 hours, 0% broker fee, full tenant privacy.",
    },
    nav: {
      home: "Overview",
      howItWorks: "How It Works",
      aboutFaq: "About & FAQ",
      contact: "Contact",
      cta: "Request Free Offer",
      menuOpenLabel: "Open navigation menu",
      menuCloseLabel: "Close navigation menu",
      langSwitchLabel: "Switch language",
      mainNavLabel: "Main navigation",
      mobileNavLabel: "Mobile navigation",
    },
    hero: {
      badge: "Direct German Residential Buyer · Düsseldorf & Nationwide",
      title: "Sell your rented German property directly.",
      titleAccent: "No brokers. No tenant disruption.",
      subtitle:
        "Huurbaken acquires rented apartments (Eigentumswohnung), multi-family buildings (Mehrfamilienhaus), and residential portfolios across Germany directly onto our own balance sheet—serving Dutch and international landlords.",
      guarantees: [
        {
          title: "48h Non-Binding Offer",
          description:
            "Receive a transparent, yield-underwritten purchase proposal within two business days.",
        },
        {
          title: "Existing Leases Honored",
          description:
            "Under German tenancy law (§ 566 BGB), we assume all active rental contracts seamlessly.",
        },
        {
          title: "0% Broker Commission",
          description:
            "Sell directly to the principal buyer and save 3.57%–7.14% in traditional Makler fees.",
        },
      ],
      trustStats: [
        { value: "48 hrs", label: "Indicative & firm offer turnaround" },
        { value: "0%", label: "Brokerage or advisory fees" },
        { value: "100%", label: "Equity-backed German notary closing" },
      ],
      marketsLabel: "Active Acquisition Corridors:",
      markets: [
        "Düsseldorf & NRW",
        "Berlin",
        "Hamburg",
        "Rhine-Main",
        "Munich",
      ],
    },
    form: {
      heading: "Request Your Non-Binding Offer",
      subheading:
        "Share your German property details below. Our acquisition desk responds within 48 hours.",
      prefillBannerTitle: "Pre-filled from Property Estimator",
      prefillBannerSubtitle: "Indicative estimate:",
      clearPrefill: "Reset",
      fields: {
        fullName: {
          label: "Full Name",
          placeholder: "e.g. Hendrik van der Berg",
        },
        email: {
          label: "Email Address",
          placeholder: "hendrik@example.nl",
        },
        phone: {
          label: "Phone Number",
          placeholder: "+31 6 1234 5678 or +49 170 1234567",
        },
        cityOrPostcode: {
          label: "German City or Postcode (PLZ)",
          placeholder: "e.g. 40212 Düsseldorf or Essen",
        },
        propertyType: {
          label: "Property Type",
          options: {
            etw: "Rented Apartment (Eigentumswohnung)",
            mfh: "Multi-Family Building (Mehrfamilienhaus)",
            portfolio: "Residential Portfolio (2+ Properties)",
          },
        },
        units: {
          label: "Rented Units",
          placeholder: "e.g. 6",
        },
        monthlyNetRent: {
          label: "Monthly Net Cold Rent (€)",
          placeholder: "e.g. 4800",
        },
        condition: {
          label: "Building Condition",
          options: {
            renovated: "Renovated (Modernized)",
            well_maintained: "Well Maintained",
            needs_renovation: "Needs Renovation",
          },
        },
        notes: {
          label: "Additional Notes (Optional)",
          placeholder:
            "Year built, energy certificate, vacancy, or preferred timeline...",
        },
        consent:
          "I agree that Huurbaken may contact me regarding a non-binding purchase valuation (fictional demo submission).",
      },
      submitIdle: "Request Free 48h Offer",
      submitLoading: "Submitting to Acquisition Desk...",
      privacyNote:
        "100% confidential handling. Tenants are never contacted without your consent.",
      errors: {
        fullNameRequired: "Please enter your full name (at least 2 characters).",
        emailInvalid: "Please enter a valid email address.",
        phoneInvalid: "Please enter a valid phone number (at least 7 digits).",
        cityRequired: "Please enter the German city or postcode (PLZ).",
        unitsInvalid: "Please enter at least 1 rented unit.",
        rentInvalid: "Please enter a valid monthly net cold rent in EUR.",
        consentRequired: "Please confirm contact consent to continue.",
        genericServer:
          "Unable to submit your request right now. Please review your fields and try again.",
      },
      success: {
        badge: "Valuation Request Logged",
        title: "Thank you — your acquisition dossier is with our team.",
        description:
          "Our German underwriting desk has received your property parameters and will send a structured, non-binding offer within 48 business hours.",
        referenceLabel: "Reference Number",
        nextStepsTitle: "What happens next",
        nextSteps: [
          "Initial rent-roll & micro-location check in Düsseldorf within 24 hours.",
          "Written, non-binding purchase price range delivered within 48 hours.",
          "Optional discreet single inspection with zero disruption to tenants.",
        ],
        resetButton: "Submit Another Property",
      },
    },
    calculator: {
      eyebrow: "Instant Yield Orientation",
      title: "Interactive German Rental Property Estimator",
      subtitle:
        "Adjust your monthly net cold rent (Nettokaltmiete), number of rented units, and building condition to preview an indicative direct-purchase range.",
      monthlyRentLabel: "Monthly Net Cold Rent (Nettokaltmiete)",
      monthlyRentHelper: "Total monthly cold rent excluding utilities (Nebenkosten)",
      unitsLabel: "Number of Rented Units",
      unitsHelper: "From single Eigentumswohnung to full Mehrfamilienhaus",
      conditionLabel: "Building Condition",
      conditions: {
        renovated: {
          label: "Renovated",
          hint: "Modernized roof, facade, heating & interiors",
        },
        well_maintained: {
          label: "Well Maintained",
          hint: "Solid technical state, regular upkeep",
        },
        needs_renovation: {
          label: "Needs Renovation",
          hint: "Capex backlog or energy upgrade required",
        },
      },
      resultEyebrow: "Indicative Direct-Purchase Range",
      resultRangeLabel: "Estimated Huurbaken Offer",
      annualRentLabel: "Annual Net Cold Rent",
      multipleLabel: "German Rent Multiple",
      yieldLabel: "Implied Net Yield",
      unitSuffix: "unit",
      unitsSuffix: "units",
      ctaButton: "Use These Figures in Offer Request",
      disclaimer:
        "Indicative orientation based on standard German yield multiples (Vervielfältiger). Final binding offers depend on micro-location, tenant structure, WEG minutes, and technical due diligence.",
    },
    timeline: {
      eyebrow: "Transparent Acquisition Process",
      title: "From Initial Inquiry to German Notary Payout in 4 Steps",
      subtitle:
        "Designed for busy Dutch and international landlords who value certainty, discretion, and zero administrative friction.",
      ctaLink: "Explore the full German notary timeline",
      steps: [
        {
          step: "01",
          title: "Submit Key Property Data",
          duration: "2 Minutes",
          description:
            "Share city/PLZ, unit count, and monthly net cold rent via our form—no lengthy exposés or glossy photos required.",
        },
        {
          step: "02",
          title: "48h Underwriting & Offer",
          duration: "Within 48 Hours",
          description:
            "Our analysts benchmark local Mietspiegel, micro-location, and condition to issue a clear, non-binding purchase offer.",
        },
        {
          step: "03",
          title: "Discreet Single Inspection",
          duration: "1 Coordinated Visit",
          description:
            "If the offer fits, we arrange one quiet, respectful technical walkthrough—no weekend open houses or anxious tenants.",
        },
        {
          step: "04",
          title: "Notary Closing & Payout",
          duration: "4–6 Weeks",
          description:
            "We instruct a German notary (Notar), coordinate the Grundbuch priority notice, and wire funds upon Kaufpreisfälligkeit.",
        },
      ],
    },
    comparison: {
      eyebrow: "Why Sell Direct?",
      title: "Huurbaken Direct Sale vs. Traditional Broker",
      subtitle:
        "Selling a rented property through a public listing exposes your tenants to uncertainty and costs months of coordination.",
      criteriaHeader: "Decision Factor",
      huurbakenHeader: "Huurbaken Direct Sale",
      huurbakenBadge: "Principal Buyer",
      brokerHeader: "Traditional Broker (Makler)",
      rows: [
        {
          criterion: "Commission & Fees",
          huurbaken: "0% commission — you keep 100% of the agreed purchase price",
          broker: "3.57%–7.14% incl. VAT split or deducted from net proceeds",
        },
        {
          criterion: "Tenant Privacy",
          huurbaken: "100% off-market; 1 discreet walkthrough, no public portals",
          broker: "Public listings, interior photos & repeated stranger viewings",
        },
        {
          criterion: "Offer Speed",
          huurbaken: "Written offer within 48 hours; closing in 4–6 weeks",
          broker: "4–9 months average marketing plus buyer financing delays",
        },
        {
          criterion: "Certainty of Funds",
          huurbaken: "Direct equity-backed buyer; no financing contingency",
          broker: "Deals frequently collapse on bank appraisals or credit checks",
        },
        {
          criterion: "Property Condition",
          huurbaken: "Bought as-is, including backlog maintenance or complex leases",
          broker: "Requires staging, repairs, or vacant delivery discounts",
        },
      ],
    },
    whatWeBuy: {
      eyebrow: "Acquisition Focus",
      title: "What Huurbaken Buys Across Germany",
      subtitle:
        "We specialize exclusively in tenanted residential real estate—from single condominiums to multi-building portfolios.",
      cards: [
        {
          tag: "Single Asset",
          title: "Rented Apartments",
          germanTerm: "Eigentumswohnung (ETW)",
          description:
            "Individual rented condominiums in solid urban residential buildings, even with long-standing low-rent leases or upcoming WEG assessments.",
          bullets: [
            "1 or more rented units in multi-owner buildings",
            "Existing tenants remain protected under § 566 BGB",
            "No requirement for vacant possession",
          ],
        },
        {
          tag: "Core Focus",
          title: "Multi-Family Buildings",
          germanTerm: "Mehrfamilienhaus (MFH)",
          description:
            "Entire residential or mixed-use apartment buildings (predominantly residential) in A, B, and strong C cities across Germany.",
          bullets: [
            "3 to 40+ residential units under one roof",
            "All technical conditions accepted (renovated to value-add)",
            "Fast rent-roll & Grundbuch review by our in-house desk",
          ],
        },
        {
          tag: "Scale Exit",
          title: "Residential Portfolios",
          germanTerm: "Wohnungsportfolios (2+ Assets)",
          description:
            "Streamlined single-transaction exits for Dutch and international family offices or private investors divesting multiple German assets.",
          bullets: [
            "Single SPA or coordinated regional closings",
            "Cross-border NL-DE coordination in Dutch & English",
            "Flexible handover dates aligned with tax planning",
          ],
        },
      ],
      regionsTitle: "Primary German Acquisition Regions",
      regionsSubtitle:
        "Strong local underwriting presence in North Rhine-Westphalia and major German metropolitan corridors:",
      regions: [
        {
          city: "Düsseldorf & NRW",
          region: "Ruhr & Rhineland",
          focus: "Düsseldorf, Cologne, Essen, Dortmund, Duisburg, Krefeld",
        },
        {
          city: "Berlin & Brandenburg",
          region: "Capital Region",
          focus: "Inner & outer S-Bahn ring, Potsdam",
        },
        {
          city: "Hamburg & North",
          region: "Hanseatic Corridor",
          focus: "Hamburg, Bremen, Hannover, Lübeck",
        },
        {
          city: "Rhine-Main & South",
          region: "Economic Hubs",
          focus: "Frankfurt, Wiesbaden, Stuttgart, Munich",
        },
      ],
    },
    faq: {
      eyebrow: "Landlord Questions",
      title: "Frequently Asked Questions",
      subtitle:
        "Clear answers on German tenancy law, valuation, and how our cross-border closing process works.",
      moreLink: "View all FAQs & acquisition criteria",
      items: [
        {
          question: "What happens to my existing tenants when I sell to Huurbaken?",
          answer:
            "Under German law (§ 566 BGB — 'Kauf bricht nicht Miete'), all existing lease agreements transfer automatically to Huurbaken on identical terms. We are a long-term residential holder: tenants keep their homes, deposits are legally transferred, and nobody is pressured to vacate.",
        },
        {
          question: "Do I have to renovate or evict before requesting an offer?",
          answer:
            "No. We buy rented properties strictly as-is. Whether your building is fully modernized or has deferred maintenance, energy-efficiency needs, or below-market legacy rents, we factor that transparently into our 48-hour offer.",
        },
        {
          question: "How is the 0% broker commission possible?",
          answer:
            "Huurbaken is not a broker or lead marketplace—we are the direct principal buyer acquiring assets onto our own balance sheet. Because no external Makler is involved, neither you nor we pay brokerage commissions.",
        },
        {
          question: "I live in the Netherlands or abroad. Can we handle the German notary remotely?",
          answer:
            "Yes. We work daily with Dutch and international owners holding German properties. Documents are prepared clearly with bilingual guidance in Dutch or English, and closing can be arranged via a German notary using power of attorney (Vollmacht) or apostilled signature certification.",
        },
      ],
    },
    howItWorksPage: {
      badge: "Step-by-Step Acquisition & German Notary Guide",
      title: "How Selling Direct to Huurbaken Works",
      subtitle:
        "A predictable, discreet, four-phase transaction structured around German real estate law—so you know exactly what happens at every milestone.",
      phasesEyebrow: "4-Phase Direct Acquisition",
      phasesTitle: "Built for Speed, Certainty & Tenant Peace",
      phases: [
        {
          number: "01",
          title: "Confidential Intake",
          timing: "Day 1",
          summary:
            "Send us the core facts of your apartment, Mehrfamilienhaus, or portfolio.",
          details: [
            "City / PLZ, property type, unit count, and current monthly net cold rent.",
            "Optional rent roll (Mieterliste) or energy certificate if already on hand.",
            "Signed NDA available immediately upon request for larger portfolios.",
          ],
        },
        {
          number: "02",
          title: "Underwriting & 48h Offer",
          timing: "Within 48 Hours",
          summary:
            "Our Düsseldorf acquisition team performs a location and yield valuation.",
          details: [
            "Benchmarking against local Mietspiegel, Bodenrichtwert, and Capex profile.",
            "Delivery of a clear, written non-binding offer with proposed closing terms.",
            "Dedicated Dutch- and English-speaking deal lead to walk through every assumption.",
          ],
        },
        {
          number: "03",
          title: "Single Discreet Inspection",
          timing: "Week 1–2",
          summary:
            "One coordinated walkthrough—never disruptive public viewings.",
          details: [
            "We inspect common areas, roof/heating plant, and a representative sample of units.",
            "Presented quietly as a routine technical/insurance assessment if desired.",
            "Verification of Grundbuchauszug, Teilungserklärung (for ETW), and lease files.",
          ],
        },
        {
          number: "04",
          title: "Notary Closing & Transfer",
          timing: "Weeks 3–6",
          summary:
            "Legally binding notarization in Germany and guaranteed purchase payout.",
          details: [
            "Notary drafts the Kaufvertrag in full compliance with German BGB standards.",
            "Transfer of tenant deposits (Mietkautionen) and prorated rent/utility accounting.",
            "Purchase price wired directly to your bank account upon Kaufpreisfälligkeit.",
          ],
        },
      ],
      notaryEyebrow: "German Legal Mechanics",
      notaryTitle: "The German Notary (Notar) Closing Timeline",
      notarySubtitle:
        "In Germany, real estate ownership only transfers through a state-appointed notary. Here is how Huurbaken coordinates the statutory milestones:",
      notaryMilestones: [
        {
          week: "Week 2–3",
          germanTerm: "Kaufvertragsentwurf",
          title: "Draft Purchase Deed",
          description:
            "The German notary prepares the official draft deed. We provide a clear English or Dutch walkthrough summary alongside the German legal text.",
        },
        {
          week: "Week 3–4",
          germanTerm: "Beurkundung",
          title: "Notarization Appointment",
          description:
            "Binding signing at the notary office in Düsseldorf (or via Power of Attorney / Vollmacht from the Netherlands without traveling).",
        },
        {
          week: "Week 4–5",
          germanTerm: "Auflassungsvormerkung",
          title: "Land Register Priority Notice",
          description:
            "The notary registers a priority notice in the Grundbuch protecting the buyer and clears any existing mortgage releases (Löschungsbewilligung).",
        },
        {
          week: "Week 5–6",
          germanTerm: "Kaufpreisfälligkeit",
          title: "Payment & Economic Handover",
          description:
            "Once all preconditions are met, the notary issues the payment maturity notice. Huurbaken wires 100% of the purchase price directly.",
        },
      ],
      checklistTitle: "Helpful Documents (Not Required to Start)",
      checklistSubtitle:
        "You only need basic rent and location details to get your 48-hour offer. For notary closing, we help gather:",
      checklistItems: [
        "Current rent roll (Mieterliste) & existing lease agreements",
        "Recent land register excerpt (Grundbuchauszug)",
        "Energy performance certificate (Energieausweis)",
        "For ETW: Declaration of division (Teilungserklärung) & WEG minutes",
        "Overview of recent capital improvements or heating status",
        "Existing mortgage payoff details (if encumbered)",
      ],
      ctaTitle: "Ready to explore a direct sale?",
      ctaSubtitle:
        "Receive a non-binding purchase proposal for your German rental property within 48 hours.",
      ctaButton: "Request Your Free Valuation",
    },
    aboutFaqPage: {
      badge: "About Huurbaken & Landlord FAQ",
      title: "A Reliable Harbor for Dutch & International German-Property Landlords",
      subtitle:
        "Huurbaken was founded to give private owners and family investors a calm, transparent, direct exit from German residential real estate—without brokers, guesswork, or tenant friction.",
      missionTitle: "Our Cross-Border Acquisition Philosophy",
      missionParagraphs: [
        "Many Dutch and international investors acquired German apartments or Mehrfamilienhäuser over the past decades for stable rental yields. Over time, cross-border administration, changing German energy regulations (GEG), WEG meetings, or shifting personal priorities make owning from afar burdensome.",
        "Traditional sales channels force landlords into lengthy broker mandates, repeated tenant viewings, and uncertain buyer bank financing. Huurbaken eliminates that friction by acting as a direct, equity-backed German buyer with bilingual Dutch and English communication.",
        "Every acquisition respects German tenant protection (§ 566 BGB). We buy properties for long-term stewardship, ensuring your tenants keep their homes while you unlock clean liquidity.",
      ],
      pillars: [
        {
          title: "Direct Principal Balance Sheet",
          description:
            "We never act as a middleman or flip contracts. Huurbaken acquires directly with committed equity.",
        },
        {
          title: "Bilingual NL · EN · DE Execution",
          description:
            "Discuss strategy in Dutch or English while our Düsseldorf team handles German notaries, Hausverwaltungen, and Grundbuch offices.",
        },
        {
          title: "Tenant-First Discretion",
          description:
            "Off-market execution means zero public portal listings and minimal disturbance to long-standing tenants.",
        },
      ],
      criteriaEyebrow: "Investment Mandate",
      criteriaTitle: "Our German Acquisition Criteria",
      criteriaSubtitle:
        "We evaluate every residential asset on its individual merits, focusing on the following core parameters:",
      criteriaRows: [
        {
          label: "Property Types",
          value:
            "Rented Eigentumswohnungen (ETW), Mehrfamilienhäuser (MFH), Residential Portfolios (2+ units)",
        },
        {
          label: "Target Geographies",
          value:
            "Düsseldorf & North Rhine-Westphalia, Berlin, Hamburg, Frankfurt/Rhine-Main, Munich, Stuttgart, and strong regional B/C cities",
        },
        {
          label: "Occupancy Status",
          value:
            "100% tenanted or partially tenanted (minimum 70% rented; long-term legacy leases welcome)",
        },
        {
          label: "Building Condition",
          value:
            "Renovated, well-maintained, or value-add / needs renovation (as-is acquisition)",
        },
        {
          label: "Ticket Size",
          value: "€120,000 (single ETW) up to €15,000,000 (portfolios)",
        },
        {
          label: "Commission",
          value: "0% — direct purchase without brokerage fees",
        },
      ],
      faqCategories: [
        {
          category: "Valuation & Pricing",
          items: [
            {
              question: "How does Huurbaken calculate its purchase offer?",
              answer:
                "We underwrite primarily on sustainable net cold rent (Jahresnettokaltmiete), local German market multiples (Vervielfältiger), micro-location, building technical condition, and upcoming Capex or WEG reserve balances.",
            },
            {
              question: "Is the 48-hour offer legally binding on me?",
              answer:
                "No. Our initial offer is 100% free and non-binding. Under German law, a property purchase only becomes binding once signed in front of a German notary (Notar).",
            },
            {
              question: "Can I sell a property that still has a German mortgage?",
              answer:
                "Yes. During notary closing, any remaining bank loan is settled directly from the purchase proceeds against a release certificate (Löschungsbewilligung), and you receive the net balance.",
            },
          ],
        },
        {
          category: "Tenants & Property Condition",
          items: [
            {
              question: "Will my tenants know the building is for sale right away?",
              answer:
                "No. Because we buy off-market without online listings, there is no public announcement. Our single technical inspection is scheduled discreetly with you.",
            },
            {
              question: "Do you buy buildings with low legacy rents or maintenance backlog?",
              answer:
                "Yes. We regularly acquire pre-war and 1960s–1980s buildings with below-market rents or deferred modernization, pricing the required investments fairly rather than walking away.",
            },
          ],
        },
        {
          category: "Cross-Border & Notary Closing",
          items: [
            {
              question: "Do I have to travel to Düsseldorf for the notary appointment?",
              answer:
                "Not necessarily. You can attend in person or authorize a representative via a notarized Power of Attorney (Vollmacht), which can be signed locally in the Netherlands and apostilled.",
            },
            {
              question: "Who pays the German notary and land transfer tax (Grunderwerbsteuer)?",
              answer:
                "Following standard German market practice, the buyer (Huurbaken) pays the notary fees, land register registration costs, and German real estate transfer tax (Grunderwerbsteuer).",
            },
          ],
        },
      ],
      ctaTitle: "Have a specific question about your German property?",
      ctaSubtitle:
        "Speak directly with our acquisition desk or request your non-binding 48h valuation.",
      ctaButton: "Go to Valuation & Contact Desk",
    },
    contactPage: {
      badge: "Direct Acquisition Desk · Düsseldorf",
      title: "Speak With Our German Acquisition Team",
      subtitle:
        "Submit your property details for a 48-hour non-binding purchase offer, or reach our bilingual Dutch/English valuation desk directly.",
      officeTitle: "Düsseldorf Acquisition Office (Test Data)",
      officeCompany: "Huurbaken Immobilien Ankauf GmbH (Fictional Demo)",
      officeAddressLines: [
        "Königsallee 60F",
        "40212 Düsseldorf",
        "North Rhine-Westphalia, Germany",
      ],
      phoneLabel: "Direct Acquisition Line",
      phoneValue: "+49 (0) 211 000 0480",
      emailLabel: "Acquisition Desk Email",
      emailValue: "acquisitions@huurbaken-demo.de",
      hoursLabel: "Desk Hours (CET)",
      hoursValue: "Mon – Fri, 08:30 – 18:30 CET",
      languagesLabel: "Spoken Languages",
      languagesValue: "Dutch (NL), English (EN), German (DE)",
      slaTitle: "48-Hour Valuation Guarantee",
      slaDescription:
        "Every complete property inquiry submitted via this desk receives a structured written purchase indication within two business days.",
      demoNoticeTitle: "Fictional Demonstration Notice",
      demoNoticeText:
        "Huurbaken is a fictional real estate acquisition brand created for demonstration purposes. Address, phone number, email, and registry details shown here are realistic test data; no real property transaction or CRM dispatch takes place.",
    },
    footer: {
      tagline:
        "Direct buyer of rented German homes, Mehrfamilienhäuser, and residential portfolios. Serving Dutch and international landlords with calm, broker-free certainty.",
      officeHeading: "Test Office (Germany)",
      officeLines: [
        "Huurbaken Immobilien Ankauf GmbH",
        "Königsallee 60F, 40212 Düsseldorf",
        "Tel: +49 (0) 211 000 0480",
        "acquisitions@huurbaken-demo.de",
      ],
      navigationHeading: "Navigation",
      marketsHeading: "Acquisition Markets",
      marketsList: [
        "Düsseldorf & North Rhine-Westphalia",
        "Berlin & Potsdam",
        "Hamburg & Northern Germany",
        "Frankfurt / Rhine-Main",
        "Munich & Stuttgart",
      ],
      demoBadge: "Fictional Demo Site",
      demoNotice:
        "Fictional Demonstration Notice: Huurbaken is a fictional German real estate acquisition company created as a portfolio/assessment project. All office details, phone numbers, and valuation figures are realistic test data only.",
      copyright: "© 2026 Huurbaken (Demo). All rights reserved.",
      marketsShortLine: "Düsseldorf · NRW · Berlin · Hamburg",
    },
  },
  nl: {
    meta: {
      siteTitle: "Huurbaken | Directe Aankoop van Verhuurd Duits Vastgoed",
      siteDescription:
        "Verkoop uw verhuurde Duitse appartement, Mehrfamilienhaus of woningportefeuille direct aan Huurbaken. Vrijblijvend bod binnen 48 uur, 0% makelaarskosten, volledige rust voor huurders.",
    },
    nav: {
      home: "Overzicht",
      howItWorks: "Werkwijze",
      aboutFaq: "Over ons & FAQ",
      contact: "Contact",
      cta: "Vrijblijvend Bod Aanvragen",
      menuOpenLabel: "Navigatiemenu openen",
      menuCloseLabel: "Navigatiemenu sluiten",
      langSwitchLabel: "Taal wijzigen",
      mainNavLabel: "Hoofdnavigatie",
      mobileNavLabel: "Mobiele navigatie",
    },
    hero: {
      badge: "Directe Duitse Koper · Düsseldorf & Heel Duitsland",
      title: "Verkoop uw verhuurde Duitse woning direct.",
      titleAccent: "Geen makelaar. Geen onrust bij huurders.",
      subtitle:
        "Huurbaken koopt verhuurde appartementen (Eigentumswohnung), meergezinswoningen (Mehrfamilienhaus) en woningportefeuilles in Duitsland direct aan op eigen balans — speciaal voor Nederlandse en internationale verhuurders.",
      guarantees: [
        {
          title: "Vrijblijvend Bod binnen 48 uur",
          description:
            "Ontvang binnen twee werkdagen een transparant aankoopvoorstel op basis van netto huurrendement.",
        },
        {
          title: "Bestaande Huurcontracten Blijven",
          description:
            "Conform Duits huurrecht (§ 566 BGB) nemen wij alle lopende huurovereenkomsten geruisloos over.",
        },
        {
          title: "0% Makelaarscourtage",
          description:
            "Verkoop rechtstreeks aan de eindkoper en bespaar 3,57% tot 7,14% aan traditionele makelaarskosten.",
        },
      ],
      trustStats: [
        { value: "48 uur", label: "Doorlooptijd voor concreet bod" },
        { value: "0%", label: "Makelaars- of advieskosten" },
        { value: "100%", label: "Eigen vermogen & Duitse notaris" },
      ],
      marketsLabel: "Actieve Aankoopregio's:",
      markets: [
        "Düsseldorf & NRW",
        "Berlijn",
        "Hamburg",
        "Rijn-Main",
        "München",
      ],
    },
    form: {
      heading: "Vraag Uw Vrijblijvend Bod Aan",
      subheading:
        "Vul hieronder de kerngegevens van uw Duitse pand in. Ons aankoopteam reageert binnen 48 uur.",
      prefillBannerTitle: "Overgenomen uit Waardecalculator",
      prefillBannerSubtitle: "Indicatieve bandbreedte:",
      clearPrefill: "Wissen",
      fields: {
        fullName: {
          label: "Volledige Naam",
          placeholder: "bijv. Hendrik van der Berg",
        },
        email: {
          label: "E-mailadres",
          placeholder: "hendrik@voorbeeld.nl",
        },
        phone: {
          label: "Telefoonnummer",
          placeholder: "+31 6 1234 5678 of +49 170 1234567",
        },
        cityOrPostcode: {
          label: "Duitse Stad of Postcode (PLZ)",
          placeholder: "bijv. 40212 Düsseldorf of Essen",
        },
        propertyType: {
          label: "Type Vastgoed",
          options: {
            etw: "Verhuurd Appartement (Eigentumswohnung)",
            mfh: "Meergezinswoning (Mehrfamilienhaus)",
            portfolio: "Woningportefeuille (2+ Objecten)",
          },
        },
        units: {
          label: "Aantal Verhuurde Eenheden",
          placeholder: "bijv. 6",
        },
        monthlyNetRent: {
          label: "Maandelijkse Netto Kale Huur (€)",
          placeholder: "bijv. 4800",
        },
        condition: {
          label: "Staat van Onderhoud",
          options: {
            renovated: "Gerenoveerd (Gemoderniseerd)",
            well_maintained: "Goed Onderhouden",
            needs_renovation: "Renovatiebehoeftig",
          },
        },
        notes: {
          label: "Aanvullende Opmerkingen (Optioneel)",
          placeholder:
            "Bouwjaar, energielabel, eventuele leegstand of gewenste overdrachtsdatum...",
        },
        consent:
          "Ik ga ermee akkoord dat Huurbaken contact opneemt voor een vrijblijvend aankoopvoorstel (fictieve demo-inzending).",
      },
      submitIdle: "Vraag Gratis 48-uurs Bod Aan",
      submitLoading: "Verzenden naar Aankoopdesk...",
      privacyNote:
        "100% vertrouwelijke behandeling. Huurders worden nooit zonder uw toestemming benaderd.",
      errors: {
        fullNameRequired: "Vul uw volledige naam in (minimaal 2 tekens).",
        emailInvalid: "Vul een geldig e-mailadres in.",
        phoneInvalid:
          "Vul een geldig telefoonnummer in (minimaal 7 cijfers).",
        cityRequired: "Vul de Duitse stad of postcode (PLZ) in.",
        unitsInvalid: "Vul minimaal 1 verhuurde eenheid in.",
        rentInvalid:
          "Vul een geldige maandelijkse netto kale huur in euro's in.",
        consentRequired: "Bevestig uw akkoord voor contactopname.",
        genericServer:
          "Uw aanvraag kon momenteel niet worden verwerkt. Controleer uw gegevens en probeer het opnieuw.",
      },
      success: {
        badge: "Aanvraag Geregistreerd",
        title: "Bedankt — uw dossier ligt bij ons aankoopteam.",
        description:
          "Onze Duitse aankoopdesk heeft uw pandgegevens ontvangen en stuurt binnen 48 werkuren een onderbouwd, vrijblijvend bod.",
        referenceLabel: "Referentienummer",
        nextStepsTitle: "Vervolgstappen",
        nextSteps: [
          "Eerste controle van huurstaat en microlocatie in Düsseldorf binnen 24 uur.",
          "Schriftelijk, vrijblijvend aankoopvoorstel binnen 48 uur.",
          "Optionele discrete eenmalige bezichtiging zonder onrust bij huurders.",
        ],
        resetButton: "Nog een Pand Indienen",
      },
    },
    calculator: {
      eyebrow: "Directe Rendementsindicatie",
      title: "Interactieve Duitse Verhuur-Waardecalculator",
      subtitle:
        "Stel uw maandelijkse netto kale huur (Nettokaltmiete), aantal verhuurde eenheden en onderhoudsstaat in voor een directe indicatie van de aankoopwaarde.",
      monthlyRentLabel: "Maandelijkse Netto Kale Huur (Nettokaltmiete)",
      monthlyRentHelper:
        "Totale kale maandhuur exclusief servicekosten (Nebenkosten)",
      unitsLabel: "Aantal Verhuurde Eenheden",
      unitsHelper:
        "Van enkele Eigentumswohnung tot compleet Mehrfamilienhaus",
      conditionLabel: "Bouwkundige Staat",
      conditions: {
        renovated: {
          label: "Gerenoveerd",
          hint: "Dak, gevel, verwarming en woningen gemoderniseerd",
        },
        well_maintained: {
          label: "Goed Onderhouden",
          hint: "Degelijke technische staat, regulier onderhoud",
        },
        needs_renovation: {
          label: "Renovatiebehoeftig",
          hint: "Achterstallig onderhoud of verduurzaming nodig",
        },
      },
      resultEyebrow: "Indicatieve Directe Koopprijs",
      resultRangeLabel: "Geschatte Huurbaken Biedingsrange",
      annualRentLabel: "Jaarlijkse Netto Kale Huur",
      multipleLabel: "Duits Huurveelvoud (Faktor)",
      yieldLabel: "Impliciet Netto Rendement",
      unitSuffix: "eenheid",
      unitsSuffix: "eenheden",
      ctaButton: "Gebruik Deze Gegevens in Biedingsaanvraag",
      disclaimer:
        "Indicatieve richtwaarde op basis van gangbare Duitse huurveelvouden (Vervielfältiger). Het definitieve bod hangt af van microlocatie, huurdersstructuur, WEG-notulen en bouwkundige inspectie.",
    },
    timeline: {
      eyebrow: "Helder Aankoopproces",
      title: "Van Aanvraag tot Duitse Notariële Uitbetaling in 4 Stappen",
      subtitle:
        "Ontwikkeld voor Nederlandse en internationale verhuurders die zekerheid, discretie en snelheid zoeken.",
      ctaLink: "Bekijk het volledige Duitse notariële tijdspad",
      steps: [
        {
          step: "01",
          title: "Kerngegevens Indienen",
          duration: "2 Minuten",
          description:
            "Deel stad/PLZ, aantal eenheden en netto kale maandhuur via ons formulier — geen uitgebreide verkoopbrochure nodig.",
        },
        {
          step: "02",
          title: "Analyse & Bod binnen 48 uur",
          duration: "Binnen 48 uur",
          description:
            "Onze analisten toetsen lokale Mietspiegel, microlocatie en staat van het pand voor een scherp, vrijblijvend bod.",
        },
        {
          step: "03",
          title: "Discrete Eenmalige Inspectie",
          duration: "1 Geplande Afspraak",
          description:
            "Past het bod? Dan plannen wij één rustige technische opname in — geen open huizen of ongeruste huurders.",
        },
        {
          step: "04",
          title: "Notaris & Uitbetaling",
          duration: "4–6 Weken",
          description:
            "Wij schakelen een Duitse notaris (Notar) in, regelen de Grundbuch-inschrijving en maken de koopsom direct over.",
        },
      ],
    },
    comparison: {
      eyebrow: "Waarom Direct Verkopen?",
      title: "Directe Verkoop aan Huurbaken vs. Traditionele Makelaar",
      subtitle:
        "Een openbare verkoop via een makelaar brengt onrust onder huurders, hoge courtage en maandenlange onzekerheid met zich mee.",
      criteriaHeader: "Vergelijkingspunt",
      huurbakenHeader: "Direct aan Huurbaken",
      huurbakenBadge: "Directe Koper",
      brokerHeader: "Traditionele Makelaar (Makler)",
      rows: [
        {
          criterion: "Courtage & Kosten",
          huurbaken: "0% courtage — u ontvangt 100% van de overeengekomen koopprijs",
          broker: "3,57%–7,14% incl. btw gedeeld of ten laste van de netto-opbrengst",
        },
        {
          criterion: "Privacy van Huurders",
          huurbaken: "100% off-market; 1 discrete opname, geen publieke portals",
          broker: "Openbare advertenties, interieurfoto's en talloze bezichtigingen",
        },
        {
          criterion: "Snelheid van Bod",
          huurbaken: "Schriftelijk bod binnen 48 uur; levering binnen 4–6 weken",
          broker: "Gemiddeld 4–9 maanden verkooptijd plus financieringstrajecten",
        },
        {
          criterion: "Financieringszekerheid",
          huurbaken: "Aankoop met eigen vermogen; geen financieringsvoorbehoud",
          broker: "Transacties stranden regelmatig op banktaxaties of hypotheektoets",
        },
        {
          criterion: "Staat van het Pand",
          huurbaken: "Aankoop 'as-is', inclusief achterstallig onderhoud of lage huren",
          broker: "Vaak herstelwerk vereist of korting bij verhuurde oplevering",
        },
      ],
    },
    whatWeBuy: {
      eyebrow: "Aankoopprofiel",
      title: "Wat Huurbaken Aankoopt in Duitsland",
      subtitle:
        "Wij zijn volledig gespecialiseerd in verhuurd Duits woningvastgoed — van losse appartementen tot omvangrijke portefeuilles.",
      cards: [
        {
          tag: "Individueel Object",
          title: "Verhuurde Appartementen",
          germanTerm: "Eigentumswohnung (ETW)",
          description:
            "Losse verhuurde appartementen in degelijke wooncomplexen, ook met langlopende lagere huurcontracten of aankomend WEG-onderhoud.",
          bullets: [
            "1 of meer verhuurde woningen binnen een VvE (WEG)",
            "Bestaande huurders blijven beschermd onder § 566 BGB",
            "Geen lege oplevering vereist",
          ],
        },
        {
          tag: "Kernfocus",
          title: "Meergezinswoningen",
          germanTerm: "Mehrfamilienhaus (MFH)",
          description:
            "Volledige verhuurde woongebouwen of panden met kleine winkelplint (overwegend wonen) in Duitse A-, B- en sterke C-steden.",
          bullets: [
            "3 tot 40+ wooneenheden onder één dak",
            "Alle onderhoudstoestanden welkom (gemoderniseerd tot renovatie)",
            "Snelle beoordeling van huurstaat en Grundbuch",
          ],
        },
        {
          tag: "Portefeuille-exit",
          title: "Woningportefeuilles",
          germanTerm: "Wohnungsportfolios (2+ Objecten)",
          description:
            "Efficiënte totaalovername voor Nederlandse family offices of particuliere beleggers die meerdere Duitse objecten tegelijk willen afstoten.",
          bullets: [
            "Eén gecoördineerde transactie of regionale bundeling",
            "Begeleiding in Nederlands én Engels over de grens",
            "Flexibele overdrachtsdata passend bij uw fiscale planning",
          ],
        },
      ],
      regionsTitle: "Belangrijkste Duitse Aankoopregio's",
      regionsSubtitle:
        "Sterke lokale marktkennis in Noordrijn-Westfalen en de belangrijkste Duitse grootstedelijke regio's:",
      regions: [
        {
          city: "Düsseldorf & NRW",
          region: "Ruhrgebied & Rijnland",
          focus: "Düsseldorf, Keulen, Essen, Dortmund, Duisburg, Krefeld",
        },
        {
          city: "Berlijn & Brandenburg",
          region: "Hoofdstadregio",
          focus: "Binnen & buiten de S-Bahn-ring, Potsdam",
        },
        {
          city: "Hamburg & Noord",
          region: "Hanzeregio",
          focus: "Hamburg, Bremen, Hannover, Lübeck",
        },
        {
          city: "Rijn-Main & Zuid",
          region: "Economische Kernen",
          focus: "Frankfurt, Wiesbaden, Stuttgart, München",
        },
      ],
    },
    faq: {
      eyebrow: "Vragen van Verhuurders",
      title: "Veelgestelde Vragen",
      subtitle:
        "Heldere antwoorden over Duits huurrecht, waardebepaling en onze grensoverschrijdende notariële afwikkeling.",
      moreLink: "Bekijk alle veelgestelde vragen & aankoopcriteria",
      items: [
        {
          question: "Wat gebeurt er met mijn huurders als ik aan Huurbaken verkoop?",
          answer:
            "Volgens het Duitse recht (§ 566 BGB — 'Kauf bricht nicht Miete') gaan alle lopende huurcontracten automatisch en onder identieke voorwaarden over op Huurbaken. Wij zijn een langetermijnbelegger: huurders behouden hun woning en waarborgsommen worden wettelijk overgedragen.",
        },
        {
          question: "Moet ik eerst renoveren of huurders opzeggen vóór een bod?",
          answer:
            "Nee. Wij kopen verhuurd vastgoed strikt 'as-is'. Of uw pand nu volledig gemoderniseerd is of achterstallig onderhoud, verduurzamingsopgaven of lage historische huren kent: wij verwerken dat transparant in ons bod binnen 48 uur.",
        },
        {
          question: "Hoe kan ik verkopen met 0% makelaarskosten?",
          answer:
            "Huurbaken is geen makelaar of leadplatform, maar de directe eindkoper op eigen balans. Omdat er geen tussenpersoon betrokken is, betaalt u geen courtage.",
        },
        {
          question: "Ik woon in Nederland. Kan de Duitse notarisafwikkeling op afstand?",
          answer:
            "Ja. Wij werken dagelijks voor Nederlandse en internationale eigenaren van Duits vastgoed. Alle documenten lichten wij in het Nederlands of Engels toe, en ondertekening kan via een Duitse notaris met volmacht (Vollmacht) plaatsvinden zonder reis naar Duitsland.",
        },
      ],
    },
    howItWorksPage: {
      badge: "Stappenplan & Duitse Notarisgids",
      title: "Zo Werkt Direct Verkopen aan Huurbaken",
      subtitle:
        "Een voorspelbaar, discreet vierstappentraject volgens Duits vastgoedrecht — zodat u bij elke mijlpaal precies weet waar u aan toe bent.",
      phasesEyebrow: "Direct Aankoopproces in 4 Fasen",
      phasesTitle: "Gebouwd voor Snelheid, Zekerheid & Rust voor Huurders",
      phases: [
        {
          number: "01",
          title: "Vertrouwelijke Intake",
          timing: "Dag 1",
          summary:
            "Deel de basisgegevens van uw appartement, Mehrfamilienhaus of portefeuille.",
          details: [
            "Stad / postcode (PLZ), type vastgoed, aantal eenheden en netto kale maandhuur.",
            "Optioneel een huurstaat (Mieterliste) of energielabel indien beschikbaar.",
            "Op verzoek direct een getekende geheimhoudingsverklaring (NDA).",
          ],
        },
        {
          number: "02",
          title: "Analyse & 48-uurs Bod",
          timing: "Binnen 48 Uur",
          summary:
            "Ons aankoopteam in Düsseldorf waardeert het object op locatie en rendement.",
          details: [
            "Toetsing aan lokale Mietspiegel, Bodenrichtwert en technisch investeringsprofiel.",
            "Schriftelijk, vrijblijvend koopvoorstel met duidelijke overnamecondities.",
            "Vaste Nederlandstalige of Engelstalige contactpersoon voor toelichting.",
          ],
        },
        {
          number: "03",
          title: "Discrete Eenmalige Opname",
          timing: "Week 1–2",
          summary:
            "Eén gecoördineerde bouwkundige opname — nooit storende bezichtigingen.",
          details: [
            "Inspectie van algemene ruimtes, dak, verwarming en representatieve eenheden.",
            "Desgewenst rustig gepresenteerd als periodieke technische inspectie.",
            "Controle van Grundbuchauszug, Teilungserklärung (bij ETW) en huurdossiers.",
          ],
        },
        {
          number: "04",
          title: "Notaris & Overdracht",
          timing: "Week 3–6",
          summary:
            "Rechtsgeldige Duitse notariële akte en gegarandeerde uitbetaling.",
          details: [
            "De Duitse notaris stelt de koopakte (Kaufvertrag) op conform het BGB.",
            "Netto overdracht van huurwaarborgsommen (Mietkautionen) en lopende huren.",
            "Directe uitbetaling van de koopsom zodra de notaris Kaufpreisfälligkeit meldt.",
          ],
        },
      ],
      notaryEyebrow: "Duitse Juridische Stappen",
      notaryTitle: "Het Duitse Notariële Tijdspad (Notartermin)",
      notarySubtitle:
        "In Duitsland gaat eigendom uitsluitend over via een beëdigd notaris. Zo begeleidt Huurbaken elke wettelijke stap:",
      notaryMilestones: [
        {
          week: "Week 2–3",
          germanTerm: "Kaufvertragsentwurf",
          title: "Ontwerp Koopakte",
          description:
            "De Duitse notaris stelt de conceptakte op. Wij leveren een heldere Nederlandse of Engelse samenvatting naast de Duitse wettekst.",
        },
        {
          week: "Week 3–4",
          germanTerm: "Beurkundung",
          title: "Notariële Passering",
          description:
            "Bindende ondertekening bij de notaris in Düsseldorf — of eenvoudig vanuit Nederland via een geapostilleerde volmacht (Vollmacht).",
        },
        {
          week: "Week 4–5",
          germanTerm: "Auflassungsvormerkung",
          title: "Vooraantekening Kadaster",
          description:
            "De notaris registreert de vooraantekening in het Grundbuch en vraagt eventuele royementen (Löschungsbewilligung) bij uw bank op.",
        },
        {
          week: "Week 5–6",
          germanTerm: "Kaufpreisfälligkeit",
          title: "Betaling & Economische Overdracht",
          description:
            "Zodra aan alle voorwaarden is voldaan, verklaart de notaris de koopsom opeisbaar. Huurbaken maakt direct 100% van het bedrag over.",
        },
      ],
      checklistTitle: "Handige Documenten (Niet Nodig om te Starten)",
      checklistSubtitle:
        "Voor een bod binnen 48 uur volstaan huur- en locatiegegevens. Voor de notaris verzamelen wij samen:",
      checklistItems: [
        "Actuele huurstaat (Mieterliste) & lopende huurovereenkomsten",
        "Recent kadastraal uittreksel (Grundbuchauszug)",
        "Energieprestatiecertificaat (Energieausweis)",
        "Bij ETW: Splitsingsakte (Teilungserklärung) & recente WEG-notulen",
        "Overzicht van recente renovaties of staat van de verwarmingsinstallatie",
        "Eventuele aflosnota van de huidige Duitse hypotheekbank",
      ],
      ctaTitle: "Benieuwd wat Huurbaken direct biedt?",
      ctaSubtitle:
        "Ontvang binnen 48 uur een vrijblijvend aankoopvoorstel voor uw verhuurde Duitse vastgoed.",
      ctaButton: "Vraag Uw Vrijblijvende Waardebepaling Aan",
    },
    aboutFaqPage: {
      badge: "Over Huurbaken & Veelgestelde Vragen",
      title: "Een Betrouwbaar Baken voor Nederlandse & Internationale Eigenaren in Duitsland",
      subtitle:
        "Huurbaken is opgericht om particuliere verhuurders en familiebeleggers een rustige, transparante en directe exit te bieden uit Duits woningvastgoed — zonder makelaars of onrust.",
      missionTitle: "Onze Grensoverschrijdende Aankoopvisie",
      missionParagraphs: [
        "Veel Nederlandse en internationale beleggers kochten de afgelopen decennia appartementen of Mehrfamilienhäuser in Duitsland vanwege het stabiele rendement. Na verloop van tijd kunnen beheer op afstand, nieuwe Duitse energieregels (GEG), VvE-vergaderingen of persoonlijke plannen zwaar gaan wegen.",
        "Via een reguliere makelaar belandt u in maandenlange trajecten vol publieke foto's, onrustige huurders en onzekere bankfinanciering van kopers. Huurbaken neemt die zorg weg als directe, kapitaalkrachtige koper met communicatie in het Nederlands en Engels.",
        "Bij iedere aankoop staat het Duitse huurrecht (§ 566 BGB) centraal. Wij kopen voor de lange termijn, zodat huurders verzekerd blijven van hun woning terwijl u direct over uw vermogen beschikt.",
      ],
      pillars: [
        {
          title: "Directe Koper op Eigen Balans",
          description:
            "Wij zijn geen tussenpersoon of doorverkoper. Huurbaken koopt rechtstreeks aan met gecommitteerd eigen vermogen.",
        },
        {
          title: "Uitvoering in NL · EN · DE",
          description:
            "Spreek in uw eigen taal met ons team terwijl ons kantoor in Düsseldorf schakelt met Duitse notarissen, beheerders en het Grundbuchamt.",
        },
        {
          title: "Discretie voor Huurders",
          description:
            "Volledige off-market afwikkeling zonder openbare internetadvertenties of storende kijkdagen.",
        },
      ],
      criteriaEyebrow: "Aankoopmandaat",
      criteriaTitle: "Onze Duitse Aankoopcriteria",
      criteriaSubtitle:
        "Wij beoordelen ieder object individueel binnen onderstaande richtlijnen:",
      criteriaRows: [
        {
          label: "Objecttypen",
          value:
            "Verhuurde Eigentumswohnungen (ETW), Mehrfamilienhäuser (MFH), Woningportefeuilles (2+ eenheden)",
        },
        {
          label: "Doelregio's",
          value:
            "Düsseldorf & Noordrijn-Westfalen, Berlijn, Hamburg, Frankfurt/Rijn-Main, München, Stuttgart en sterke B/C-steden",
        },
        {
          label: "Verhuurstatus",
          value:
            "Volledig of grotendeels verhuurd (minimaal 70% verhuurd; langlopende contracten welkom)",
        },
        {
          label: "Bouwkundige Staat",
          value:
            "Gerenoveerd, goed onderhouden of renovatiebehoeftig (aankoop as-is)",
        },
        {
          label: "Transactieomvang",
          value: "€ 120.000 (losse ETW) tot € 15.000.000 (portefeuilles)",
        },
        {
          label: "Courtage",
          value: "0% — rechtstreekse aankoop zonder makelaarskosten",
        },
      ],
      faqCategories: [
        {
          category: "Waardering & Prijsvorming",
          items: [
            {
              question: "Hoe berekent Huurbaken het aankoopbod?",
              answer:
                "Wij waarderen primair op duurzame netto kale jaarhuur (Jahresnettokaltmiete), lokale Duitse huurveelvouden (Vervielfältiger), microlocatie, technische staat en eventuele WEG-reserves.",
            },
            {
              question: "Is het bod binnen 48 uur voor mij bindend?",
              answer:
                "Nee. Ons eerste aanbod is 100% gratis en vrijblijvend. Naar Duits recht komt een bindende koop pas tot stand bij ondertekening ten overstaan van een Duitse notaris.",
            },
            {
              question: "Kan ik verkopen als er nog een Duitse hypotheek op het pand rust?",
              answer:
                "Ja. Bij de notariële afwikkeling wordt een eventuele restschuld rechtstreeks uit de koopsom afgelost tegen royement (Löschungsbewilligung), waarna u het netto-overschot ontvangt.",
            },
          ],
        },
        {
          category: "Huurders & Onderhoudsstaat",
          items: [
            {
              question: "Krijgen mijn huurders direct te horen dat het pand te koop staat?",
              answer:
                "Nee. Omdat wij off-market aankopen zonder openbare plaatsing op portals, blijft de verkenning volledig discreet. Onze eenmalige technische opname plannen wij in overleg met u.",
            },
            {
              question: "Koopt Huurbaken ook panden met achterstallig onderhoud of lage huren?",
              answer:
                "Zeker. Wij kopen regelmatig vooroorlogse en jaren 60–80 panden met verduurzamingsopgaven of lage historische huren en prijzen benodigde investeringen transparant in.",
            },
          ],
        },
        {
          category: "Grensoverschrijdend & Notaris",
          items: [
            {
              question: "Moet ik naar Düsseldorf reizen voor de notarisafspraak?",
              answer:
                "Dat hoeft niet. U kunt persoonlijk aanwezig zijn of iemand machtigen via een notariële volmacht (Vollmacht) die u in Nederland ondertekent en laat voorzien van een apostille.",
            },
            {
              question: "Wie betaalt de Duitse notaris en overdrachtsbelasting (Grunderwerbsteuer)?",
              answer:
                "Conform het Duitse gebruik betaalt de koper (Huurbaken) de notariskosten, kadasterkosten en de Duitse overdrachtsbelasting (Grunderwerbsteuer).",
            },
          ],
        },
      ],
      ctaTitle: "Een specifieke vraag over uw Duitse pand?",
      ctaSubtitle:
        "Neem direct contact op met onze aankoopdesk of vraag binnen 48 uur een vrijblijvend bod aan.",
      ctaButton: "Naar Waardebepaling & Contactdesk",
    },
    contactPage: {
      badge: "Directe Aankoopdesk · Düsseldorf",
      title: "Spreek Direct met Ons Duitse Aankoopteam",
      subtitle:
        "Dien uw pandgegevens in voor een vrijblijvend bod binnen 48 uur, of neem rechtstreeks contact op met onze Nederlandstalige en Engelstalige desk.",
      officeTitle: "Aankoopkantoor Düsseldorf (Testgegevens)",
      officeCompany: "Huurbaken Immobilien Ankauf GmbH (Fictieve Demo)",
      officeAddressLines: [
        "Königsallee 60F",
        "40212 Düsseldorf",
        "Noordrijn-Westfalen, Duitsland",
      ],
      phoneLabel: "Directe Aankooplijn",
      phoneValue: "+49 (0) 211 000 0480",
      emailLabel: "E-mail Aankoopdesk",
      emailValue: "acquisitions@huurbaken-demo.de",
      hoursLabel: "Openingstijden (CET)",
      hoursValue: "Ma – Vr, 08:30 – 18:30 CET",
      languagesLabel: "Voertalen",
      languagesValue: "Nederlands (NL), Engels (EN), Duits (DE)",
      slaTitle: "48-Uurs Waarderingsgarantie",
      slaDescription:
        "Elke volledige vastgoedaanvraag via deze desk ontvangt binnen twee werkdagen een onderbouwde schriftelijke koopindicatie.",
      demoNoticeTitle: "Kennisgeving Fictieve Demo",
      demoNoticeText:
        "Huurbaken is een fictief vastgoedmerk dat is ontwikkeld voor demonstratiedoeleinden. Het getoonde adres, telefoonnummer, e-mailadres en bedrijfsgegevens zijn realistische testdata; er vindt geen echte vastgoedtransactie plaats.",
    },
    footer: {
      tagline:
        "Directe koper van verhuurde Duitse woningen, Mehrfamilienhäuser en woningportefeuilles. Voor Nederlandse en internationale verhuurders die zekerheid zonder makelaar zoeken.",
      officeHeading: "Testkantoor (Duitsland)",
      officeLines: [
        "Huurbaken Immobilien Ankauf GmbH",
        "Königsallee 60F, 40212 Düsseldorf",
        "Tel: +49 (0) 211 000 0480",
        "acquisitions@huurbaken-demo.de",
      ],
      navigationHeading: "Navigatie",
      marketsHeading: "Aankoopmarkten",
      marketsList: [
        "Düsseldorf & Noordrijn-Westfalen",
        "Berlijn & Potsdam",
        "Hamburg & Noord-Duitsland",
        "Frankfurt / Rijn-Main",
        "München & Stuttgart",
      ],
      demoBadge: "Fictieve Demo-website",
      demoNotice:
        "Kennisgeving Fictieve Demo: Huurbaken is een fictieve Duitse vastgoedaankoopmaatschappij voor dit project. Alle kantoorgegevens, telefoonnummers en rekenvoorbeelden zijn uitsluitend realistische testgegevens.",
      copyright: "© 2026 Huurbaken (Demo). Alle rechten voorbehouden.",
      marketsShortLine: "Düsseldorf · NRW · Berlijn · Hamburg",
    },
  },
};
