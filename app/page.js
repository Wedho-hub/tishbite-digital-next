import HomePageContent from "@/components/HomePageContent";

export const metadata = {
  title: "South Africa Web Design, SEO & Lead Generation",
  description:
    "Websites, SEO, and digital systems built for small businesses and new entrepreneurs in South Africa and worldwide — turn online traffic into real leads and sales.",
  keywords: [
    "web design South Africa",
    "SEO South Africa",
    "small business website South Africa",
    "new entrepreneur digital marketing South Africa",
    "lead generation website South Africa",
    "WhatsApp marketing South Africa",
    "startup website South Africa",
    "digital marketing agency South Africa",
    "website design company South Africa",
    "web design agency worldwide",
    "remote web design and SEO agency",
  ],
  alternates: {
    canonical: "https://www.tishbitedigital.co.za/",
  },
  openGraph: {
    title: "Digital Growth for South African Small Businesses & Entrepreneurs",
    description:
      "Websites. SEO. Ads. Built to generate leads, sales, and WhatsApp enquiries for small businesses and new entrepreneurs in South Africa and worldwide.",
    url: "https://www.tishbitedigital.co.za/",
    images: [
      {
        url: "https://www.tishbitedigital.co.za/assets/tishbiteHero.png",
        width: 1200,
        height: 630,
        alt: "Tishbite Digital — South Africa Digital Marketing Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://www.tishbitedigital.co.za/assets/tishbiteHero.png"],
  },
};

const SOCIAL_PROFILES = [
  "https://web.facebook.com/profile.php?id=61584656188539",
  "https://www.instagram.com/tishbitedigital/",
  "https://za.pinterest.com/Tishbite_Digital/",
  "https://g.page/r/CcbaVAYMBDDAEBM",
];

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.tishbitedigital.co.za/#website",
      name: "Tishbite Digital",
      url: "https://www.tishbitedigital.co.za/",
    },
    {
      "@type": "Organization",
      "@id": "https://www.tishbitedigital.co.za/#organization",
      name: "Tishbite Digital",
      url: "https://www.tishbitedigital.co.za/",
      logo: {
        "@type": "ImageObject",
        url: "https://www.tishbitedigital.co.za/assets/tishbiteFullLogo.png",
        caption: "Tishbite Digital Logo",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+27640584229",
        contactType: "customer service",
        availableLanguage: ["English"],
        areaServed: ["ZA", "Worldwide"],
      },
      sameAs: SOCIAL_PROFILES,
    },
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": "https://www.tishbitedigital.co.za/#localbusiness",
      name: "Tishbite Digital",
      url: "https://www.tishbitedigital.co.za/",
      telephone: "+27640584229",
      priceRange: "R399 – R28,000+",
      currenciesAccepted: "ZAR",
      paymentAccepted: "Cash, EFT, Instalment Plans",
      areaServed: [
        { "@type": "Country", name: "South Africa" },
        { "@type": "State", name: "Western Cape" },
        { "@type": "City", name: "Cape Town" },
        { "@type": "City", name: "Bellville" },
        { "@type": "City", name: "Claremont" },
        { "@type": "City", name: "Stellenbosch" },
        { "@type": "City", name: "Somerset West" },
        { "@type": "City", name: "Paarl" },
        { "@type": "Place", name: "Worldwide" },
      ],
      description:
        "Tishbite Digital helps small businesses and new entrepreneurs in South Africa and worldwide get more clients online through websites, SEO, ads, WhatsApp lead generation, and automation.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cape Town",
        addressRegion: "Western Cape",
        addressCountry: "ZA",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -33.9249,
        longitude: 18.4241,
      },
      hasMap: "https://g.page/r/CcbaVAYMBDDAEBM",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00",
      },
      image: "https://www.tishbitedigital.co.za/assets/tishbiteHero.png",
      sameAs: SOCIAL_PROFILES,
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do you only work with businesses in Cape Town?",
      acceptedAnswer: { "@type": "Answer", text: "No. We're based in Cape Town, but we work with small businesses and entrepreneurs across South Africa and worldwide — our web design, SEO, and digital growth services are fully remote-friendly, wherever your business is based." },
    },
    {
      "@type": "Question",
      name: "What does the free Website and SEO audit include?",
      acceptedAnswer: { "@type": "Answer", text: "We review your website speed, mobile experience, offer clarity, conversion flow, Google visibility, and lead capture opportunities so you know what is blocking more enquiries and sales." },
    },
    {
      "@type": "Question",
      name: "Can you help if I need more than just a website?",
      acceptedAnswer: { "@type": "Answer", text: "Yes. We build complete growth systems including websites, SEO, Google Business optimization, Meta ads support, WhatsApp lead handling, and CRM automation." },
    },
    {
      "@type": "Question",
      name: "How much does a website cost in South Africa?",
      acceptedAnswer: { "@type": "Answer", text: "Our individual services start from R1,299, a full 5-page lead-generating website is R7,500, and our bundled packages start from R3,999 (Get Found Starter: one-page website, Google Business Profile and WhatsApp setup). Monthly plans start from R399/month. Most packages can be paid in 3 to 6 monthly instalments, and our growth bundles include 1 month free maintenance & support." },
    },
    {
      "@type": "Question",
      name: "How long does it take to build a website?",
      acceptedAnswer: { "@type": "Answer", text: "A standard lead-generating website typically takes 2 to 4 weeks from strategy to launch. More complex builds with integrations or e-commerce can take 4 to 8 weeks. We give you a clear timeline before we start." },
    },
    {
      "@type": "Question",
      name: "Do you offer payment plans or instalments?",
      acceptedAnswer: { "@type": "Answer", text: "Yes. Most of our packages include 3 to 6 monthly instalment options so your business can invest in growth without a large upfront cost." },
    },
    {
      "@type": "Question",
      name: "Can I see examples of your work before hiring you?",
      acceptedAnswer: { "@type": "Answer", text: "Absolutely. Visit our Projects page to see websites and digital systems we have built for South African businesses. We are happy to walk you through the results each project achieved." },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HomePageContent />
    </>
  );
}
