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
    metaTitle: "Website Design in South Africa",
    metaDescription:
      "Lead-generating website design for businesses in South Africa and worldwide — mobile-first, SEO-ready, up to 5 pages, with WhatsApp and call buttons built in. From R7,500.",
    h1: "Website Design in South Africa",
    primaryKeyword: "website design in South Africa",
    secondaryKeywords: [
      "lead-generating website design",
      "small business website South Africa",
      "landing page design for ads",
      "e-commerce website South Africa",
    ],
    intro:
      "A website that looks fine but doesn't bring in enquiries is just an expensive brochure. We design websites in South Africa that are built around one job: turning the people who find you online into leads you can follow up with — on a site you own outright, not one you rent month to month.\n\nThat matters more here than in a lot of markets. South African buyers are overwhelmingly mobile-first, data isn't always cheap, and a slow or confusing site gets abandoned fast. A website built for a Cape Town trades business or a first-time online store needs to load quickly on an average phone, make the offer obvious in the first few seconds, and give someone a way to reach you immediately — not after filling in a long form.",
    problems: [
      {
        title: "Visitors arrive, but nobody enquires",
        body: "A website with no clear offer, no trust-building content, and no obvious next step leaves visitors to leave the same way they arrived — without contacting you. Traffic without conversion is just a number that looks good in a report and does nothing for the business.",
      },
      {
        title: "It doesn't work properly on a phone",
        body: "Most South African visitors are on mobile. A site that's slow, hard to tap, or built desktop-first quietly loses a large share of its traffic before anyone reads a word — and that loss never shows up anywhere except a lower enquiry count nobody can quite explain.",
      },
      {
        title: "Google can't tell what the site is for",
        body: "Without a clear page structure and SEO-ready content, search engines struggle to understand what a business does and where it operates — so it doesn't show up for the searches that matter, no matter how good the business itself is.",
      },
    ],
    included: [
      "Up to 5 pages, designed mobile-first and built for speed — tested against real South African mobile network conditions, not just a fast office Wi-Fi connection",
      "Clear offer and trust-building content written to convert, not just describe — every page answers \"why should I contact this business\" before asking anyone to act",
      "WhatsApp and call buttons on every page, so a visitor can reach you in one tap instead of hunting for a contact page",
      "SEO-ready page structure so Google understands what you do and where, with headings, metadata and internal links set up correctly from launch",
      "Google Analytics tracking from day one, so you can see what's working and make decisions from real numbers instead of guesswork",
      "Landing pages for ad campaigns and e-commerce builds — quoted individually, built on the same conversion-first principles as the core site",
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
      {
        q: "Do I own the website once it's built?",
        a: "Yes — you own the site outright. There's no monthly rental fee to keep it online beyond ordinary hosting, unlike website-builder subscriptions that stop working the moment you cancel.",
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
    metaTitle: "SEO Services in South Africa",
    metaDescription:
      "On-page, technical and local SEO for businesses in South Africa and worldwide, plus AI-search-ready content. Start with our free Website & SEO Audit.",
    h1: "SEO Services in South Africa",
    primaryKeyword: "SEO services in South Africa",
    secondaryKeywords: [
      "local SEO South Africa",
      "technical SEO audit",
      "on-page SEO services",
      "AI search optimisation",
    ],
    intro:
      "Being online isn't the same as being found. SEO services in South Africa only matter if they change where you show up when someone searches for what you sell — in Google, and increasingly in AI search tools. We start every SEO engagement with a free audit, so you know exactly what's holding you back before you spend anything.\n\nMost small businesses in South Africa compete locally, not nationally — a plumber in Bellville isn't trying to outrank one in Durban. That changes the strategy: local relevance, genuine reviews and a correctly structured Google Business Profile usually move the needle faster than generic national keyword chasing ever will.",
    problems: [
      {
        title: "You're invisible for the searches that matter",
        body: "If your site isn't structured for the keywords real customers type, you're competing for attention you've already lost before the page even loads. Ranking for the wrong terms is barely better than ranking for none at all.",
      },
      {
        title: "Technical issues quietly cap your ranking",
        body: "Slow load times, poor mobile experience, and broken page structure hold a site back no matter how good the content is — and most owners never find out why, because nothing on the surface looks obviously wrong.",
      },
      {
        title: "Content isn't written for how people search now",
        body: "Search behaviour has shifted toward direct questions and AI-generated answers. Content that isn't structured to answer those questions clearly gets skipped by both Google and AI search tools, even when the underlying information is good.",
      },
    ],
    included: [
      "Free Website & SEO Audit — speed and mobile check, SEO and Google visibility review, social profiles audit, 15-minute strategy call, with no obligation to continue afterward",
      "On-page SEO: titles, meta descriptions, heading structure and internal linking, tuned to the specific terms your actual customers search",
      "Technical SEO: speed, mobile usability and crawlability fixes that remove the hidden ceiling on how well a page can ever rank",
      "Local SEO, tied directly to your Google Business Profile so the two reinforce each other instead of working in isolation",
      "AI-search-ready content structure, so answers are clear enough for AI assistants to cite, not just for Google to rank in a traditional results list",
    ],
    howWeWork:
      "SEO follows the same Discovery & Consultation, Strategy & Planning, Design & Development, Launch & Ongoing Support process as everything else we build — except here, \"ongoing\" is the point: SEO is a monthly discipline, not a once-off task.\n\nEach month you get a short, plain-English report on what changed, what we worked on, and what's next — not a wall of jargon-filled metrics nobody reads. If a month's work doesn't move a number that matters to your business, we say so and adjust the plan rather than carrying on regardless.",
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
      {
        q: "Will SEO work for a brand-new business with no reviews or history yet?",
        a: "Yes, though it takes a little longer than for an established business — we focus first on the technical and local foundations (site structure, Google Business Profile, early reviews) that newer sites need before competing on content alone.",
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
    metaTitle: "Google Business Profile Setup South Africa",
    metaDescription:
      "Google Business Profile setup and optimisation for businesses in South Africa and worldwide — categories, photos, posts, and a review QR code. From R1,499.",
    h1: "Google Business Profile Setup & Optimisation",
    primaryKeyword: "Google Business Profile setup and optimisation",
    secondaryKeywords: [
      "Google Business Profile South Africa",
      "Google My Business setup",
      "near me search optimisation",
      "Google reviews setup",
    ],
    intro:
      "When someone searches \"near me\" in South Africa, Google shows three businesses before anything else — the rest are a click away and mostly ignored. If you're not one of those three, you're invisible to buyers who are actively looking for you right now, phone in hand, ready to call or message. We set up and optimise Google Business Profiles so that doesn't happen.\n\nIt's often the single highest-impact, lowest-cost fix available to a small business — the listing itself is free, Google rewards completeness and activity more than ad spend, and most competitors never bother to finish setting theirs up properly.",
    problems: [
      {
        title: "Your profile is missing, incomplete, or wrong",
        body: "An unclaimed profile, outdated hours, or missing categories send both customers and Google the wrong signal about what your business actually does — and a customer who arrives to find you closed when the listing said open rarely gives a second chance.",
      },
      {
        title: "No photos, no posts, no proof",
        body: "A bare profile with a handful of photos looks less trustworthy than a competitor's — and Google's own ranking factors reward profiles that stay active, so a static, untouched listing quietly falls behind over time.",
      },
      {
        title: "No easy way to collect reviews",
        body: "Reviews are one of the strongest local ranking signals, but without a simple way to ask for them, most happy customers never leave one — not because they wouldn't, but because nobody made it easy in the moment. A handful of reviews from months ago also signals a business that's gone quiet, which buyers read as a warning sign even when the business itself is doing fine.",
      },
    ],
    included: [
      "Full profile setup or correction: categories, services, products and a keyword-rich description that matches how real customers actually search",
      "10+ quality photos uploaded and organised, covering your premises, team and work so the profile builds trust at a glance",
      "Hours, WhatsApp link and website link set up correctly so every path from the profile actually leads somewhere useful",
      "A printable review QR code, so asking for reviews takes seconds instead of a clumsy spoken-out link",
      "4 ready-made posts included to get the profile active from day one, instead of launching and going quiet",
    ],
    howWeWork:
      "Setup usually completes within days, not weeks — it follows the same Discovery, Strategy, Development and Launch process, just compressed, since there's no design or build phase involved.\n\nIt suits almost any business with a physical location or a defined service area — shops, clinics, trades that travel to a customer's site, restaurants, consultants who meet clients locally. If customers could plausibly search \"near me\" to find what you do, this is usually the fastest-paying setup available.",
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
        a: "Yes — correct categories, a complete profile and active reviews are exactly what Google weighs for local \"near me\" results, far more than most business owners realise when they're focused on the website instead.",
      },
      {
        q: "Do you keep posting to my profile every month?",
        a: "The one-off setup includes 4 starter posts. Ongoing monthly posts, photos and review replies are covered by our Local Growth Plan if you want the profile to stay active without doing it yourself.",
      },
      {
        q: "Can you help me get more Google reviews?",
        a: "Yes — every setup includes a printable review QR code that takes customers straight to your review page, making it far easier to ask in person, right when the experience is still fresh in their mind.",
      },
      {
        q: "Does this replace the need for a website?",
        a: "No — they work together. The profile gets you found in local search and Maps; the website is where someone goes to learn more and decide to contact you. Most businesses benefit from having both set up properly, which is why the Get Found Starter bundle on /pricing packages a profile setup with a one-page website rather than treating them as alternatives.",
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
      "WhatsApp Business sales setup for businesses in South Africa and worldwide — catalogue, auto-replies, lead-tracking labels and a QR code. From R1,299.",
    h1: "WhatsApp Business Setup for South African Businesses",
    primaryKeyword: "WhatsApp Business setup for South African businesses",
    secondaryKeywords: [
      "WhatsApp Business catalogue setup",
      "WhatsApp sales setup South Africa",
      "WhatsApp lead tracking",
    ],
    intro:
      "Customers in South Africa already message businesses on WhatsApp before they call or email — it's often the first and only contact method they'll try. The problem usually isn't visibility — it's that slow replies, invisible pricing and no way to track a conversation lose sales that were already halfway won. We turn WhatsApp into an actual sales desk.\n\nFor a lot of small businesses, WhatsApp isn't a nice-to-have add-on — it's already the primary channel customers use, whether or not the business has set it up properly. Getting the basics right costs very little and usually pays for itself with the first few recovered enquiries.\n\nThis suits spaza shops, salons, home bakers, tradespeople and anyone else selling directly to the public in a market where typing a WhatsApp message is easier for most customers than filling in a web form. If you're already getting enquiries this way but losing track of them, this is almost always the fastest-paying fix available to a small business.",
    problems: [
      {
        title: "Replies are too slow to close the sale",
        body: "A customer who messages and waits hours for a reply has usually already messaged someone else by the time you respond — WhatsApp enquiries move fast, and slow replies read as disinterest even when that's not the intention.",
      },
      {
        title: "Pricing and products aren't visible upfront",
        body: "Without a catalogue, every enquiry starts the same repetitive back-and-forth before a customer even knows what you charge, which costs time on both sides and loses the more impatient buyers entirely.",
      },
      {
        title: "Leads get lost in an ordinary chat list",
        body: "Without labels or tracking, a hot lead from last week looks identical to an old conversation that went nowhere — so it's easy to lose track of who still needs a follow-up, and easy to let a warm sale go cold by accident.",
      },
    ],
    included: [
      "A catalogue of up to 15 products or services, with pricing visible upfront so customers can self-serve the basic questions",
      "Greeting and away messages set up so no enquiry goes unanswered, even outside business hours",
      "Quick replies for your most common questions, so repetitive answers take one tap instead of retyping",
      "Lead-tracking labels, so you always know who still needs a follow-up and who's already been handled",
      "A short link and QR code for easy sharing, plus 5 status templates to keep your profile looking active",
    ],
    howWeWork:
      "Setup is fast — most of it happens in a single working session once we have your product list and pricing, following the same Discovery, Strategy, Development and Launch structure as every other service.\n\nThere's no new phone number or app to learn — this is built on the number and the free WhatsApp Business app you may already be using, just configured properly. Most businesses are fully set up and using it within a few days of sending through their product list.",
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
        a: "Yes — it's one of the three pillars of our Get Found Starter and Trade Pro Pack bundles, specifically because website, Google profile and WhatsApp work best linked together rather than set up in isolation.",
      },
      {
        q: "How many products or services can go in the catalogue?",
        a: "Up to 15 as standard. If your range is bigger than that, we can prioritise the highest-enquiry items first and expand later — a catalogue that's too long to browse works against you just as much as having none at all, so the goal is clarity rather than completeness.",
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
    metaTitle: "Logo Design & Brand Identity in South Africa",
    metaDescription:
      "Logo design and brand identity for businesses in South Africa and worldwide — name check, logo suite, colours, fonts and a 1-page brand guide. From R4,500.",
    h1: "Logo Design & Brand Identity",
    primaryKeyword: "logo design and brand identity",
    secondaryKeywords: [
      "brand identity South Africa",
      "business naming check",
      "logo design for small business",
      "brand guide design",
    ],
    intro:
      "A business without a defined brand ends up looking different on every platform — one font on the website, another on social media, a logo that only works on a white background. That inconsistency makes it harder for customers to recognise and trust you. We build a complete identity around your name, once, properly.\n\nThis is also the stage most businesses are tempted to skip or rush, because it doesn't feel as urgent as getting a website live. In practice it's the opposite: every later decision — the website's colours, the social media templates, even how a printed flyer looks — is easier and cheaper to make once there's a clear brand reference to build from.",
    problems: [
      {
        title: "Your logo doesn't work everywhere you need it to",
        body: "A logo designed for one background breaks the moment it's placed on a dark photo, a social media profile picture, or printed in black and white — and most businesses only discover this the first time it actually happens, in public.",
      },
      {
        title: "Nothing is consistent across platforms",
        body: "Different colours, fonts and tone on your website, social media and print materials make a business look smaller and less trustworthy than it is, even when the underlying product or service is genuinely good.",
      },
      {
        title: "You're not sure the name is even free to use",
        body: "Launching under a name that's already registered or trademarked elsewhere can mean an expensive, late rebrand — new signage, new packaging, a confused customer base — a simple check at the start avoids all of that entirely, and it's a step most first-time business owners don't realise they need until it's already too late.",
      },
    ],
    included: [
      "A name availability check, so you know the name is yours to use before anything else is designed around it",
      "A logo suite: primary mark, icon/favicon version, and a reversed version for dark backgrounds, so it works wherever it's placed",
      "A 3–5 colour palette and 2 fonts (heading and body), chosen to work together rather than picked one at a time",
      "A short voice guide describing how your brand sounds in writing, so copy stays consistent even when someone else writes it later",
      "A 1-page brand guide tying it all together — a single reference document instead of scattered decisions in someone's head",
      "A social media kit: profile picture, cover image and 3 post templates sized correctly for Instagram and Facebook",
    ],
    howWeWork:
      "Branding is typically the first step before a website build, following the same Discovery, Strategy, Development and Launch process — ready in 7–10 business days so everything built afterwards has a clear reference instead of being guessed from scratch.\n\nThis matters most if you're starting from nothing, rebranding after outgrowing a DIY logo, or simply tired of re-explaining your colours and fonts every time you need something new designed. Once the 1-page brand guide exists, any designer, printer or web developer you work with afterward can follow it without needing you in the room.",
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
        a: "7 to 10 business days from kickoff to final files, once we've agreed on direction — a bit longer if the name availability check turns up a conflict and we need to revisit naming first.",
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
      {
        q: "What if I already have a logo I like but nothing else?",
        a: "That's fine — we can build the rest of the identity (colours, fonts, voice guide, brand guide, social kit) around an existing logo, or refine it alongside the new system if it needs small adjustments to work consistently.",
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
    metaTitle: "Custom Web App Development South Africa",
    metaDescription:
      "Custom web application development for businesses in South Africa and worldwide — booking systems, client portals and CRM automation, built with Next.js. From R18,000.",
    h1: "Custom Web App Development",
    primaryKeyword: "custom web app development",
    secondaryKeywords: [
      "custom software development South Africa",
      "booking system development",
      "CRM automation South Africa",
      "SaaS development South Africa",
    ],
    intro:
      "Spreadsheets and manual paperwork slow a growing business down, and off-the-shelf tools rarely fit how you actually work. We design and build the system that fits your business instead — booking systems, client portals, quoting tools, and automation, built on modern, maintainable code you own.\n\nThis is usually the right move once a business has outgrown what a generic subscription tool can do, but isn't yet big enough to justify hiring an in-house development team. A well-scoped custom build can end up cheaper over a few years than stacking several monthly software subscriptions that each solve only part of the problem.\n\nTypical candidates include a trades or logistics business tracking jobs and equipment across several sites, a service business taking bookings that currently happen over WhatsApp and a paper diary, or a growing team that's outgrown a free CRM's limits. If the honest answer to \"how do we track that\" is a spreadsheet someone has to remember to update, that's usually the sign a custom system would pay for itself.",
    problems: [
      {
        title: "Off-the-shelf software doesn't match your process",
        body: "Generic tools force you to adapt your business around their workflow instead of the other way round, and the gaps get patched with spreadsheets anyway — so you end up paying for software and still doing the work manually.",
      },
      {
        title: "Manual admin eats hours every week",
        body: "Quoting, booking, and tracking jobs by hand doesn't scale — the more the business grows, the more time it costs, until admin starts competing directly with the work that actually earns revenue.",
      },
      {
        title: "Nothing talks to anything else",
        body: "Disconnected spreadsheets, WhatsApp, and paper records mean information gets duplicated, missed, or lost between systems that were never designed to work together, and nobody notices until something important falls through the cracks.",
      },
    ],
    included: [
      "Full-stack builds on modern frameworks — React, Next.js and Node.js — chosen for long-term maintainability, not just speed to launch",
      "Booking systems, client portals, quoting tools and admin dashboards built around how your business actually operates",
      "Secure logins and database-backed features, so different users only see what they should",
      "Payment, CRM and third-party API integrations, so the new system connects to the tools you already rely on",
      "An agreed, upfront target for hours of admin saved per week, so success is measurable rather than a vague promise",
    ],
    howWeWork:
      "Custom builds follow the same Discovery & Consultation and Strategy & Planning stages as everything else, but with more time spent mapping your actual process before any Design & Development begins — this is the stage where getting the scope right matters most. We'd rather spend an extra few days understanding exactly how your business operates than build the wrong thing quickly.\n\nA typical first build is deliberately scoped narrow: one core workflow — bookings, quoting, or job tracking, for example — built properly and shipped, rather than an ambitious all-in-one system that takes months to see any value from. Our own Tool Tracking App started the same way, solving one specific operational problem before anything else was added.\n\nOnce that first piece is live and actually being used, we add the next workflow based on what the business needs most at that point, rather than guessing everything up front. This keeps each stage affordable and lets you judge the value of the system before committing budget to the next feature.",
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
      {
        q: "How long does a custom build take?",
        a: "It depends entirely on scope — a focused single-purpose tool can take a few weeks, while a multi-feature client portal or booking system can take two to three months. We give a realistic timeline once the process-mapping stage is done, not before, and would rather under-promise on a date than rush a system that handles your bookings or billing.",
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
    metaTitle: "Digital Marketing Services in South Africa",
    metaDescription:
      "Digital marketing services for businesses in South Africa and worldwide — Google and Meta ads, social media management, email marketing and copywriting.",
    h1: "Digital Marketing Services",
    primaryKeyword: "digital marketing services",
    secondaryKeywords: [
      "Google Ads South Africa",
      "Meta ads management",
      "social media management South Africa",
      "email marketing South Africa",
    ],
    intro:
      "A website and a Google profile get you found — digital marketing is what turns that visibility into a steady run of leads instead of an occasional one. We run Google and Meta ads, manage social media, and write the content and copy behind both, aligned with the rest of your digital presence rather than bolted on separately.\n\nThe businesses that get the most from digital marketing are usually the ones that already have the foundations right — a working website, a complete Google Business Profile, a responsive WhatsApp. Ad spend on top of a weak foundation mostly pays to find out the foundation is weak; fixed first, the same spend converts far better.",
    problems: [
      {
        title: "Visibility exists, but growth has stalled",
        body: "A site and a profile that are set up correctly still need active promotion to keep bringing in new enquiries month after month — visibility earned once doesn't stay fresh on its own.",
      },
      {
        title: "Ads and content aren't aligned",
        body: "Paid campaigns that point to a different message than your website or social media confuse buyers and waste ad spend, since every mismatch is another reason to click away instead of enquiring.",
      },
      {
        title: "Nobody has time to post consistently",
        body: "Social media and email marketing only work with consistency — and that's usually the first thing to slip when you're busy running the actual business, leaving channels that look abandoned rather than active. An inconsistent page often does more harm than no page at all, since a visitor who finds your last post was months ago assumes the business has slowed down or closed.",
      },
    ],
    included: [
      "Google and Meta ads management, aimed at qualified leads rather than vanity clicks or raw impressions",
      "Social media management, kept consistent with your brand voice and visuals rather than generic stock content",
      "Email marketing and newsletters to customers and leads you've already captured, so past contacts aren't left to go cold",
      "Content creation and website copywriting, written to convert rather than just fill a page with words",
      "Monthly reporting on what each channel actually delivered, in plain language, so spend can be adjusted based on results instead of guesswork",
    ],
    howWeWork:
      "Each of these is scoped individually once we understand your goals and current channels — following the same Discovery, Strategy, Development and Launch structure, with ongoing monthly management where the service calls for it.\n\nWe'd rather run one channel properly than spread a small budget thinly across five. In the first conversation we look at where your customers actually are — search, social, email, or a mix — and build the plan around that, not around selling you every service on this page.",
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
      {
        q: "What's a realistic ad budget to start with?",
        a: "It depends on your industry and goals, but we'd rather start smaller with a tightly targeted campaign and prove it works than spread a large budget too thin across the wrong audience from day one — you can always scale up once a campaign is proven.",
      },
    ],
    relatedServices: ["seo", "google-business-profile", "web-design"],
    relatedBlogSlugs: [],
    whatsappText: "Hi Tishbite, I'm interested in digital marketing services (from the Digital Marketing page)",
  },
];

export const getServiceBySlug = (slug) => SERVICES.find((s) => s.slug === slug) || null;

// Product pages (/services/<product slug>) that sell the same thing as one
// of the service pages above. The service page is the one we want ranking,
// so these product pages set it as their canonical URL and stay out of the
// sitemap. Products not listed here (bundles, care plan) are unique and
// keep their own canonical.
const PRODUCT_PRIMARY_SERVICE = {
  "lead-generating-business-website": "web-design",
  "google-business-profile-setup": "google-business-profile",
  "whatsapp-business-sales-setup": "whatsapp-business-setup",
  "brand-identity-naming": "branding",
  "custom-web-app-automation": "web-app-development",
};

export const getPrimaryServiceForProduct = (productSlug) =>
  getServiceBySlug(PRODUCT_PRIMARY_SERVICE[productSlug]);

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
        areaServed: [
          { "@type": "Country", name: "South Africa" },
          { "@type": "Place", name: "Worldwide" },
        ],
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
