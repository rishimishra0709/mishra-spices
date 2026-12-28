export type AppRoute =
  | '/'
  | '/about'
  | '/products'
  | '/quality'
  | '/contact'
  | '/faq'
  | '/privacy'
  | '/terms';

interface RouteSeoMeta {
  title: string;
  description: string;
}

export const ROUTE_SEO: Record<AppRoute, RouteSeoMeta> = {
  '/': {
    title: 'Mishra Spices — Pure Spices. Honest Flavours.',
    description:
      'Discover Mishra Spices for whole spices, powdered spices, and blended masalas. Enquire directly on WhatsApp for authentic Indian kitchen flavours.',
  },
  '/about': {
    title: 'About Us — Mishra Spices',
    description:
      'Learn about Mishra Spices, our honest approach to Indian spices, bilingual transparency, and commitment to everyday home kitchens across India.',
  },
  '/products': {
    title: 'Products Catalogue — Mishra Spices',
    description:
      'Explore Whole Spices, Powdered Spices, and Blended Masalas from Mishra Spices. View sample pack sizes and send product enquiries on WhatsApp.',
  },
  '/quality': {
    title: 'Quality & Manufacturing — Mishra Spices',
    description:
      'Understand our five-step spice sourcing, cleaning, grinding, blending, and packaging journey focused on clarity and hygienic handling.',
  },
  '/contact': {
    title: 'Contact Us — Mishra Spices',
    description:
      'Reach Mishra Spices for product availability, retail, or bulk enquiries via WhatsApp or our validated enquiry form.',
  },
  '/faq': {
    title: 'FAQ — Mishra Spices',
    description:
      'Answers to common questions about Mishra Spices products, WhatsApp enquiries, bilingual browsing, spice storage, and bulk orders.',
  },
  '/privacy': {
    title: 'Privacy Policy — Mishra Spices',
    description:
      'How the Mishra Spices brand website handles enquiry details, browser language preferences, and third-party WhatsApp handoff links.',
  },
  '/terms': {
    title: 'Terms & Conditions — Mishra Spices',
    description:
      'Terms governing use of the Mishra Spices Stage 1 brand website, sample product information, and direct enquiry channels.',
  },
};

export function applyRouteSeo(route: AppRoute): void {
  const meta = ROUTE_SEO[route] ?? ROUTE_SEO['/'];
  document.title = meta.title;

  const updateMeta = (selector: string, attribute: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute(attribute, value);
    }
  };

  updateMeta('meta[name="description"]', 'content', meta.description);
  updateMeta('meta[property="og:title"]', 'content', meta.title);
  updateMeta('meta[property="og:description"]', 'content', meta.description);
  updateMeta('meta[name="twitter:title"]', 'content', meta.title);
  updateMeta('meta[name="twitter:description"]', 'content', meta.description);

  const canonicalUrl = `${window.location.origin}${route === '/' ? '/' : route}`;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);
  updateMeta('meta[property="og:url"]', 'content', canonicalUrl);
}
