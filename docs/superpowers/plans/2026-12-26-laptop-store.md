# Laptop Store Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Let Wellington list laptops for sale on a new `/store` page, manage them from a new `/admin/laptops` page, and have buyers close the sale over WhatsApp — no online payment, no cart, no shipping.

**Architecture:** A new `Laptop` Mongoose model, admin-only CRUD API routes, and an admin form page — all copied field-for-field from the existing Projects feature (model → paginated list/create route → detail/update/delete route → admin page), which is the established pattern for every admin-managed content type on this site. A new public `/store` page (server component, DB fetch, `revalidate = 300`) feeds a new `StorePageContent` client component that reuses Projects' card-click-to-expand-modal UI, extended with a multi-image strip and a "Sold" crossed-out state in place of per-item checkout.

**Tech Stack:** Next.js App Router, Mongoose/MongoDB, Cloudinary (via existing `lib/uploadImage.js`), Tailwind, Framer Motion. **No test framework exists in this repo** (confirmed: no Jest/Playwright/Cypress in `package.json`). Verification throughout this plan follows the project's actual established discipline, used for every prior change in this codebase: `npm run build` + `npm run lint` must both exit clean, plus a manual functional check — either `curl` against a throwaway `npm run start` on a scratch port (killed after), or, for admin-only/write endpoints that need an authenticated session, a careful read-through confirming the route matches its mirrored reference file line-for-line in structure.

**Spec:** `docs/superpowers/specs/2026-12-26-laptop-store-design.md`

## Global Constraints

- No online payment, checkout, cart, or shipping/delivery capture anywhere in this feature (spec Non-goals).
- No per-laptop detail route (no `/store/[slug]`) and no per-listing sitemap entries (spec Non-goals).
- No schema.org structured data for listings, no homepage changes (spec Non-goals).
- `condition` is a free-text `String`, never a Mongoose `enum` — any value must be acceptable (spec: Decisions made as my own call).
- `images`/`imagePublicIds` are arrays, capped at 4 per listing, enforced both client-side (admin form) and server-side (API route) (spec: Decisions made as my own call).
- Must reuse `requireAdmin` (`lib/auth.js`), `resolveUploadedImageData`/`deleteStoredImage` (`lib/uploadImage.js`), and `pingIndexNow` (`lib/indexNow.js`) exactly as the Projects feature does — no new auth/upload/indexing helper (spec Constraints).
- `pingIndexNow` target is `"/store"` (the public page), not `/laptops`.
- No seeded/placeholder laptop data anywhere — empty DB means an empty-state message, never fabricated listings (spec: Decisions made as my own call).
- Specs render as plain text (`whitespace-pre-line`), not Markdown — no `react-markdown` import in the new store component (spec: Decisions made as my own call).
- Store sort order: available listings before sold listings, newest-first within each group (spec: Decisions made as my own call).
- WhatsApp number is `27640584229` (same number used everywhere else in this codebase, e.g. `app/api/contact/route.js`, `components/Hero.jsx`).
- Must not modify any file under the services/checkout code path (`lib/products.js`, `components/ServicesPageContent.jsx`, `components/CheckoutPageContent.jsx`, `app/api/payments/**`) (spec Constraints).

## Review Focus

- **A listing created with zero images.** The store card/modal must fall back to a placeholder image (same null-guard pattern as `ProjectsPageContent.jsx`'s `getImageUrl`), not pass `undefined` to `next/image`'s `src`.
- **A malformed/missing `price` on create or update.** The API must reject with 400 rather than writing `NaN` or an empty price to the database.
- **More than 4 images submitted to the API directly** (bypassing the admin form's own cap). The route must itself cap at 4, not just the client UI.
- **Editing an existing listing without re-uploading photos.** `PUT` must leave `images`/`imagePublicIds` untouched when no new files are attached — never overwrite them to empty because the edit form was submitted with its file input blank (same guard Projects uses: `if (imageFile) { ... }`).
- **Zero laptops in the database.** `/store` must render a plain "No laptops listed yet" message, not an empty grid, a blank page, or a crash from mapping over `undefined`/`null`.

---

### Task 1: `Laptop` model

**Files:**
- Create: `models/Laptop.js`

**Interfaces:**
- Produces: `export default Laptop` — a Mongoose model with fields `title: String (required, trim)`, `condition: String (trim, default: "Used")`, `specs: String`, `price: Number (required, min: 0)`, `images: [String] (default: [])`, `imagePublicIds: [String] (default: [])`, `status: String (enum: ["available","sold"], default: "available")`, plus `timestamps: true`. Add `laptopSchema.index({ status: 1, createdAt: -1 })` — this index ordering is also the query sort used in Task 4 (`"available" < "sold"` alphabetically, so ascending `status` already puts available listings first).

- [ ] **Step 1: Write `models/Laptop.js`**

Follow `models/Project.js`'s exact structure (schema → index → `export default mongoose.models.Laptop || mongoose.model("Laptop", laptopSchema);`) with the fields listed above.

- [ ] **Step 2: Verify**

Run: `npm run lint`
Expected: exits 0, no errors on the new file (there is no test runner in this repo; lint is the correctness check available for a standalone model file not yet imported anywhere).

- [ ] **Step 3: Commit**

```bash
git add models/Laptop.js
git commit -m "Add Laptop model for the store feature"
```

---

### Task 2: Laptop API routes

**Files:**
- Create: `app/api/laptops/route.js`
- Create: `app/api/laptops/[id]/route.js`

**Interfaces:**
- Consumes: `Laptop` model (Task 1) — fields as defined there. `requireAdmin()` from `lib/auth.js` (returns `{ admin, error }`; call `if (!admin) return error;`). `resolveUploadedImageData(file, folder)` and `deleteStoredImage({ image, imagePublicId })` from `lib/uploadImage.js`. `pingIndexNow(path)` from `lib/indexNow.js`.
- Produces:
  - `GET /api/laptops?page=&limit=` → `{ data: Laptop[], page, totalPages, total }`, sorted `{ status: 1, createdAt: -1 }`, public (no auth), same response shape as `GET /api/projects`.
  - `POST /api/laptops` (multipart/form-data, admin-only) → creates and returns a `Laptop` doc.
  - `GET /api/laptops/[id]` → single `Laptop` doc or 404, public.
  - `PUT /api/laptops/[id]` (multipart/form-data, admin-only) → updates and returns the `Laptop` doc.
  - `DELETE /api/laptops/[id]` (admin-only) → deletes the doc and all its stored images.

- [ ] **Step 1: Write `app/api/laptops/route.js`**

Mirror `app/api/projects/route.js`'s `GET` exactly (pagination, `.select(...)`, `.sort({ status: 1, createdAt: -1 })` instead of Projects' `createdAt: -1`, same response envelope).

For `POST`: same `requireAdmin` guard and multipart/JSON branching as Projects' `POST`, with two differences:
- Collect repeated file fields via `formData.getAll("images").filter((v) => v instanceof File && v.size > 0)`, cap with `.slice(0, 4)`, and for each call `resolveUploadedImageData(file, "tishbite-digital/laptops")` (via `Promise.all`). Set `data.images` / `data.imagePublicIds` from the resolved results, filtering out any null `image`/`imagePublicId`. Only set these keys when at least one file was uploaded (Review Focus: zero-image listings must not error).
- Convert price: `if (data.price !== undefined) data.price = Number(data.price);` — if the result is not a finite number, return `Response.json({ message: "A valid price is required." }, { status: 400 })` before calling `Laptop.create(data)` (Review Focus: malformed price).

After a successful create, `await pingIndexNow("/store");` before returning (Projects pings `/projects` after its own writes — mirror that, targeting `/store` per Global Constraints).

- [ ] **Step 2: Write `app/api/laptops/[id]/route.js`**

Mirror `app/api/projects/[id]/route.js`'s `GET`/`PUT`/`DELETE` exactly, with:
- `PUT`: same multipart branching and `imageFiles` collection/cap/upload as `POST` above. Only overwrite `data.images`/`data.imagePublicIds` when `imageFiles.length > 0` (Review Focus: editing without new photos must not wipe existing ones — do not carry over Projects' single-`imageFile` truthy check verbatim without adapting it to the array case). When new images ARE uploaded, after `findByIdAndUpdate`, loop the *existing* laptop's old `images`/`imagePublicIds` pairs and call `deleteStoredImage({ image, imagePublicId })` for each (replacing the whole set, not merging — per spec, uploading new photos replaces all existing ones). Same price validation as `POST`. `await pingIndexNow("/store");` after a successful update.
- `DELETE`: after `findByIdAndDelete`, loop the deleted laptop's `images`/`imagePublicIds` pairs calling `deleteStoredImage` for each. `await pingIndexNow("/store");` after.

- [ ] **Step 3: Verify — list/create**

Run: `npm run build && npm run lint`
Expected: both exit 0.

Then, with a throwaway server (`PORT=4190 npm run start &`, wait for it to listen, `curl` after):
Run: `curl -s -o /dev/null -w "%{http_code}\n" http://localhost:4190/api/laptops`
Expected: `200` (public GET works with an empty/non-empty collection either way).
Run: `curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:4190/api/laptops -H "Content-Type: application/json" -d '{"title":"test"}'`
Expected: `401` (no admin session — confirms the `requireAdmin` guard is in place; do not attempt to forge an admin cookie here).
Kill the throwaway server afterward.

- [ ] **Step 4: Commit**

```bash
git add app/api/laptops
git commit -m "Add Laptop admin CRUD API routes"
```

---

### Task 3: Admin CRUD page

**Files:**
- Create: `app/admin/laptops/page.js`
- Modify: `components/admin/AdminShell.jsx`

**Interfaces:**
- Consumes: `authFetch`, `resolveUploadUrl` from `lib/adminApi.js` (same as `app/admin/projects/page.js` imports them). `GET/POST /api/laptops`, `GET/PUT/DELETE /api/laptops/[id]` (Task 2).
- Produces: a working `/admin/laptops` page reachable from the admin sidebar.

- [ ] **Step 1: Write `app/admin/laptops/page.js`**

Mirror `app/admin/projects/page.js`'s structure (state, `fetchLaptops`/`useEffect` IIFE pattern, `resetForm`, `handleSubmit`, `handleEdit`, `handleDelete`, pagination controls) with these field differences:
- Form fields: `title` (text input, same as Projects), `condition` (text input with `list="condition-options"` plus a sibling `<datalist id="condition-options"><option value="New" /><option value="Used" /><option value="Refurbished" /></datalist>`), `specs` (textarea, placeholder noting plain text e.g. "CPU, RAM, storage, screen — one per line"), `price` (`type="number" min="0"`), `status` (`<select>` with `available`/`sold` options, labelled "Available"/"Sold").
- Image input: `type="file" accept="image/*" multiple`, `onChange` handler that takes `Array.from(e.target.files).slice(0, 4)` into state (array, not single file) and builds an array of `URL.createObjectURL(file)` previews; render all previews as a row of thumbnails. Add one line of helper text under the input: "Uploading new photos replaces all existing photos for this listing." (Review Focus: editing without re-upload must not look like it wipes photos — the copy sets the right expectation for when it's intentional.)
- `handleSubmit`: append every selected image file under the same `formData` key `"images"` (call `formData.append("images", file)` once per file — multipart form data supports repeated keys), plus `price`, `condition`, `specs`, `status`.
- List view: same row layout as Projects' list, showing the first `images[0]` thumbnail via `resolveUploadUrl` (fall back to no thumbnail if `images` is empty, same as Projects' `{proj.image && (...)}` guard), title, a small price string (`R${laptop.price?.toLocaleString("en-ZA") ?? "—"}`), and a status badge (different background color for "sold").

- [ ] **Step 2: Add the nav entry in `components/admin/AdminShell.jsx`**

Add `FaLaptop` to the existing `react-icons/fa` import line, and add `{ href: "/admin/laptops", label: "Laptops", icon: FaLaptop }` to `NAV_LINKS`, after the `"/admin/services"` entry and before `"/admin/testimonials"` (keeping related catalog-style content grouped before the engagement-related entries).

- [ ] **Step 3: Verify**

Run: `npm run build && npm run lint`
Expected: both exit 0.

With a throwaway server, confirm the page itself loads (it will client-redirect/show a login gate without a session, which is correct):
Run: `curl -s -o /dev/null -w "%{http_code}\n" http://localhost:4195/admin/laptops` (adjust port to whatever's free)
Expected: `200` (the admin shell renders; `AdminShell`'s own auth check happens client-side, same as every other `/admin/*` page — a bare `200` here only confirms the route and its imports compile and serve, not that it bypasses auth).
Kill the throwaway server afterward.

- [ ] **Step 4: Commit**

```bash
git add app/admin/laptops components/admin/AdminShell.jsx
git commit -m "Add admin CRUD page for laptop listings"
```

---

### Task 4: Public store page, nav link, and sitemap entry

**Files:**
- Create: `app/store/page.js`
- Create: `components/StorePageContent.jsx`
- Modify: `components/Navbar.jsx`
- Modify: `app/sitemap.js`

**Interfaces:**
- Consumes: `Laptop` model (Task 1) for the direct DB query in `app/store/page.js` (mirroring `app/projects/page.js`'s `getProjects()` — query the model directly in the server component, not via the public API route).
- Produces: `/store`, reachable from the main nav and listed in `sitemap.xml`.

- [ ] **Step 1: Write `app/store/page.js`**

Mirror `app/projects/page.js`'s shape: an async `getLaptops()` with the same try/connectDB/query/catch-to-`[]` pattern (query: `Laptop.find().select("title condition specs price images status createdAt").sort({ status: 1, createdAt: -1 }).lean()`, map `_id` to `String(...)` same as Projects does), `export const revalidate = 300;`, an `export const metadata = { title: "Laptops for Sale — Tishbite Digital", description: "..." , alternates: { canonical: "https://www.tishbitedigital.co.za/store" } }`, and a default async `StorePage()` exporting `<StorePageContent initialLaptops={laptops} />`. No schema.org script tag (per Global Constraints — no structured data this round).

- [ ] **Step 2: Write `components/StorePageContent.jsx`**

Mirror `components/ProjectsPageContent.jsx`'s overall shape (`"use client"`, `LaptopCard`/`LaptopModal` functions, `AnimatePresence`, `selected`/`setSelected` state, the same `useEffect`-based body-scroll-lock + Escape-key handler in the modal — **import `useEffect` correctly from `"react"` from the start**, since a missing import here is exactly the bug just fixed in `ProjectsPageContent.jsx`), with these differences:
- `getImageUrl(laptop)`: returns `laptop.images?.[0] || "/assets/tishbiteHero.png"` (Review Focus: zero-image listings fall back cleanly, same guard style as Projects' `getImageUrl`).
- `formatPrice(price)`: local helper, `` `R${Number(price).toLocaleString("en-ZA")}` ``.
- `whatsAppHref(laptop)`: local helper building `` `https://wa.me/27640584229?text=${encodeURIComponent(`Hi Tishbite, I'm interested in the ${laptop.title} (${formatPrice(laptop.price)}). Is it still available?`)}` ``.
- Card: shows `getImageUrl(laptop)`, a condition badge (`laptop.condition`), title, `formatPrice(laptop.price)`. When `laptop.status === "sold"`: price gets `line-through` + the image/card gets `opacity-60`, and a "SOLD" badge is shown instead of/alongside the condition badge; no WhatsApp button — a plain "Sold" label sits where the button would go. When `"available"`: a "WhatsApp Me" link/button using `whatsAppHref(laptop)`, `target="_blank" rel="noopener noreferrer"`.
- Modal: shows `specs` with `className="whitespace-pre-line"` (no Markdown/`react-markdown`), and all of `laptop.images` as a horizontal row of thumbnails below one large "active" image; clicking a thumbnail swaps which URL is shown large (local `useState` inside the modal component, e.g. `const [activeImage, setActiveImage] = useState(laptop.images?.[0] || fallback)`). Repeats the same Sold/WhatsApp CTA logic as the card.
- Empty state: when `initialLaptops.length === 0`, render a centered message — "No laptops listed yet — check back soon!" — instead of the grid (Review Focus: zero laptops must show this, not an empty grid or a crash).

- [ ] **Step 3: Add the nav link in `components/Navbar.jsx`**

Add `{ href: "/store", label: "Store" }` to `NAV_LINKS`, immediately after the `"/projects"` entry and before `"/about"`.

- [ ] **Step 4: Add the sitemap entry in `app/sitemap.js`**

Add one object to `STATIC_ENTRIES` (placed after the `/projects` entry): `{ url: `${BASE_URL}/store`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.6 }`.

- [ ] **Step 5: Verify**

Run: `npm run build && npm run lint`
Expected: both exit 0.

With a throwaway server:
Run: `curl -s -o /dev/null -w "%{http_code}\n" http://localhost:4196/store`
Expected: `200`.
Run: `curl -s http://localhost:4196/store | grep -o "No laptops listed yet"`
Expected: matches (confirms the empty-state path renders correctly against an empty/fresh collection).
Run: `curl -s http://localhost:4196/sitemap.xml | grep -o "/store"`
Expected: matches.
Run: `curl -s http://localhost:4196/ | grep -o "Store"` (checking the nav link is present in the rendered HTML — note this is a loose match, just confirming the word appears; acceptable here since it's a quick smoke check, not the final verification of correctness)
Kill the throwaway server afterward.

- [ ] **Step 6: Commit**

```bash
git add app/store components/StorePageContent.jsx components/Navbar.jsx app/sitemap.js
git commit -m "Add public laptop store page, nav link, and sitemap entry"
```
