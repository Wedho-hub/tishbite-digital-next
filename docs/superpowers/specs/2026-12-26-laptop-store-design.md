# Laptop store — design

## Intent and why

Wellington wants to start selling laptops alongside Tishbite Digital's
existing web design/SEO/marketing services. He wants to list laptops for
sale on the site; a buyer closes the sale by messaging him on WhatsApp,
not by paying online. He explicitly asked to keep this simple.

## Goals

- A public `/store` page listing laptops for sale: photo, condition,
  specs, price, and a "WhatsApp Me" button that opens WhatsApp with a
  pre-filled message naming the laptop and price.
- An admin page (`/admin/laptops`) to add, edit, and delete listings —
  same shape as the existing Projects/Services/Testimonials admin pages,
  so there's nothing new to learn.
- Marking a laptop "Sold" keeps it visible on the store page, shown
  crossed-out, instead of deleting it.
- A new "Store" link in the main site nav.

## Non-goals (deliberately out of scope for this round)

- No online payment. No PayFast integration, no checkout flow, no stock
  race conditions to guard against — the sale closes over WhatsApp.
- No shipping/delivery address capture anywhere on the site.
- No multi-item cart. Each laptop is its own card with its own WhatsApp
  button; there's nothing to "add to cart."
- No dedicated per-laptop detail page/URL (no `/store/[slug]`) and no
  sitemap entries per listing. Everything lives on the one `/store`
  grid, with a click-to-expand modal for full specs — same pattern as
  `/projects`.
- No schema.org `Product` structured data for listings in this round.
- No homepage teaser/section promoting the store. It gets a nav link and
  its own page; nothing on Home changes.

## Anti-goals (would make this a failure even if it technically works)

- Building a general-purpose e-commerce system (variants, cart, multiple
  payment methods) when only a WhatsApp-close flow was asked for.
- A new admin UI pattern that doesn't match the existing
  Projects/Services CRUD pages, forcing Wellington to learn a different
  workflow for this one content type.

## Constraints

- Must reuse the existing admin auth (`requireAdmin`), image upload
  (`resolveUploadedImageData` / `deleteStoredImage`, Cloudinary-backed),
  and IndexNow ping (`pingIndexNow`) helpers — same as every other
  admin-managed content type.
- `robots.txt` already disallows `/admin/` and allows everything else by
  default, so `/admin/laptops` is automatically excluded and `/store` is
  automatically crawlable — no robots change needed.
- Must not touch the services/checkout code path at all (laptops and
  services are unrelated catalogs with different models).

## Approach

Only one approach was seriously on the table: a DB-backed model with a
dedicated admin CRUD page, following the exact pattern already used for
Projects, Services, and Testimonials (Mongoose model → paginated
GET/POST API route + GET/PUT/DELETE `[id]` route, guarded by
`requireAdmin` → admin form page → public page fed by a server
component).

The alternative — a hardcoded list in a data file, like
`lib/products.js` — was ruled out in the earlier conversation: laptops
are one-off used stock that changes far more often than the agency's 14
fixed service packages, and hand-editing code for every sale isn't
"simple" in practice.

## Decisions made in conversation

- **Sale closes over WhatsApp**, not online payment (resolves the
  biggest fork — no stock-at-checkout, no shipping capture needed).
- **Sold laptops show crossed-out** on the store page rather than being
  hidden, for social proof ("this stuff moves").

## Decisions made as my own call (confirmed after builder-check review)

- **Data model fields**: `title` (e.g. "Dell Latitude 5420"), `condition`
  (free-text String, not a strict enum — admin UI suggests New / Used /
  Refurbished via a datalist, but any value can be typed so a future
  condition like "Open Box" or "For Parts" never needs a code change),
  `specs` (free-text — CPU/RAM/storage/screen, same style as the
  plain-text `description` field services already use), `price` (Number,
  ZAR), `images` + `imagePublicIds` (**arrays**, up to 4 photos per
  listing, Cloudinary-backed same as Projects) — chosen over a single
  image because a buyer evaluating used hardware wants to see it from a
  few angles, and starting with an array costs nothing (just upload one
  photo if that's all there is) while retrofitting a single-image field
  into a gallery later would touch the model, admin form, and store page
  all at once. `status` (enum: available / sold, default available).
- **No seeded placeholder listings.** Tishbite has no real laptop
  inventory yet, so the store launches empty — `/store` shows a plain
  "No laptops listed yet" empty state (same pattern as the admin's own
  "No projects found") until real listings are added via
  `/admin/laptops`. No fabricated sample laptops with invented specs or
  prices, consistent with the standing rule of never inventing content.
- **Specs field is plain text**, not Markdown — no `react-markdown`
  pulled in for this, since specs are normally just a short flat list,
  not rich content. `whitespace-pre-line` renders line breaks as typed.
- **Sort order on `/store`**: available listings first, sold listings
  last (so the freshest stock is what a visitor sees first; sold items
  are still visible further down as proof of past sales).
- **Nav placement**: "Store" added to the main nav after "Projects" and
  before "About".
- **WhatsApp message format**: matches the existing site convention —
  `https://wa.me/27640584229?text=Hi%20Tishbite%2C%20I%27m%20interested%20in%20the%20{title}%20(R{price}).%20Is%20it%20still%20available%3F`
  A sold listing shows "Sold" in place of the WhatsApp button instead of
  a dead/misleading CTA.
- **Sitemap**: `/store` added to `STATIC_ENTRIES` in `app/sitemap.js`
  (weekly change frequency, since stock turns over).

## What's being built (file-level)

- `models/Laptop.js` — new Mongoose model, fields as above.
- `app/api/laptops/route.js` — GET (paginated list, public) + POST
  (admin-only, multipart image upload).
- `app/api/laptops/[id]/route.js` — GET one, PUT, DELETE (admin-only),
  mirroring `app/api/projects/[id]/route.js` exactly, including the
  IndexNow ping on write.
- `app/admin/laptops/page.js` — admin CRUD UI, same shape as
  `app/admin/projects/page.js` (form + list + edit/delete), with added
  condition (text input + datalist suggestions)/price/status fields,
  and a multi-file image input (up to 4) instead of Projects' single
  file input.
- `components/admin/AdminShell.jsx` — add a "Laptops" link to
  `NAV_LINKS` (new icon: `FaLaptop`).
- `app/store/page.js` — server component, DB fetch with the same
  try/catch-to-empty-array fallback pattern as `app/projects/page.js`,
  `revalidate = 300`.
- `components/StorePageContent.jsx` — new client component: card grid +
  click-to-expand modal, modeled on `components/ProjectsPageContent.jsx`
  (including the same `useState`/`useEffect` modal-lock pattern — the
  import bug just fixed in that file is a cautionary example to get
  right here from the start). Card shows the first image only; the
  modal shows all images as a simple horizontal thumbnail strip (no
  carousel library) with the clicked/first one shown large.
- `components/Navbar.jsx` — add the "Store" link to `NAV_LINKS`.
- `app/sitemap.js` — add the `/store` static entry.

## What's left to the builder

- Exact Tailwind class choices for the "Sold" crossed-out treatment
  (e.g. `opacity-60` + `line-through` on the price, a diagonal "SOLD"
  ribbon, or a badge) — pick whatever reads clearly at card size;
  doesn't need to match any existing precedent since nothing crossed-out
  exists on the site yet.
- Whether `price` renders via a small local `formatZAR` helper in the
  new component or inlines `R${price.toLocaleString("en-ZA")}` — either
  is fine, no new shared utility required for one field.
