import LandingPageContent from "@/components/LandingPageContent";
import AuditForm from "@/components/AuditForm";
import { LEAD_OFFERS } from "@/lib/leadOffers";

export const metadata = {
  title: "Free Digital Presence Audit",
  description:
    "Get a free review of your website and socials, plus specific fixes sent to you on WhatsApp — no obligation.",
  alternates: { canonical: "https://www.tishbitedigital.co.za/audit" },
  robots: { index: false, follow: true },
};

export default function AuditPage() {
  return <LandingPageContent offer={LEAD_OFFERS.audit} formSlot={<AuditForm source="audit-page" />} />;
}
