// Single source of truth for the 7 SEO-focused service pages
// (app/services/<slug>/page.js, rendered through ServicePageTemplate).
// Prices are pulled from lib/products.js by title, not re-typed as
// literals, so a price change in one place can't drift out of sync here.

import { getProductByTitle } from "@/lib/products";

const priceFromProduct = (title) => {
  const p = getProductByTitle(title);
  return p ? { amount: p.numericPrice, label: p.price } : null;
};

export const SERVICES = [
  {
    slug: "web-design",
    title: "Website Design",
    shortSummary:
      "Mobile-first, SEO-ready websites built to turn visitors into enquiries, not just visits.",
    metaTitle: "Website Design in South Africa | Tishbite Digital",
    metaDescription:
      "Lead-generating website design for South African businesses — mobile-first, SEO-ready, up to 5 pages, with WhatsApp and call buttons built in. From R7,500.",
    h1: "Website Design in South Africa",
    primaryKeyword: "website design in South Africa",
    secondaryKeywords: [
      "lead-generating website design",
      "small business website South Africa",
      "landing page design for ads",
      "e-commerce website South Africa",
    ],
    intro:
      "A website that looks fine but doesn't bring in enquiries is just an expensive brochure. We design websites in South Africa that are built around one job: turning the people who find you online into leads you can follow up with — on a site you own outright, not one you rent month to month.",
    problems: [
      {
        title: "Visitors arrive, but nobody enquires",
        body: "A website with no clear offer, no trust-building content, and no obvious next step leaves visitors to leave the same way they arrived — without contacting you.",
      },
      {
        title: "It doesn't work properly on a phone",
        body: "Most South African visitors are on mobile. A site that's slow, hard to tap, or built desktop-first quietly loses a large share of its traffic before anyone reads a word.",
      },
      {
        title: "Google can't tell what the site is for",
        body: "Without a clear page structure and SEO-ready content, search engines struggle to understand what a business does and where it operates — so it doesn't show up for the searches that matter.",
      },
    ],
    included: [
      "Up to 5 pages, designed mobile-first and built for speed",
      "Clear offer and trust-building content written to convert, not just describe",
      "WhatsApp and call buttons on every page, so a visitor can reach you in one tap",
      "SEO-ready page structure so Google understands what you do and where",
      "Google Analytics tracking from day one, so you can see what's working",
      "Landing pages for ad campaigns and e-commerce builds — quoted individually, built on the same principles",
    ],
    howWeWork:
      "Every website goes through the same four stages: Discovery & Consultation, Strategy & Planning, Design & Development, then Launch & Ongoing Support — so you always know what's happening and why.",
    priceFrom: priceFromProduct("Lead-Generating Business Website"),
    priceNote: null,
    relatedBundles: ["Get Found Starter", "Trade Pro Pack", "Digital Foundation Suite"],
    projectMatchers: [/maffy/i, /kupuma/i, /veggie/i],
    faqs: [
      {
        q: "How much does a website cost in South Africa?",
        a: "A full 5-page lead-generating website starts from R7,500 once-off. Our Get Found Starter bundle (R3,999) includes a one-page website alongside a Google Business Profile and WhatsApp setup if you want to start smaller. Most options can be paid in instalments — see /pricing for the full breakdown.",
      },
      {
        q: "How long does it take to build a website?",
        a: "A standard lead-generating website typically takes 2 to 4 weeks from strategy to launch. More complex builds with integrations or e-commerce take 4 to 8 weeks. You get a clear timeline before we start.",
      },
      {
        q: "Will my website work properly on mobile?",
        a: "Yes — every site is designed mobile-first, not adapted afterwards, since most of your visitors in South Africa will be on a phone.",
      },
      {
        q: "Do you build e-commerce stores?",
        a: "Yes, e-commerce builds are quoted individually based on your product range and payment needs — get in touch for a specific quote.",
      },
      {
        q: "Is SEO included with the website?",
        a: "Every website is built with SEO-ready structure as standard. Ongoing SEO work — content, local search, technical audits — is a separate service so it can keep improving after launch.",
      },
    ],
    relatedServices: ["seo", "branding", "google-business-profile"],
    relatedBlogSlugs: [],
    whatsappText: "Hi Tishbite, I'm interested in website design (from the Website Design page)",
  },

  {
    slug: "seo",
    title: "SEO Services",
    shortSummary:
      "On-page, technical and local SEO so you show up for the searches your buyers are already making.",
    metaTitle: "SEO Services in South Africa | Tishbite Digital",
    metaDescription:
      "On-page, technical and local SEO for South African businesses, plus AI-search-ready content. Start with our free Website & SEO Audit.",
    h1: "SEO Services in South Africa",
    primaryKeyword: "SEO services in South Africa",
    secondaryKeywords: [
      "local SEO South Africa",
      "technical SEO audit",
      "on-page SEO services",
      "AI search optimisation",
    ],
    intro:
      "Being online isn't the same as being found. SEO services in South Africa only matter if they change where you show up when someone searches for what you sell — in Google, and increasingly in AI search tools. We start every SEO engagement with a free audit, so you know exactly what's holding you back before you spend anything.",
    problems: [
      {
        title: "You're invisible for the searches that matter",
        body: "If your site isn't structured for the keywords real customers type, you're competing for attention you've already lost before the page even loads.",
      },
      {
        title: "Technical issues quietly cap your ranking",
        body: "Slow load times, poor mobile experience, and broken page structure hold a site back no matter how good the content is — and most owners never find out why.",
      },
      {
        title: "Content isn't written for how people search now",
        body: "Search behaviour has shifted toward direct questions and AI-generated answers. Content that isn't structured to answer those questions clearly gets skipped by both Google and AI search tools.",
      },
    ],
    included: [
      "Free Website & SEO Audit — speed and mobile check, SEO and Google visibility review, social profiles audit, 15-minute strategy call",
      "On-page SEO: titles, meta descriptions, heading structure and internal linking",
      "Technical SEO: speed, mobile usability and crawlability fixes",
      "Local SEO, tied directly to your Google Business Profile so the two reinforce each other",
      "AI-search-ready content structure, so answers are clear enough for AI assistants to cite, not just for Google to rank",
    ],
    howWeWork:
      "SEO follows the same Discovery & Consultation, Strategy & Planning, Design & Development, Launch & Ongoing Support process as everything else we build — except here, \"ongoing\" is the point: SEO is a monthly discipline, not a once-off task.",
    priceFrom: null,
    priceNote:
      "There's no single fixed SEO price — scope depends on your site and goals. Start with the free audit below, or see the Local Growth Plan and Growth Acceleration Suite on /pricing for ongoing, priced options.",
    relatedBundles: ["Local Growth Plan", "Growth Acceleration Suite", "Digital Foundation Suite"],
    projectMatchers: [],
    faqs: [
      {
        q: "What does the free Website and SEO audit include?",
        a: "We review your website speed, mobile experience, offer clarity, conversion flow, Google visibility, and lead capture opportunities so you know what is blocking more enquiries and sales.",
      },
      {
        q: "How long does SEO take to show results?",
        a: "Most businesses start seeing movement within 4 to 8 weeks for local, lower-competition terms, with stronger gains building over 3 to 6 months. SEO compounds — it's not a once-off fix.",
      },
      {
        q: "Do you do local SEO for South African businesses?",
        a: "Yes — local SEO is a core part of what we do, tied directly into your Google Business Profile setup so both work together instead of separately.",
      },
      {
        q: "Can you optimise my content for AI search tools, not just Google?",
        a: "Yes. We structure content to answer real questions clearly and directly, which is what both Google's featured snippets and AI assistants look for when citing a source.",
      },
      {
        q: "Is SEO a once-off service or ongoing?",
        a: "Technical and on-page fixes are mostly once-off. Ranking and holding a position is ongoing — which is why we offer monthly plans like the Local Growth Plan rather than only one-time packages.",
      },
    ],
    relatedServices: ["google-business-profile", "web-design", "digital-marketing"],
    relatedBlogSlugs: [],
    whatsappText: "Hi Tishbite, I'm interested in SEO services (from the SEO page)",
  },

  {
    slug: "google-business-profile",
    title: "Google Business Profile Setup & Optimisation",
    shortSummary:
      "Profile setup, photos, posts and a review QR code so you show up for \"near me\" searches.",
    metaTitle: "Google Business Profile Setup South Africa | Tishbite",
    metaDescription:
      "Google Business Profile setup and optimisation for South African businesses — categories, photos, posts, and a review QR code. From R1,499.",
    h1: "Google Business Profile Setup & Optimisation",
    primaryKeyword: "Google Business Profile setup and optimisation",
    secondaryKeywords: [
      "Google Business Profile South Africa",
      "Google My Business setup",
      "near me search optimisation",
      "Google reviews setup",
    ],
    intro:
      "When someone searches \"near me\" in South Africa, Google shows three businesses before anything else. If you're not one of them, you're invisible to buyers who are actively looking for you right now. We set up and optimise Google Business Profiles so that doesn't happen.",
    problems: [
      {
        title: "Your profile is missing, incomplete, or wrong",
        body: "An unclaimed profile, outdated hours, or missing categories send both customers and Google the wrong signal about what your business actually does.",
      },
      {
        title: "No photos, no posts, no proof",
        body: "A bare profile with a handful of photos looks less trustworthy than a competitor's — and Google's own ranking factors reward profiles that stay active.",
      },
      {
        title: "No easy way to collect reviews",
        body: "Reviews are one of the strongest local ranking signals, but without a simple way to ask for them, most happy customers never leave one.",
      },
    ],
    included: [
      "Full profile setup or correction: categories, services, products and a keyword-rich description",
      "10+ quality photos uploaded and organised",
      "Hours, WhatsApp link and website link set up correctly",
      "A printable review QR code, so asking for reviews takes seconds",
      "4 ready-made posts included to get the profile active from day one",
    ],
    howWeWork:
      "Setup usually completes within days, not weeks — it follows the same Discovery, Strategy, Development and Launch process, just compressed, since there's no design or build phase involved.",
    priceFrom: priceFromProduct("Google Business Profile Setup & Optimisation"),
    priceNote: null,
    relatedBundles: ["Get Found Starter", "Trade Pro Pack", "Local Growth Plan"],
    projectMatchers: [],
    faqs: [
      {
        q: "What is a Google Business Profile, and do I already have one?",
        a: "It's the free listing that appears in Google Maps and local search results. Many businesses already have an unclaimed or auto-generated one without realising — we check and either claim and fix it, or set one up from scratch.",
      },
      {
        q: "How long does setup take?",
        a: "The setup itself takes a few days; Google can take a little longer to verify and fully index changes, which is outside our control but normal.",
      },
      {
        q: "Will this help me show up for \"near me\" searches?",
        a: "Yes — correct categories, a complete profile and active reviews are exactly what Google weighs for local \"near me\" results.",
      },
      {
        q: "Do you keep posting to my profile every month?",
        a: "The one-off setup includes 4 starter posts. Ongoing monthly posts, photos and review replies are covered by our Local Growth Plan if you want the profile to stay active without doing it yourself.",
      },
      {
        q: "Can you help me get more Google reviews?",
        a: "Yes — every setup includes a printable review QR code that takes customers straight to your review page, making it far easier to ask in person.",
      },
    ],
    relatedServices: ["seo", "whatsapp-business-setup", "web-design"],
    relatedBlogSlugs: [],
    whatsappText:
      "Hi Tishbite, I'm interested in Google Business Profile setup (from the Google Business Profile page)",
  },

  {
    slug: "whatsapp-business-setup",
    title: "WhatsApp Business Setup",
    shortSummary:
      "Catalogue, auto-replies and lead-tracking labels so WhatsApp becomes an actual sales desk.",
    metaTitle: "WhatsApp Business Setup for South African Businesses",
    metaDescription:
      "WhatsApp Business sales setup for South African businesses — catalogue, auto-replies, lead-tracking labels and a QR code. From R1,299.",
    h1: "WhatsApp Business Setup for South African Businesses",
    primaryKeyword: "WhatsApp Business setup for South African businesses",
    secondaryKeywords: [
      "WhatsApp Business catalogue setup",
      "WhatsApp sales setup South Africa",
      "WhatsApp lead tracking",
    ],
    intro:
      "Customers in South Africa already message businesses on WhatsApp before they call or email. The problem usually isn't visibility — it's that slow replies, invisible pricing and no way to track a conversation lose sales that were already halfway won. We turn WhatsApp into an actual sales desk.",
    problems: [
      {
        title: "Replies are too slow to close the sale",
        body: "A customer who messages and waits hours for a reply has usually already messaged someone else by the time you respond.",
      },
      {
        title: "Pricing and products aren't visible upfront",
        body: "Without a catalogue, every enquiry starts the same repetitive back-and-forth before a customer even knows what you charge.",
      },
      {
        title: "Leads get lost in an ordinary chat list",
        body: "Without labels or tracking, a hot lead from last week looks identical to an old conversation that went nowhere — so it's easy to lose track of who still needs a follow-up.",
      },
    ],
    included: [
      "A catalogue of up to 15 products or services, with pricing visible upfront",
      "Greeting and away messages set up so no enquiry goes unanswered",
      "Quick replies for your most common questions",
      "Lead-tracking labels, so you always know who still needs a follow-up",
      "A short link and QR code for easy sharing, plus 5 status templates",
    ],
    howWeWork:
      "Setup is fast — most of it happens in a single working session once we have your product list and pricing, following the same Discovery, Strategy, Development and Launch structure as every other service.",
    priceFrom: priceFromProduct("WhatsApp Business Sales Setup"),
    priceNote: null,
    relatedBundles: ["Get Found Starter", "Trade Pro Pack"],
    projectMatchers: [],
    faqs: [
      {
        q: "Customers already message me on WhatsApp — why do I need this?",
        a: "Because an unstructured chat loses sales through slow replies and invisible pricing. This setup turns the same app into a proper sales tool without changing how your customers already prefer to reach you.",
      },
      {
        q: "Do you set up a product catalogue?",
        a: "Yes — up to 15 products or services, with pricing, so customers can see what you offer and what it costs before they even message you.",
      },
      {
        q: "Does this work with the free WhatsApp Business app?",
        a: "Yes, this setup is built on the free WhatsApp Business app — no paid API or monthly software fee required.",
      },
      {
        q: "Can I track which leads I've followed up with?",
        a: "Yes — we set up lead-tracking labels so you can see at a glance which conversations are new, in progress, or closed.",
      },
      {
        q: "Can this be combined with a website or Google profile?",
        a: "Yes — it's one of the three pillars of our Get Found Starter and Trade Pro Pack bundles, specifically because website, Google profile and WhatsApp work best linked together.",
      },
    ],
    relatedServices: ["google-business-profile", "web-design", "digital-marketing"],
    relatedBlogSlugs: [],
    whatsappText: "Hi Tishbite, I'm interested in WhatsApp Business setup (from the WhatsApp Business page)",
  },

  {
    slug: "branding",
    title: "Brand Identity & Naming",
    shortSummary:
      "Name check, logo suite, colours, fonts and a 1-page brand guide — everything else is built on.",
    metaTitle: "Logo Design & Brand Identity in South Africa | Tishbite",
    metaDescription:
      "Logo design and brand identity for South African businesses — name check, logo suite, colours, fonts and a 1-page brand guide. From R4,500.",
    h1: "Logo Design & Brand Identity",
    primaryKeyword: "logo design and brand identity",
    secondaryKeywords: [
      "brand identity South Africa",
      "business naming check",
      "logo design for small business",
      "brand guide design",
    ],
    intro:
      "A business without a defined brand ends up looking different on every platform — one font on the website, another on social media, a logo that only works on a white background. That inconsistency makes it harder for customers to recognise and trust you. We build a complete identity around your name, once, properly.",
    problems: [
      {
        title: "Your logo doesn't work everywhere you need it to",
        body: "A logo designed for one background breaks the moment it's placed on a dark photo, a social media profile picture, or printed in black and white.",
      },
      {
        title: "Nothing is consistent across platforms",
        body: "Different colours, fonts and tone on your website, social media and print materials make a business look smaller and less trustworthy than it is.",
      },
      {
        title: "You're not sure the name is even free to use",
        body: "Launching under a name that's already registered or trademarked elsewhere can mean an expensive, late rebrand — a check at the start avoids it entirely.",
      },
    ],
    included: [
      "A name availability check, so you know the name is yours to use",
      "A logo suite: primary mark, icon/favicon version, and a reversed version for dark backgrounds",
      "A 3–5 colour palette and 2 fonts (heading and body)",
      "A short voice guide describing how your brand sounds in writing",
      "A 1-page brand guide tying it all together",
      "A social media kit: profile picture, cover image and 3 post templates",
    ],
    howWeWork:
      "Branding is typically the first step before a website build, following the same Discovery, Strategy, Development and Launch process — ready in 7–10 business days so everything built afterwards has a clear reference instead of being guessed from scratch.",
    priceFrom: priceFromProduct("Brand Identity & Naming"),
    priceNote:
      "Business cards, flyers and other print design are quoted separately once your brand identity is ready — see /contact for a specific quote.",
    relatedBundles: ["Business Launch Suite"],
    projectMatchers: [],
    faqs: [
      {
        q: "What's included in the brand identity package?",
        a: "A name availability check, a full logo suite (primary, icon and reversed versions), a 3–5 colour palette, 2 fonts, a short voice guide, a 1-page brand guide, and a social media kit — all for a single project fee from R4,500.",
      },
      {
        q: "How long does it take?",
        a: "7 to 10 business days from kickoff to final files, once we've agreed on direction.",
      },
      {
        q: "Do you also design business cards and flyers?",
        a: "Yes, but print design is quoted separately from the core brand identity package — get in touch once your brand is ready for a specific quote.",
      },
      {
        q: "Can you check if my business name is available to use?",
        a: "Yes, a name availability check is included as the first step, before any design work begins.",
      },
      {
        q: "Do I need branding before a website, or can they happen together?",
        a: "Either works — branding first gives the website a clear foundation to build on, but we can also develop both in parallel if you're on a tighter timeline.",
      },
    ],
    relatedServices: ["web-design", "digital-marketing"],
    relatedBlogSlugs: ["the-name-game"],
    whatsappText: "Hi Tishbite, I'm interested in brand identity and logo design (from the Branding page)",
  },

  {
    slug: "web-app-development",
    title: "Custom Web App Development",
    shortSummary:
      "Booking systems, client portals and CRM automation, built to fit your business, not the other way round.",
    metaTitle: "Custom Web App Development South Africa | Tishbite Digital",
    metaDescription:
      "Custom web application development for South African businesses — booking systems, client portals and CRM automation, built with Next.js. From R18,000.",
    h1: "Custom Web App Development",
    primaryKeyword: "custom web app development",
    secondaryKeywords: [
      "custom software development South Africa",
      "booking system development",
      "CRM automation South Africa",
      "SaaS development South Africa",
    ],
    intro:
      "Spreadsheets and manual paperwork slow a growing business down, and off-the-shelf tools rarely fit how you actually work. We design and build the system that fits your business instead — booking systems, client portals, quoting tools, and automation, built on modern, maintainable code you own.",
    problems: [
      {
        title: "Off-the-shelf software doesn't match your process",
        body: "Generic tools force you to adapt your business around their workflow instead of the other way round, and the gaps get patched with spreadsheets anyway.",
      },
      {
        title: "Manual admin eats hours every week",
        body: "Quoting, booking, and tracking jobs by hand doesn't scale — the more the business grows, the more time it costs.",
      },
      {
        title: "Nothing talks to anything else",
        body: "Disconnected spreadsheets, WhatsApp, and paper records mean information gets duplicated, missed, or lost between systems that were never designed to work together.",
      },
    ],
    included: [
      "Full-stack builds on modern frameworks — React, Next.js and Node.js",
      "Booking systems, client portals, quoting tools and admin dashboards",
      "Secure logins and database-backed features",
      "Payment, CRM and third-party API integrations",
      "An agreed, upfront target for hours of admin saved per week, so success is measurable",
    ],
    howWeWork:
      "Custom builds follow the same Discovery & Consultation and Strategy & Planning stages as everything else, but with more time spent mapping your actual process before any Design & Development begins — this is the stage where getting the scope right matters most.",
    priceFrom: priceFromProduct("Custom Web Application Development"),
    priceNote: null,
    relatedBundles: [],
    projectMatchers: [],
    faqs: [
      {
        q: "What kind of custom apps do you build?",
        a: "Booking systems, client portals, quoting tools, admin dashboards, and operational systems like our Tool Tracking App — anything that needs a database, logins, or a workflow a generic tool can't handle.",
      },
      {
        q: "What tech stack do you use?",
        a: "React, Next.js and Node.js on the front and back end, with a database behind secure logins — the same stack this site itself is built on.",
      },
      {
        q: "How is pricing determined for a custom build?",
        a: "Pricing starts from R18,000 and depends on scope — we map your process first, then quote against what's actually needed, not a generic package.",
      },
      {
        q: "Can you integrate payments or a CRM?",
        a: "Yes, payment gateways, CRM systems and other third-party APIs are a standard part of custom builds where they're needed.",
      },
      {
        q: "Do you maintain the app after launch?",
        a: "Yes — ongoing support terms are agreed per project, since a custom system's maintenance needs vary far more than a standard website's.",
      },
    ],
    relatedServices: ["web-design", "whatsapp-business-setup"],
    relatedBlogSlugs: [],
    whatsappText:
      "Hi Tishbite, I'm interested in custom web app development (from the Web App Development page)",
  },

  {
    slug: "digital-marketing",
    title: "Digital Marketing Services",
    shortSummary:
      "Google and Meta ads, social media and copywriting — aligned with the rest of your digital presence.",
    metaTitle: "Digital Marketing Services in South Africa | Tishbite Digital",
    metaDescription:
      "Digital marketing services for South African businesses — Google and Meta ads, social media management, email marketing and copywriting.",
    h1: "Digital Marketing Services",
    primaryKeyword: "digital marketing services",
    secondaryKeywords: [
      "Google Ads South Africa",
      "Meta ads management",
      "social media management South Africa",
      "email marketing South Africa",
    ],
    intro:
      "A website and a Google profile get you found — digital marketing is what turns that visibility into a steady run of leads instead of an occasional one. We run Google and Meta ads, manage social media, and write the content and copy behind both, aligned with the rest of your digital presence rather than bolted on separately.",
    problems: [
      {
        title: "Visibility exists, but growth has stalled",
        body: "A site and a profile that are set up correctly still need active promotion to keep bringing in new enquiries month after month.",
      },
      {
        title: "Ads and content aren't aligned",
        body: "Paid campaigns that point to a different message than your website or social media confuse buyers and waste ad spend.",
      },
      {
        title: "Nobody has time to post consistently",
        body: "Social media and email marketing only work with consistency — and that's usually the first thing to slip when you're busy running the actual business.",
      },
    ],
    included: [
      "Google and Meta ads management, aimed at qualified leads rather than vanity clicks",
      "Social media management, kept consistent with your brand voice and visuals",
      "Email marketing and newsletters to customers and leads you've already captured",
      "Content creation and website copywriting, written to convert rather than just fill a page",
    ],
    howWeWork:
      "Each of these is scoped individually once we understand your goals and current channels — following the same Discovery, Strategy, Development and Launch structure, with ongoing monthly management where the service calls for it.",
    priceFrom: null,
    priceNote:
      "These services are scoped individually rather than priced upfront — get in touch for a specific quote, or see the Growth Acceleration and Revenue Automation suites on /pricing for bundled options that already include ads and social growth.",
    relatedBundles: ["Growth Acceleration Suite", "Revenue Automation Suite", "Tishbite Enterprise Growth System"],
    projectMatchers: [],
    faqs: [
      {
        q: "Do you run Google and Meta ads?",
        a: "Yes, ad campaign setup and management are available as a standalone service, or as part of our Growth Acceleration and Revenue Automation bundles.",
      },
      {
        q: "Do you manage social media accounts?",
        a: "Yes — social media management keeps your profiles active and aligned with the rest of your brand, without it falling to the bottom of your own to-do list.",
      },
      {
        q: "Is digital marketing included in your website packages?",
        a: "No — website packages cover the site itself. Ongoing marketing (ads, social, email, content) is scoped and priced separately since the effort varies so much business to business.",
      },
      {
        q: "Why is this quoted individually instead of having a fixed price?",
        a: "Ad spend, posting frequency and content volume vary too much between businesses for one fixed price to be honest. We quote against your actual goals instead.",
      },
      {
        q: "Can digital marketing be combined with SEO?",
        a: "Yes — paid ads and SEO work well together, and several of our bundles (Growth Acceleration Suite, Digital Foundation Suite) combine the two directly.",
      },
    ],
    relatedServices: ["seo", "google-business-profile", "web-design"],
    relatedBlogSlugs: [],
    whatsappText: "Hi Tishbite, I'm interested in digital marketing services (from the Digital Marketing page)",
  },
];

export const getServiceBySlug = (slug) => SERVICES.find((s) => s.slug === slug) || null;

// Which service pages each bundle's real components map to, keyed by the
// bundle's lib/products.js slug — used on /pricing so a bundle card can
// link out to the service pages it's actually built from. Read directly
// off each bundle's own blueprint text, not guessed.
export const BUNDLE_SERVICE_LINKS = {
  "get-found-starter": ["web-design", "google-business-profile", "whatsapp-business-setup"],
  "trade-pro-pack": ["web-design", "google-business-profile", "whatsapp-business-setup"],
  "business-launch-suite": ["branding"],
  "local-growth-plan": ["google-business-profile", "seo"],
  "digital-foundation-suite": ["web-design", "google-business-profile", "digital-marketing"],
  "growth-acceleration-suite": ["digital-marketing", "seo"],
  "revenue-automation-suite": ["digital-marketing", "web-app-development"],
  "tishbite-enterprise-growth-system": ["branding", "web-design", "seo", "digital-marketing"],
};

const SITE_URL = "https://www.tishbitedigital.co.za";

// Service + FAQPage + BreadcrumbList in one @graph, mirroring the shape
// already used for blog posts (app/blog/[slug]/page.js) — Service.provider
// references the Organization node that already exists site-wide
// (app/page.js's homeStructuredData), rather than duplicating it.
export function buildServiceJsonLd(service) {
  const url = `${SITE_URL}/services/${service.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        description: service.metaDescription,
        url,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "South Africa" },
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          { "@type": "ListItem", position: 3, name: service.title, item: url },
        ],
      },
    ],
  };
}
