import PricingPageContent from "@/components/PricingPageContent";

const SITE_URL = "https://www.tishbitedigital.co.za";

export const metadata = {
  title: "Pricing & Payment Options | Tishbite Digital",
  description:
    "Real starting prices for website design, SEO, branding, WhatsApp setup and growth bundles in South Africa — with instalment plans, no quote required to see what things cost.",
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: {
    title: "Pricing & Payment Options | Tishbite Digital",
    description: "Real starting prices and instalment plans for every Tishbite Digital service and bundle.",
    url: `${SITE_URL}/pricing`,
    images: [{ url: `${SITE_URL}/assets/tishbiteHero.png` }],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Pricing", item: `${SITE_URL}/pricing` },
  ],
};

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PricingPageContent />
    </>
  );
}
