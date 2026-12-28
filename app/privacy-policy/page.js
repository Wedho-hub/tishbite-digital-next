import PrivacyPolicyPageContent from "@/components/PrivacyPolicyPageContent";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Tishbite Digital collects, uses and protects your personal information in South Africa and worldwide, including your rights under POPIA and the GDPR.",
  alternates: { canonical: "https://www.tishbitedigital.co.za/privacy-policy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyPageContent />;
}
