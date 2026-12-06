import type { Metadata } from "next";
import { ContactView } from "@/components/pages/ContactView";

export const metadata: Metadata = {
  title: "Contact & Valuation Desk | Huurbaken",
  description:
    "Request a free 48-hour non-binding purchase offer or contact Huurbaken's Düsseldorf acquisition team.",
};

export default function ContactPage() {
  return <ContactView />;
}
