import { Suspense } from "react";
import ContactPageContent from "@/components/ContactPageContent";

export const metadata = {
  title: "Get Your Free Website & SEO Audit — Contact Us",
  description:
    "Schedule your free website and SEO audit. Ask about our digital growth systems for South African service businesses. Chat via WhatsApp or fill out our form.",
  keywords: [
    "contact Tishbite Digital",
    "free website audit South Africa",
    "free SEO audit South Africa",
    "South Africa digital agency contact",
  ],
  alternates: { canonical: "https://www.tishbitedigital.co.za/contact" },
  openGraph: {
    title: "Get Your Free Website & SEO Audit",
    description: "Schedule your free audit today",
    url: "https://www.tishbitedigital.co.za/contact",
    images: [{ url: "https://www.tishbitedigital.co.za/assets/tishbiteHero.png" }],
  },
};

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactPageContent />
    </Suspense>
  );
}
