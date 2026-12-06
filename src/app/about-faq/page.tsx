import type { Metadata } from "next";
import { AboutFaqView } from "@/components/pages/AboutFaqView";

export const metadata: Metadata = {
  title: "About & FAQ | Huurbaken",
  description:
    "Learn about Huurbaken's German residential acquisition mandate, cross-border NL-DE closing process, and landlord FAQs.",
};

export default function AboutFaqPage() {
  return <AboutFaqView />;
}
