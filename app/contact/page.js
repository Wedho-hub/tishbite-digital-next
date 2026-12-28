import { Suspense } from "react";
import ContactPageContent from "@/components/ContactPageContent";

export const metadata = {
  title: "Get Your Free Website & SEO Audit — Contact Us",
  description:
    "Schedule your free website and SEO audit. Ask about our digital growth systems for service businesses in South Africa and worldwide. Chat via WhatsApp or fill out our form.",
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

const contactStructuredData = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Tishbite Digital",
  url: "https://www.tishbitedigital.co.za/contact",
  about: { "@id": "https://www.tishbitedigital.co.za/#organization" },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactStructuredData) }}
      />
      <Suspense fallback={null}>
        <ContactPageContent />
      </Suspense>
    </>
  );
}
