# Mishra Spices — Stage 1 Brand Website

A bilingual (English & Hindi), WhatsApp-enquiry-focused brand landing website for **Mishra Spices** (`मिश्रा मसाले`).

> **Scope Note (Stage 1):** This is strictly a brand showcase and enquiry website. It intentionally excludes ecommerce checkout, cart, payments, login, databases, and admin dashboards.

## Key Features

- **12 Routes (11 Indexed + 404):** Home (animated Ken Burns hero slideshow + curated sections), Products (30-item PDF catalogue with Cards & Rate Sheet views, search, category filters, and PDF download), About Us, Quality & Manufacturing, Recipes, Wholesale & Custom Branded Packing, Contact Us, FAQ (accessible accordion + `FAQPage` JSON-LD), Privacy Policy, Terms & Conditions, Disclaimer, and a custom 404 page.
- **Navbar Language Switcher (EN / हिन्दी):** Both English and Hindi taglines appear prominently in the hero, and a single `EN / हिन्दी` toggle in the top navbar updates copy, metadata, and WhatsApp enquiry text across the site.
- **Real Product Catalogue & Commercial Terms:** Populated directly from `public/assets/aistudio/Misra_Spices_Updated_Product_Catalogue_v2_0fae767a.pdf` (30 spices across Whole, Powdered, and Blended categories, 7 published ₹/kg indicative rates, 23 Price on Request, No MOQ for loose bulk supply, custom branded packing terms, and free shipping on orders up to ₹649.). Zero fake ratings, fake reviews, invented certifications, or unsupported health claims.
- **WhatsApp-First Conversion:** Official WhatsApp SVG mark across all buttons, central official Call/WhatsApp number (`+91 9122433365`, clickable `tel:` links), floating enquiry trigger on every route, hero CTA, per-product/per-row pre-filled enquiry links, and contact page handoff.
- **Honest Contact Form:** Client-side validation for Name, Phone, optional Email, and Message. Discloses clearly that no backend email endpoint is wired in Stage 1 and prepares a one-click WhatsApp or `mailto:` handoff instead of showing a fake confirmation.
- **Responsive & Accessible:** Mobile-first layout with tablet-friendly navbar breakpoint (`lg:`), stacked mobile rate sheet, horizontal scrollable category rail, iOS-safe input sizing, route-specific `<title>` / OG / Twitter / canonical tags, `Organization` and `FAQPage` JSON-LD, `public/sitemap.xml`, `public/robots.txt`, keyboard focus rings, `prefers-reduced-motion` support, and resilient image fallbacks.

## Tech Stack

- **Runtime:** React 19, Vite 8, TypeScript, Tailwind CSS v4
- **Icons:** Lucide React + custom official WhatsApp SVG mark (`WhatsAppIcon.tsx`)
- **Fonts:** Playfair Display, Inter, Noto Serif Devanagari, Noto Sans Devanagari (Google Fonts)

*(Note: Components, data modules, and utilities are deliberately decoupled from Vite so they can migrate cleanly to Next.js App Router when moving into Stage 2 ecommerce.)*

## Local Development

```bash
npm install
npm run dev
```

Build and type-check:

```bash
npm run lint
npm run build
```

## Required Pre-Launch Configuration

Official phone/WhatsApp (`+91 9122433365`) and the 30-item PDF product catalogue are already wired in. Before publishing publicly, finish updating these remaining items:

1. **Email, Office Address & Hours:** Replace the placeholder values for `contact.email`, `contact.location`, and `contact.hours` in `src/data/brand.ts`.
2. **Final Product Photography & Rate Confirmation:** Replace illustrative product imagery where custom photography is available and keep `src/data/products.ts` and the linked PDF synchronized when rates change.
3. **Production Domain in SEO Files:** Replace `example-mishraspices.in` in `public/robots.txt`, `public/sitemap.xml`, and `src/utils/seo.ts`.
4. **Live Contact Form Delivery (Optional):** Connect an approved backend email/form endpoint (e.g., serverless route with Resend, Postmark, or SMTP), set `contactForm.backendConnected: true` in `src/data/brand.ts`, and update `ContactForm.tsx` to send the `POST` request with proper error handling.
5. **Legal Pages:** Have `PrivacyPage.tsx`, `TermsPage.tsx`, and `DisclaimerPage.tsx` reviewed by qualified legal counsel before launch.

## Deployment (Vercel / Static Hosting)

1. Push the repository to GitHub.
2. Import into Vercel (or any static host supporting SPA rewrites).
3. Configure build command `npm run build` and output directory `dist`.
4. For SPA deep links (`/products`, `/about`, `/contact`, etc.), add a `vercel.json` rewrite rule routing non-file requests to `/index.html`.

## Documentation Index

- `docs/BRAND_GUIDELINES.md` — Palette, typography, bilingual voice, and visual restraint rules.
- `docs/FUTURE_ECOMMERCE.md` — Stage 2 architecture blueprint (cart, variants, accounts, Razorpay, COD, Shiprocket, batch tracking).
- `docs/TASK_TRACKER.md` — Phased build tracker and pre-launch checklist.
