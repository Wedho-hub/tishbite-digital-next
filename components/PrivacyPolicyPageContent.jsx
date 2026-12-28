import PageHeader from "@/components/PageHeader";
import CookieSettingsButton from "@/components/CookieSettingsButton";

const SECTIONS = [
  {
    heading: "1. Who We Are",
    body: [
      "Tishbite Digital (\"we\", \"us\", \"our\") is a digital agency based in Cape Town, South Africa. We provide web design, SEO, advertising and related digital services to small businesses and entrepreneurs in South Africa and worldwide.",
      "We decide how and why your personal information is used, which makes us the \"responsible party\" under South African law and the \"controller\" under UK and EU law. Our founder, Wellington Dhliwayo, is our Information Officer and is responsible for data protection. Everyone on our team must keep your information confidential and follow this policy.",
      "This policy applies to everyone who uses this website or our services, wherever you live. We follow South Africa's Protection of Personal Information Act 4 of 2013 (POPIA). Where they apply to you, we also respect the rights given by the EU and UK General Data Protection Regulation (GDPR) and other local privacy laws.",
    ],
  },
  {
    heading: "2. Information We Collect",
    body: ["We collect:"],
    list: [
      "Contact details: your name, email address, and phone or WhatsApp number",
      "Business and project details you give us through our forms, by email or on WhatsApp, such as your website, goals, location and budget",
      "Payment records: what you bought, the amount, the payment status and the contact details you entered at checkout. PayFast collects your card details, and we never receive your full card number",
      "How you found us, such as the campaign link you followed before signing up for a free resource",
      "Technical information: your IP address, which we use to limit spam and abuse and which our hosting provider may record in its logs",
      "Usage information, such as the pages you visit, your approximate location and your device type, but only if you accept analytics cookies (see Section 6)",
    ],
    after: [
      "You don't have to give us your information, but without the details marked as required on a form we can't reply, send the resource you asked for or take a payment.",
    ],
  },
  {
    heading: "3. How We Use It, and Our Legal Reasons",
    body: ["We only use your information when the law gives us a reason to:"],
    list: [
      "To reply to enquiries, prepare quotes, and deliver and manage your project: because you asked us to, or because we have a contract with you",
      "To take payments and keep accounting and tax records: because of our contract with you and our legal obligations",
      "To send the free resource you asked for: because you requested it",
      "To send occasional tips or offers by email: with your consent, or because of our legitimate interest in telling people about our services where the law allows it. Every such email has an unsubscribe link",
      "To measure visits and advertising using cookies: only with your consent",
      "To keep our website secure and prevent abuse: because of our legitimate interest in protecting the site and the people who use it",
    ],
    after: [
      "We don't use your information to make automated decisions that have legal or similarly significant effects on you.",
    ],
  },
  {
    heading: "4. Who We Share It With",
    body: ["We do not sell your personal information. We share it only with providers that help us run our business, and only as far as needed:"],
    list: [
      "PayFast (South Africa): processes online payments under its own privacy policy",
      "Vercel: hosts this website",
      "MongoDB Atlas: stores our enquiry, client, subscriber and payment records",
      "Zoho: sends and receives our email",
      "WhatsApp (Meta): carries our messages if you contact us there or ask us to reach you there",
      "Google Analytics and Meta Pixel: measure visits and advertising, only if you accept analytics cookies",
      "YouTube (Google): plays videos embedded in our blog, and loads only when you press play",
      "Authorities, courts or advisers: where the law requires it, or to protect our legal rights",
    ],
  },
  {
    heading: "5. Transfers Between Countries",
    body: [
      "We are based in South Africa, and some of the providers above operate in other countries, including the United States. This means your information may be stored or handled outside the country where you live, in places whose privacy laws may be different from yours.",
      "Where the law requires protection for these transfers, we rely on recognised safeguards, such as the standard contractual clauses in our providers' data protection terms, or on another basis the law allows, such as a transfer needed to carry out our contract with you. You can contact us for more information about these safeguards.",
    ],
  },
  {
    heading: "6. Cookies & Analytics",
    body: [
      "Analytics and advertising cookies are off until you choose \"Accept\" in our cookie notice. If you accept, we may use Google Analytics to see how the site is used, and Meta Pixel to measure our advertising. If you decline, they don't load and the site works as normal.",
      "We store your choice in your browser so we don't have to ask on every page. You can change it at any time. The button below clears your choice, removes the analytics cookies set on this site and shows the notice again.",
    ],
    cookieSettings: true,
  },
  {
    heading: "7. How We Protect It",
    body: [
      "We use reasonable technical and organisational measures to protect your information against loss, misuse and unauthorised access, including encrypted connections (SSL/TLS) across this website. No system is completely secure, but if a breach affects your information, we will notify you and the relevant regulator where the law requires it.",
    ],
  },
  {
    heading: "8. How Long We Keep It",
    body: ["We keep information only as long as we need it for the reasons in Section 3:"],
    list: [
      "Enquiries: while we are discussing your request, and for a reasonable period afterwards in case you come back to us",
      "Client, project and payment records: while we work together, and then for as long as tax, accounting and other laws require",
      "Email subscribers: until you unsubscribe or ask us to delete your details. After you unsubscribe, we may keep your address on file so that we don't email you again",
    ],
    after: ["After that, we delete the information or make it anonymous."],
  },
  {
    heading: "9. Your Rights",
    body: ["Wherever you live, you can ask us to:"],
    list: [
      "Tell you what information we hold about you and give you a copy",
      "Correct information that is wrong or out of date",
      "Delete your information, unless the law requires us to keep it",
      "Stop using your information for marketing, or object to other uses",
      "Stop any use that relies on your consent. This won't affect what we did before you withdrew it",
    ],
    after: [
      "If you are in the European Economic Area or the UK, you can also ask us to restrict how we use your information, or to give it to you or another company in a commonly used digital format. Other countries and US states may give you further rights, and we will respect those that apply to you.",
      "To use any of these rights, email info@tishbitedigital.co.za. It's free in most cases. We may need to confirm who you are, and we aim to reply within one month. We won't treat you differently for using your rights.",
    ],
  },
  {
    heading: "10. Complaints",
    body: [
      "Please contact us first if you can, so we can try to put things right. You can also complain to a data protection regulator at any time:",
    ],
    list: [
      "South Africa: the Information Regulator (inforegulator.org.za)",
      "United Kingdom: the Information Commissioner's Office (ico.org.uk)",
      "European Economic Area: the data protection authority where you live or work (listed at edpb.europa.eu)",
      "Elsewhere: your local privacy or data protection regulator",
    ],
  },
  {
    heading: "11. Children",
    body: [
      "Our services are for businesses and are not aimed at anyone under 18. We don't knowingly collect children's information. If you think a child has given us personal information, contact us and we will delete it.",
    ],
  },
  {
    heading: "12. Contact Us",
    body: [
      "For any privacy question or request, contact our Information Officer, Wellington Dhliwayo, at info@tishbitedigital.co.za or on +27 64 058 4229.",
    ],
  },
  {
    heading: "13. Changes to This Policy",
    body: [
      "We may update this policy when our practices or the law change. The \"Last updated\" date at the top of this page shows the latest version.",
    ],
  },
];

export default function PrivacyPolicyPageContent() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        subtitle="How Tishbite Digital collects, uses and protects your personal information"
      />
      <section className="py-14 bg-bg">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="text-text-muted text-sm mb-10">
            Last updated: 28 December 2026
          </p>

          <div className="space-y-10">
            {SECTIONS.map((section) => (
              <div key={section.heading}>
                <h2
                  className="text-xl font-bold text-primary-dark mb-3"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-text-muted text-sm leading-relaxed mb-3">
                    {paragraph}
                  </p>
                ))}
                {section.list && (
                  <ul className="space-y-2 list-disc pl-5 text-text-muted text-sm leading-relaxed">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.after?.map((paragraph) => (
                  <p key={paragraph} className="text-text-muted text-sm leading-relaxed mt-3">
                    {paragraph}
                  </p>
                ))}
                {section.cookieSettings && <CookieSettingsButton />}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
