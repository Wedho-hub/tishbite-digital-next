import { fontVariables } from "./fonts";
import "./globals.css";
import PublicWrapper from "@/components/PublicWrapper";
import Analytics from "@/components/Analytics";
import ConsentBanner from "@/components/ConsentBanner";

export const metadata = {
  metadataBase: new URL("https://www.tishbitedigital.co.za"),

  title: {
    default: "Tishbite Digital | Web Design, SEO & Digital Growth in South Africa",
    template: "%s | Tishbite Digital",
  },

  description:
    "Tishbite Digital helps small businesses and new entrepreneurs in South Africa and worldwide get more clients online with lead-generating websites, SEO, Google visibility, and growth-focused digital systems.",

  keywords: [
    "web development South Africa",
    "SEO services South Africa",
    "small business website South Africa",
    "entrepreneur digital marketing South Africa",
    "digital marketing agency South Africa",
    "lead generation websites South Africa",
    "WhatsApp marketing South Africa",
    "startup website South Africa",
    "website design company South Africa",
    "Google Business Profile optimization South Africa",
    "SME digital marketing South Africa",
    "web design agency worldwide",
    "remote web design and SEO agency",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Tishbite Digital | Web Design, SEO & Digital Growth in South Africa",
    description:
      "Tishbite Digital helps small businesses and new entrepreneurs in South Africa and worldwide get more clients online with lead-generating websites, SEO, Google visibility, and growth-focused digital systems.",
    url: "/",
    siteName: "Tishbite Digital",
    locale: "en_ZA",
    type: "website",
  },

  other: {
    "p:domain_verify": "2b680d3a11d3afd36117aea5921a72e2",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={fontVariables}
    >
      <body className="flex flex-col min-h-screen bg-bg text-text-dark">
        <PublicWrapper>{children}</PublicWrapper>
        <Analytics />
        <ConsentBanner />
      </body>
    </html>
  );
}
