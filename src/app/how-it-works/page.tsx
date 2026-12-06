import type { Metadata } from "next";
import { HowItWorksView } from "@/components/pages/HowItWorksView";

export const metadata: Metadata = {
  title: "How It Works | Huurbaken",
  description:
    "Step-by-step direct acquisition process and German notary closing timeline for rented apartments and Mehrfamilienhäuser.",
};

export default function HowItWorksPage() {
  return <HowItWorksView />;
}
