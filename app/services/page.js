import ServicesPageContent from "@/components/ServicesPageContent";
import { getZarPerUsd } from "@/lib/currency";

export const metadata = {
  title: "Website Design, SEO & Marketing in South Africa",
  description:
    "Website design, SEO, ads, and WhatsApp automation built for small businesses and new entrepreneurs in South Africa and worldwide who want real growth, not just a website.",
  keywords: [
    "website design South Africa",
    "SEO services small business South Africa",
    "digital marketing entrepreneurs South Africa",
    "lead generation South Africa",
    "WhatsApp marketing South Africa",
    "web development South Africa",
    "startup digital services South Africa",
    "web design services worldwide",
  ],
  alternates: {
    canonical: "https://www.tishbitedigital.co.za/services",
  },
  openGraph: {
    title: "Website Design, SEO & Digital Marketing Services",
    description:
      "Growth-focused digital services for businesses in South Africa and worldwide.",
    url: "https://www.tishbitedigital.co.za/services",
    images: [{ url: "https://www.tishbitedigital.co.za/assets/tishbiteHero.png" }],
  },
};

const servicesStructuredData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Digital Services — Tishbite Digital",
  description:
    "Website design, SEO, digital marketing, and automation services for businesses in South Africa and worldwide.",
  url: "https://www.tishbitedigital.co.za/services",
  provider: { "@id": "https://www.tishbitedigital.co.za/#organization" },
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Lead-Generating Website Development" },
    { "@type": "ListItem", position: 2, name: "Local SEO & Google Visibility" },
    { "@type": "ListItem", position: 3, name: "WhatsApp & CRM Automation" },
    { "@type": "ListItem", position: 4, name: "Meta & Google Ads Management" },
    { "@type": "ListItem", position: 5, name: "Brand Identity & Design" },
  ],
};

export default async function ServicesPage() {
  const rate = await getZarPerUsd();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesStructuredData) }}
      />
      <ServicesPageContent rate={rate} />
    </>
  );
}
