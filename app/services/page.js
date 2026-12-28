import ServicesPageContent from "@/components/ServicesPageContent";
import { SERVICES } from "@/lib/services";

const SITE_URL = "https://www.tishbitedigital.co.za";

export const metadata = {
  title: "Website Design, SEO & Digital Marketing Services in South Africa",
  description:
    "Website design, SEO, Google Business Profile, WhatsApp setup, branding, custom web apps and digital marketing for small businesses and new entrepreneurs in South Africa and worldwide.",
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
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: "Website Design, SEO & Digital Marketing Services",
    description: "Growth-focused digital services for businesses in South Africa and worldwide.",
    url: `${SITE_URL}/services`,
    images: [{ url: `${SITE_URL}/assets/tishbiteHero.png` }],
  },
};

const servicesStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      name: "Digital Services — Tishbite Digital",
      description:
        "Website design, SEO, Google Business Profile, WhatsApp setup, branding, custom web apps and digital marketing for businesses in South Africa and worldwide.",
      url: `${SITE_URL}/services`,
      provider: { "@id": `${SITE_URL}/#organization` },
      itemListElement: SERVICES.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.title,
        url: `${SITE_URL}/services/${s.slug}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
      ],
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesStructuredData) }}
      />
      <ServicesPageContent />
    </>
  );
}
