# Mishra Spices — Stage 1 Brand Website

A bilingual (English & Hindi), WhatsApp-enquiry-focused brand landing website for **Mishra Spices** (`मिश्रा मसाले`).

> **Scope Note (Stage 1):** This is strictly a brand showcase and enquiry website. It intentionally excludes ecommerce checkout, cart, payments, login, databases, and admin dashboards.

## Key Features

- **8 Complete Pages:** Home (12 ordered sections), About Us, Products (filterable & searchable), Quality & Manufacturing, Contact Us, FAQ (accessible accordion + `FAQPage` JSON-LD), Privacy Policy, and Terms & Conditions.
- **Bilingual (EN / हिन्दी):** Both English and Hindi taglines appear prominently in the hero, and a segmented language switcher updates copy, metadata, and WhatsApp enquiry text across the site.
- **Honest Placeholder Data:** Zero fabricated prices, fake ratings, fake reviews, invented certifications, or unsupported health claims. Sample catalogue listings and contact fields are clearly marked for owner confirmation.
- **WhatsApp-First Conversion:** Central WhatsApp configuration in `src/data/brand.ts`, floating enquiry trigger on every route, hero CTA, product-specific pre-filled enquiry links, and contact page handoff.
- **Honest Contact Form:** Client-side validation for Name, Phone, optional Email, and Message. Discloses clearly that no backend email endpoint is wired in Stage 1 and prepares a one-click WhatsApp or `mailto:` handoff instead of showing a fake confirmation.
- **SEO & Accessibility:** Route-specific `<title>`, meta description, Open Graph/Twitter tags, canonical URLs, accurate `Organization` and `FAQPage` JSON-LD, `public/sitemap.xml`, `public/robots.txt`, keyboard focus rings, `prefers-reduced-motion` support, and resilient image fallbacks.

## Tech Stack

- **Runtime:** React 19, Vite 8, TypeScript, Tailwind CSS v4
- **Icons:** Lucide React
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

Before publishing publicly, update the placeholder values below:

1. **WhatsApp Number & Contact Info:** Edit `src/data/brand.ts` (`whatsapp.phoneNumberDigits`, `whatsapp.displayNumber`, `contact.email`, `contact.location`, `contact.hours`).
2. **Product Catalogue:** Update `src/data/products.ts` with official product names, confirmed ingredient lists, pack sizes, and final product photographs. Set `isPlaceholder: false` on confirmed items.
3. **Production Domain in SEO Files:** Replace `example-mishraspices.in` in `public/robots.txt` and `public/sitemap.xml`.
4. **Live Contact Form Delivery (Optional):** Connect an approved backend email/form endpoint (e.g., serverless route with Resend, Postmark, or SMTP), set `contactForm.backendConnected: true` in `src/data/brand.ts`, and update `ContactForm.tsx` to send the `POST` request with proper error handling.
5. **Legal Pages:** Have `PrivacyPage.tsx` and `TermsPage.tsx` reviewed by qualified legal counsel before launch.

## Deployment (Vercel / Static Hosting)

1. Push the repository to GitHub.
2. Import into Vercel (or any static host supporting SPA rewrites).
3. Configure build command `npm run build` and output directory `dist`.
4. For SPA deep links (`/products`, `/about`, `/contact`, etc.), add a `vercel.json` rewrite rule routing non-file requests to `/index.html`.

## Documentation Index

- `docs/BRAND_GUIDELINES.md` — Palette, typography, bilingual voice, and visual restraint rules.
- `docs/FUTURE_ECOMMERCE.md` — Stage 2 architecture blueprint (cart, variants, accounts, Razorpay, COD, Shiprocket, batch tracking).
- `docs/TASK_TRACKER.md` — Phased build tracker and pre-launch checklist.
