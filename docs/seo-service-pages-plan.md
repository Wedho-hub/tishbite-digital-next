# SEO Service Pages — Implementation Plan

Branch: `feat/seo-service-pages` (created, not pushed).

## 0. What's already here (inspection findings)

- **Framework:** Next.js 16.2.7, App Router, plain JavaScript (no TypeScript —
  none used anywhere in the repo, so I'm not introducing it here either).
- **Styling:** Tailwind v4, CSS-first `@theme` tokens in `app/globals.css`
  (`--color-primary`, `--color-accent`, `--color-surface-{dark,light,tint,break}`,
  etc). No UI library beyond `react-icons` (Fa*), `framer-motion`, and GSAP
  via the shared `Reveal` component.
- **Page composition system already exists and is the right thing to build
  on:** `components/Section.jsx` (`Section` + `SectionHeading`, surface-aware:
  dark/light/tint/break, handles dividers/texture) and `components/Card.jsx`
  (`Card` + `CardMuted`, accent-rotates, wraps `Reveal` itself). This is the
  newer system used by `HomePageContent.jsx`; `ServicesPageContent.jsx`
  predates it and hand-rolls its own motion variants. New pages will use
  Section/Card, not copy ServicesPageContent's pattern.
- **Product catalog:** `lib/products.js` — single source of truth for name/
  price/description, already has `installmentTotal()` and `formatZAR()`
  helpers. Reused as-is for pricing data; not duplicating prices into the
  new service-page data file.
- **Current `/services`:** `app/services/page.js` (metadata + `ItemList`
  JSON-LD) renders `components/ServicesPageContent.jsx` — a client component
  that fetches `/api/services`, falls back to `lib/products.js`, and renders
  *both* general services and bundles as full cards, plus a pricing table,
  on one page. "Get Started" already routes to `/checkout` via `router.push`
  and "Enquire" already links to `/contact` — those aren't broken today, but
  neither renders as a real `<a>`/`<Link>` to a *service page*, which is what
  matters once individual service pages exist. Turning this page into a thin
  hub and moving the full catalog view to `/pricing` is what the brief asks
  for, so I'm not trying to preserve the current page as-is.
- **No `/pricing` route exists yet** (`app/pricing-guide` is unrelated — a
  lead-magnet landing page for `LEAD_OFFERS["pricing-guide"]`, leave it alone).
- **Sitemap/robots:** `app/sitemap.js` (dynamic, DB-backed for blog, static
  list for everything else) and `app/robots.js` (allow `/`, disallow admin/
  api/checkout/payment). New URLs just need adding to the static list; robots
  already allows them.
- **Site-wide JSON-LD already exists** on the homepage (`app/page.js`):
  `WebSite` (`#website`), `Organization` (`#organization`, used elsewhere via
  `@id` reference — `app/services/page.js` already does this), and a
  combined `LocalBusiness`/`ProfessionalService` node (`#localbusiness`) with
  `areaServed` (South Africa + Western Cape + 6 cities), `address`
  (locality/region/country — **no `streetAddress` field**, so that's a
  pre-existing gap, not one I'm introducing — flagged as TODO below),
  `geo`, hours, `sameAs`. **I will not recreate this** — service pages will
  reference the existing `#organization` node by `@id`, same as the current
  services page already does.
- **Breadcrumb JSON-LD precedent:** `app/blog/[slug]/page.js` already emits
  a `BreadcrumbList` inside an `@graph`. I'll follow the same shape for
  service pages. There is **no visible breadcrumb UI component** anywhere
  yet — I'll add one small shared component for this (not a one-off per page).
- **WhatsApp link convention:** `https://wa.me/27640584229?text=<url-encoded>`,
  used consistently in `Hero.jsx`, `ContactPageContent.jsx`, `WhatsAppFloat.jsx`,
  etc. Reusing exactly this pattern, no new tracking params invented.
- **Blog data:** only 2 posts exist in the DB right now — "What is this altar
  for?" (`Faith & Tech`) and "The name game" (`branding`, slug
  `the-name-game`). Only "The name game" is genuinely relevant to a service
  page (`/services/branding`) — I'm not forcing a link from the other post
  just to hit a quota.
- **Projects data:** `components/ProjectsPageContent.jsx`, DB-backed with 5
  static fallbacks (Maffy Online, FOG Educare, Tool Tracking App, Church
  Website, Kupuma). No per-project "service category" tagging exists in the
  schema, so "relevant projects per service page" will be a manual, honest
  mapping I write by reading each project's real description (e.g. Kupuma →
  web-design; Tool Tracking App → web-app-development), not automated and
  not fabricated.
- **Nav/Footer:** `Navbar.jsx` has a flat link list, no dropdown mechanism
  exists yet. `Footer.jsx` has one "Quick Links" column, no "Services" column.
  Both need small additions, not a new nav system.

## 1. Branch & working method

Already on `feat/seo-service-pages`. I'll commit in logical steps roughly
matching the sections below (data file → template → 7 pages → hub + pricing
→ nav/footer/sitemap → JSON-LD/breadcrumbs → blog cross-links → verification).
No push, no deploy, per the brief.

## 2. Data file

New `lib/services.js` (JS, not TS — matches the rest of the repo) exporting
`SERVICES`, an array of 7 objects shaped as described in the brief (slug,
title, metaTitle, metaDescription, h1, primaryKeyword, secondaryKeywords,
intro, problems, included, process, priceFrom, relatedBundles, projects,
faqs, relatedServices, relatedBlogSlugs, whatsappText), plus
`getServiceBySlug(slug)`. Prices pulled from `lib/products.js` via
`getProductByTitle`/`numericPrice`, not re-typed as literals, so a future
price change in one place still can't drift.

Planned mapping (keyword → page) and pricing, each checked against what's
real on the site today:

| Slug | priceFrom source | Notes |
|---|---|---|
| `web-design` | Lead-Generating Business Website — R7,500 | |
| `seo` | No standalone priced SEO product exists | `priceFrom: null` → page shows "Quote on request" + leads with the Free Audit CTA (already the established pattern on `/services` and the homepage FAQ) |
| `google-business-profile` | Google Business Profile Setup & Optimisation — R1,499 | |
| `whatsapp-business-setup` | WhatsApp Business Sales Setup — R1,299 | |
| `branding` | Brand Identity & Naming — From R4,500 | |
| `web-app-development` | Custom Web Application Development — From R18,000 | |
| `digital-marketing` | No standalone priced product (ads/social are "quote on request" pills today) | `priceFrom: null` → "Quote on request", links to bundles that include ads (Growth Acceleration Suite, Revenue Automation Suite) |

`relatedBundles` will point to real bundle titles from `lib/products.js`
(e.g. branding → Business Launch Suite; web-design → Get Found Starter,
Trade Pro Pack; google-business-profile → Get Found Starter, Local Growth
Plan; whatsapp-business-setup → Get Found Starter, Trade Pro Pack).

## 3. Reusable template

`components/ServicePageTemplate.jsx` — one client component taking a
`service` object (from `lib/services.js`), rendering, in order:

1. **Hero** — dark `Section` (same gradient family as `PageHeader`'s dark
   mode), H1 = `service.h1`, one-line value statement = `service.intro`'s
   first sentence, a WhatsApp CTA (`wa.me` link using `service.whatsappText`)
   and a secondary "Free Website & SEO Audit" CTA → `/contact`. Not reusing
   `Hero.jsx` verbatim — that component is homepage-specific (its own font,
   background image, "largest building block on the site" role) and forcing
   it onto 7 secondary pages would be the look-alike problem the brief warns
   against; instead this hero is built from the same Section/typography
   primitives already shared everywhere else (PageHeader's heading classes).
2. **The problem** (`service.problems`) — `tint` Section, short Card per
   point.
3. **What's included** (`service.included`) — `light` Section, checklist
   Cards (reusing the `FaCheckCircle` list pattern already used throughout
   `ServicesPageContent`/`HomePageContent`).
4. **How we work** — `break` Section, short teaser + link to `/how-we-work`
   (not duplicating that page's content).
5. **Pricing** — `dark` Section: "From R…" via `formatZAR` or "Quote on
   request", link to `/pricing`.
6. **Relevant projects** (`service.projects`, resolved against real
   `ProjectsPageContent` data/fallbacks only) — `light` Section, reusing the
   same card visual language (not the modal — a simpler link-out card).
7. **FAQs** (`service.faqs`, 4–6 per page) — `tint` Section, accordion (new
   small presentational piece, following the existing `FAQ_ITEMS` card style
   in `HomePageContent.jsx` but collapsible since there are more items here).
8. **Related services + related blog posts** — `light` Section, internal
   links only to slugs that exist.
9. **Final CTA** — `break` Section, same visual family as
   `ServicesPageContent`'s existing closing CTA.

Visible breadcrumbs: new small `components/Breadcrumbs.jsx` (`Home › Services
› {Service}`), used here and on `/services` and `/pricing`.

## 4. The 7 pages

`app/services/web-design/page.js`, `.../seo/page.js`,
`.../google-business-profile/page.js`, `.../whatsapp-business-setup/page.js`,
`.../branding/page.js`, `.../web-app-development/page.js`,
`.../digital-marketing/page.js`.

Each is a thin server component: builds `metadata` from the matching
`lib/services.js` entry (title/description/canonical/OG/Twitter, via the
metadata API — same shape as every other page in `app/`), emits one
`@graph` JSON-LD script with `Service` (provider = `#organization` by
`@id`, `areaServed` = South Africa) + `FAQPage` + `BreadcrumbList`, then
renders `<ServicePageTemplate service={...} />`.

Copy: 700–1,200 words, South African English, Wedho's established voice
(direct/plain-spoken, the "Problem → Solution → Result Focus" structure
already used throughout `lib/products.js` blueprints and
`ProjectsPageContent`'s optimised descriptions — I'll keep using that same
structure here rather than inventing a new copy pattern). Primary keyword in
H1/title/first paragraph/one H2. "Cape Town" worked in naturally. No
cross-page keyword cannibalisation (each page's H2s stay scoped to its own
sections — "The problem", "What's included", etc. — not the keyword itself).

## 5. `/services` becomes a hub

`components/ServicesPageContent.jsx` is replaced with a much shorter hub:
intro blurb, a `Card` grid of exactly 7 entries (one per `lib/services.js`
page: title, 1–2 sentence summary, price-from, "Read More" → the service
page), then a CTA link to `/pricing`. The DB-backed `/api/services` fetch
and the general/bundle card rendering, pricing table, and "Also Available"
pill list move to the new `/pricing` page (see below) — not deleted, moved,
so no existing content/data wiring is lost. The "Company Registration &
Compliance Setup" pill is dropped entirely per the brief (it only exists in
that one pill list; nothing else references it as a standalone service —
bundle *copy* mentioning "registration and compliance setup" as part of
Business Launch Suite stays, since that's describing the bundle, not listing
it as its own service).

## 6. `/pricing`

New `app/pricing/page.js` + `components/PricingPageContent.jsx`, carrying
over — unchanged — the bundle/general-service cards, the pricing table, and
the "Also Available" pills (minus Company Registration) currently in
`ServicesPageContent.jsx`. Each bundle card gets a new line listing which
service pages it includes, linking to them (e.g. Get Found Starter → links
to `/services/web-design`, `/services/google-business-profile`,
`/services/whatsapp-business-setup`). No prices change. No per-bundle URLs
created (bundles aren't SEO targets, per the brief).

## 7. Navigation, footer, sitemap, redirects

- **Navbar:** add a "Services" dropdown (new small piece of state in the
  existing nav, not a new nav component) listing the 7 service pages +
  "All Services" (→ `/services`); desktop and mobile menu both updated.
  `/pricing` added as its own top-level link (replacing nothing — it's new).
- **Footer:** new "Services" column (4th grid column) listing all 7 pages;
  existing "Quick Links" column gets `/pricing` added.
- **Sitemap:** 7 new entries + `/pricing` added to `STATIC_ENTRIES` in
  `app/sitemap.js`.
- **Robots:** already allows these paths — no change needed.
- **Redirects:** no old `/services#seo`-style anchors exist anywhere in the
  codebase (checked) — nothing to redirect.

## 8. Site-wide/organization JSON-LD

No new site-wide schema needed — it already exists on the homepage and is
already referenced by `@id` elsewhere. `streetAddress` is missing from the
existing `PostalAddress` node; left as `TODO(Wedho)` since it predates this
task and isn't something I can invent.

## 9. Blog cross-links

Add one internal link from "The name game" (`the-name-game`, category
`branding`) to `/services/branding` where it fits the existing content —
exact insertion point chosen when I read the post body. "What is this altar
for?" isn't topically related to any of the 7 services, so it's left alone
rather than forcing an irrelevant link.

## 10. Images

All new images (if any are added — likely none, these are copy-led pages
reusing existing icons) via `next/image`, descriptive `alt`, lazy below the
fold — matching the standard already verified clean across the rest of the
codebase.

## 11. `TODO(Wedho)` items I expect to flag

- Real street address for the `PostalAddress` JSON-LD (pre-existing gap).
- Whether any of the 7 new pages should eventually get real client case
  studies once that data exists (currently only 5 generic projects, none
  tagged by service).
- Phase 2 (`/web-design-cape-town`, `/websites-for-tradesmen`) — explicitly
  out of scope until phases 1–4 pass checks, per the brief.

## 12. Verification before reporting

`npx eslint`, `npm run build`, a local link crawl of every new/changed page
(no `href="#"`, no empty hrefs), JSON-LD validated as parseable JSON and
checked against the schema.org types used, confirmed exactly one `<h1>` per
page with a unique title/description, Lighthouse on `/services/web-design`
and `/services/seo` (mobile), and a 375px layout check. Scores and the full
file/URL/word-count table go in the final report, per the brief.

---

**Not doing without sign-off:** inventing stats, testimonials, case studies,
reviews, guarantees, or a street address. Any of those that would make a
page noticeably stronger are called out as `TODO(Wedho)` in the final report
instead.
