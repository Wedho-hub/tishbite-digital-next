import HowWeWorkPageContent from "@/components/HowWeWorkPageContent";
import { HOW_WE_WORK_STEPS } from "@/lib/howWeWorkSteps";

export const metadata = {
  title: "Our Process: How We Build Digital Growth Systems",
  description:
    "Discover our transparent, collaborative 4-step process: Discovery, Strategy, Development, and Launch. Built to deliver measurable results for businesses in South Africa and worldwide.",
  keywords: [
    "web design process South Africa",
    "digital agency workflow",
    "how Tishbite Digital works",
    "website development process South Africa",
  ],
  alternates: { canonical: "https://www.tishbitedigital.co.za/how-we-work" },
  openGraph: {
    title: "Our Process: How We Build Digital Growth Systems",
    description:
      "Transparent, collaborative, results-focused — see how Tishbite Digital turns your goals into a clear action plan.",
    url: "https://www.tishbitedigital.co.za/how-we-work",
    images: [{ url: "https://www.tishbitedigital.co.za/assets/tishbiteHero.png" }],
  },
};

const howToStructuredData = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How Tishbite Digital Builds Your Growth System",
  description:
    "Our transparent, collaborative 4-step process: Discovery, Strategy, Development, and Launch.",
  step: HOW_WE_WORK_STEPS.map((step) => ({
    "@type": "HowToStep",
    position: Number(step.number),
    name: step.title,
    text: step.body,
  })),
};

export default function HowWeWorkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToStructuredData) }}
      />
      <HowWeWorkPageContent />
    </>
  );
}
