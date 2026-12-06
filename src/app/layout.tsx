import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://huurbaken-gules.vercel.app"),
  title: "Huurbaken | Direct Acquisition of Rented German Real Estate",
  description:
    "Sell your rented German apartment, Mehrfamilienhaus, or residential portfolio directly to Huurbaken. Non-binding 48h offer, 0% broker fee, full tenant privacy.",
  openGraph: {
    type: "website",
    url: "https://huurbaken-gules.vercel.app",
    siteName: "Huurbaken",
    title: "Huurbaken | Direct Acquisition of Rented German Real Estate",
    description:
      "Sell your rented German apartment, Mehrfamilienhaus, or residential portfolio directly to Huurbaken. Non-binding 48h offer, 0% broker fee, full tenant privacy.",
    locale: "en_US",
    alternateLocale: ["nl_NL"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0F172A]">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
