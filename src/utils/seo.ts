export type AppRoute =
  | '/'
  | '/about'
  | '/products'
  | '/product'
  | '/quality'
  | '/recipes'
  | '/wholesale'
  | '/contact'
  | '/faq'
  | '/privacy'
  | '/terms'
  | '/disclaimer'
  | '/404';

interface RouteSeoMeta {
  title: string;
  description: string;
}

export const ROUTE_SEO: Record<AppRoute, RouteSeoMeta> = {
  '/': {
    title: 'Mishra Spices — Pure Spices. Honest Flavours.',
    description:
      'Discover Mishra Spices for whole spices, powdered spices, and blended masalas. Enquire directly on WhatsApp for retail and bulk Indian spices.',
  },
  '/about': {
    title: 'About Us — Mishra Spices',
    description:
      'Learn about Mishra Spices, our honest approach to Indian spices, bilingual transparency, and commitment to everyday home kitchens and trade buyers across India.',
  },
  '/products': {
    title: 'Shop & Rate Catalogue — Mishra Spices',
    description:
      'Explore 30 Whole Spices, Powdered Spices, and Blended Masalas from Mishra Spices. Filter, compare indicative bulk rates, and send enquiries on WhatsApp.',
  },
  '/product': {
    title: 'Product Details — Mishra Spices',
    description:
      'Explore Mishra Spices pack options, indicative bulk rates, storage tips, and direct WhatsApp enquiry.',
  },
  '/quality': {
    title: 'Quality & Manufacturing — Mishra Spices',
    description:
      'Understand our five-step spice sourcing, cleaning, grinding, blending, and packaging journey focused on aroma and hygienic handling.',
  },
  '/recipes': {
    title: 'Zaika Zone Recipes & Usage Guide — Mishra Spices',
    description:
      'Authentic North Indian cooking ideas and practical storage guidance to keep whole spices, powdered spices, and blended masalas fragrant at home.',
  },
  '/wholesale': {
    title: 'Wholesale & Custom Branded Packing — Mishra Spices',
    description:
      'No MOQ loose bulk supply and custom branded private-label spice packing with Mishra Spices. Connect directly on WhatsApp.',
  },
  '/contact': {
    title: 'Contact Us — Mishra Spices',
    description:
      'Reach Mishra Spices for product availability, retail, or bulk enquiries via WhatsApp, phone, or our validated enquiry form.',
  },
  '/faq': {
    title: 'FAQ — Mishra Spices',
    description:
      'Answers to common questions about Mishra Spices products, WhatsApp enquiries, bilingual browsing, spice storage, and bulk orders.',
  },
  '/privacy': {
    title: 'Privacy Policy — Mishra Spices',
    description:
      'How the Mishra Spices website handles enquiry details, browser preferences, and third-party WhatsApp handoff links.',
  },
  '/terms': {
    title: 'Terms & Conditions — Mishra Spices',
    description:
      'Terms governing use of the Mishra Spices website, indicative product rates, and direct enquiry channels.',
  },
  '/disclaimer': {
    title: 'Disclaimer — Mishra Spices',
    description:
      'Informational, allergen, illustrative imagery, and external link disclaimers for the Mishra Spices website.',
  },
  '/404': {
    title: 'Page Not Found — Mishra Spices',
    description:
      'The requested page could not be found. Return to the Mishra Spices homepage or browse our product catalogue.',
  },
};

export function applyRouteSeo(
  route: AppRoute,
  options?: { title?: string; description?: string; pathname?: string }
): void {
  const baseMeta = ROUTE_SEO[route] ?? ROUTE_SEO['/'];
  const title = options?.title ?? baseMeta.title;
  const description = options?.description ?? baseMeta.description;
  document.title = title;

  const updateMeta = (selector: string, attribute: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute(attribute, value);
    }
  };

  updateMeta('meta[name="description"]', 'content', description);
  updateMeta('meta[property="og:title"]', 'content', title);
  updateMeta('meta[property="og:description"]', 'content', description);
  updateMeta('meta[name="twitter:title"]', 'content', title);
  updateMeta('meta[name="twitter:description"]', 'content', description);

  const path = options?.pathname ?? (route === '/' ? '/' : route);
  const canonicalUrl = `${window.location.origin}${path}`;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);
  updateMeta('meta[property="og:url"]', 'content', canonicalUrl);
}
