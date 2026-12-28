# Future Ecommerce Architecture Notes (Stage 2 Blueprint)

> **Important:** None of the features described below are implemented in Stage 1. This document keeps future expansion clean and predictable.

## Migration Path to Next.js App Router

The Stage 1 codebase separates domain modules from React presentation components:

- `src/data/brand.ts` → portable brand & WhatsApp config
- `src/data/products.ts` → portable catalogue schema with reserved `FutureEcommerceVariantSlot`
- `src/data/content.ts` → bilingual copy modules
- `src/utils/whatsapp.ts` → pure URL/message formatting helpers
- `src/components/*` → pure UI components needing only `'use client'` directives on interactive widgets

When migrating to Next.js App Router:

1. Move page components from `src/pages/*` into `app/*/page.tsx` routes.
2. Replace `applyRouteSeo()` with native Next.js `metadata` exports and dynamic `app/sitemap.ts` / `app/robots.ts`.
3. Replace client-side image paths with `next/image` and optimized remote/local loaders.

## Planned Stage 2 Modules (Do Not Build Yet)

1. **Product Variants & Pricing:** Activate `futureVariants` (`sku`, `packSizeLabel`, `mrpInr`, `sellingPriceInr`, `inventoryQty`, `batchCode`) backed by a relational database (e.g., PostgreSQL with Drizzle or Prisma).
2. **Shopping Cart & Checkout:** Persistent server-backed cart for logged-in users and guest cart cookie/session support.
3. **Customer Accounts & Addresses:** Authenticated profile, order history, and saved Indian shipping addresses with pincode validation.
4. **Payments (Razorpay + COD):**
   - Razorpay order creation & HMAC signature verification strictly on server routes.
   - Cash on Delivery (COD) with OTP or phone verification and configurable order threshold.
5. **Logistics (Shiprocket):** Server-side shipment creation, AWB tracking webhook ingestion, and customer tracking status page.
6. **Admin Dashboard:** Role-protected internal panel for catalogue CRUD, order fulfillment, stock adjustments, and customer enquiries.
7. **Inventory & Batch Manufacturing Tracking:** Raw material lot tracking, milling date, best-before computation, and pouch-level batch codes linked to every shipped order.

## Security & Operational Guardrails for Stage 2

- Keep all payment, database, and Shiprocket secrets strictly in server-side environment variables.
- Enforce server-side authorization (RBAC) for admin and order endpoints.
- Validate all pricing and stock counts server-side during checkout (never trust client cart totals).
