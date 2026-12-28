export type Language = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

/**
 * Central brand configuration for Mishra Spices.
 * Replace placeholder contact details with official values before public launch.
 */
export const BRAND_CONFIG = {
  name: {
    en: 'Mishra Spices',
    hi: 'मिश्रा मसाले',
  } as BilingualText,
  tagline: {
    en: 'Pure Spices. Honest Flavours.',
    hi: 'शुद्ध मसाले। असली स्वाद।',
  } as BilingualText,
  heroSubcopy: {
    en: 'Bringing the richness of Indian spices and the promise of purity to your kitchen.',
    hi: 'भारतीय मसालों की खुशबू और शुद्धता का भरोसा, अब आपकी रसोई में।',
  } as BilingualText,
  market: {
    en: 'Pan India',
    hi: 'संपूर्ण भारत',
  } as BilingualText,
  colors: {
    primaryMaroon: '#641F2B',
    backgroundCream: '#F6F0E5',
    accentGold: '#C99A38',
    secondaryForest: '#343C2D',
    bodyText: '#34302D',
    white: '#FFFFFF',
  },
  /**
   * PLACEHOLDER WHATSAPP CONFIGURATION
   * Replace `phoneNumberDigits` with the official WhatsApp Business number
   * in international format without `+` or spaces (e.g. "919876543210").
   */
  whatsapp: {
    isPlaceholder: true,
    phoneNumberDigits: '910000000000',
    displayNumber: '+91 00000 00000',
    note: {
      en: 'Placeholder number — update in src/data/brand.ts before launch.',
      hi: 'प्लेसहोल्डर नंबर — लॉन्च से पहले src/data/brand.ts में आधिकारिक नंबर जोड़ें।',
    } as BilingualText,
  },
  /**
   * PLACEHOLDER CONTACT DETAILS
   * Update all values below with verified business contact information.
   */
  contact: {
    isPlaceholder: true,
    email: 'enquiries@example-mishraspices.in',
    phoneDisplay: '+91 00000 00000',
    location: {
      en: 'Address to be updated with official facility details, India',
      hi: 'आधिकारिक इकाई का पता जल्द ही जोड़ा जाएगा, भारत',
    } as BilingualText,
    hours: {
      en: 'Enquiry hours to be confirmed',
      hi: 'संपर्क समय जल्द ही सुनिश्चित किया जाएगा',
    } as BilingualText,
  },
  social: {
    instagram: '',
    facebook: '',
  },
  /**
   * Form submission configuration flag.
   * Keep `false` until connected to a real backend email or CRM endpoint.
   */
  contactForm: {
    backendConnected: false,
    endpoint: '',
  },
  media: {
    hero: '/src/assets/images/hero_spices_showcase_1798210258528.jpg',
    wholeSpices: '/src/assets/images/category_whole_spices_1798210258661.jpg',
    powderedSpices: '/src/assets/images/category_powdered_spices_1798210258533.jpg',
    blendedMasalas: '/src/assets/images/category_blended_masalas_1798210260258.jpg',
    manufacturing: '/src/assets/images/manufacturing_spice_craft_1798210259368.jpg',
    recipe: '/src/assets/images/recipe_indian_kitchen_1798210260354.jpg',
  },
} as const;
