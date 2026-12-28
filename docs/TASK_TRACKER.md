# Mishra Spices — Stage 1 Task Tracker

## Completed Phases

- [x] **Design Foundation & Brand Tokens**
  - Configured `#641F2B`, `#F6F0E5`, `#C99A38`, `#343C2D`, `#34302D`, `#FFFFFF` tokens.
  - Loaded `Playfair Display`, `Inter`, `Noto Serif Devanagari`, and `Noto Sans Devanagari`.
- [x] **Photography Assets**
  - Generated 6 cohesive studio/editorial Indian spice images stored under `src/assets/images/`.
  - Implemented `ResilientImage` fallback wrapper for zero broken images.
- [x] **Core Configuration & Data Modules**
  - Centralized brand/WhatsApp placeholders in `src/data/brand.ts`.
  - Created scalable bilingual product schema in `src/data/products.ts` (sample placeholder listings marked clearly).
  - Created bilingual brand copy, manufacturing steps, recipes, and FAQs in `src/data/content.ts`.
  - Added encoded WhatsApp & `mailto:` utilities in `src/utils/whatsapp.ts`.
- [x] **Layout Shell & Bilingual Navigation**
  - 3-zone sticky Navbar with mobile drawer and accessible `EN / हिन्दी` switcher.
  - Forest green editorial Footer with all 8 routes and placeholder contact details.
  - Floating WhatsApp button present on every route.
- [x] **Homepage (All Ordered Sections)**
  - Bilingual Hero + primary `ENQUIRE ON WHATSAPP` button.
  - Shop by Categories (Whole, Powdered, Blended).
  - Featured Products (uniform cards, no fake prices/ratings).
  - About Mishra Spices, Our Promise of Purity, Manufacturing Journey, Why Choose, Recipes & Usage Inspiration, Large WhatsApp CTA, Contact Section.
  - Testimonials intentionally omitted (no genuine testimonials provided yet).
- [x] **Remaining Pages & Pre-Publish Additions**
  - About Us, Products (category filter + bilingual search + empty state), Quality & Manufacturing, Contact Us, FAQ (accessible accordion + `FAQPage` JSON-LD), Privacy Policy, Terms & Conditions.
  - Added Wholesale & Bulk Enquiries (`/wholesale`), Recipes & Usage Guide (`/recipes`), Disclaimer (`/disclaimer`), and bilingual 404 Not Found recovery page.
- [x] **Hero Animation, Official WhatsApp Icon & Professional Footer**
  - Upgraded Hero into a smooth cross-fading Ken Burns animated slideshow across 4 custom wide-format spice photographs with play/pause and progress indicators.
  - Replaced generic chat icons everywhere with the official WhatsApp logo mark and green badge on the floating CTA.
  - Upgraded Footer with an honest 5-point brand trust strip (no fake certifications or ratings), structured multi-column navigation, and Back to top control.
- [x] **SEO & Documentation**
  - Added route-level metadata updates for all 11 indexed routes + 404, `Organization` JSON-LD, `public/robots.txt`, `public/sitemap.xml`.
  - Created `README.md`, `docs/BRAND_GUIDELINES.md`, `docs/FUTURE_ECOMMERCE.md`, `docs/TASK_TRACKER.md`.

## Remaining Owner Tasks Before Public Launch

- [x] Official WhatsApp Business / Call number integrated (`+91 9122433365`).
- [x] Complete 30-item product catalogue, published ₹/kg rates, No MOQ loose bulk rule, custom branded packing terms, shipping offer (`Free shipping on orders up to ₹649`), and downloadable PDF integrated from official PDF document.
- [ ] Supply official email address and physical office/facility address in `src/data/brand.ts`.
- [ ] Optionally replace illustrative product photography with final pack shots in `src/data/products.ts`.
- [ ] Replace `example-mishraspices.in` in `public/robots.txt` and `public/sitemap.xml`.
- [ ] Supply verified regulatory/quality details (if desired to publish on `/quality`).
- [ ] Supply genuine customer testimonials (optional, only real attributed quotes).
- [ ] Review Privacy Policy, Terms & Conditions, and Disclaimer with legal counsel.
- [ ] Optionally connect a real backend email endpoint for the Contact Form.
