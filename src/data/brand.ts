export type Language = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

/**
 * Central brand configuration for Mishra Spices.
 * Contact phone, WhatsApp, catalogue PDF, and bulk supply terms are synced
 * directly with the official catalogue document: Misra_Spices_Updated_Product_Catalogue_v2.pdf
 *
 * NOTE: Email, physical address, hours, and social handles below are populated
 * with mock preview values (flagged isPlaceholder: true) — replace before public launch.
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
    en: 'Bulk spice supply for open-market buyers and custom branded packing under your own brand name — bringing authentic Indian spices straight to your kitchen or business.',
    hi: 'खुले बाज़ार के खरीदारों के लिए थोक मसाला आपूर्ति और आपके अपने ब्रांड नाम से कस्टम पैकिंग — शुद्ध भारतीय मसालों का भरोसा।',
  } as BilingualText,
  market: {
    en: 'Pan India',
    hi: 'संपूर्ण भारत',
  } as BilingualText,
  cataloguePdfUrl:
    '/assets/aistudio/Misra_Spices_Updated_Product_Catalogue_v2_0fae767a.pdf',
  commercialTerms: {
    looseBulkMoq: {
      en: 'No MOQ for loose bulk supply',
      hi: 'लूज़ बल्क सप्लाई के लिए कोई न्यूनतम ऑर्डर (MOQ) नहीं',
    } as BilingualText,
    customPackingSummary: {
      en: 'Want to sell spices under your own brand? We arrange packing with your brand name and branding. Custom branded packing carries a minimum order quantity (MOQ), shared directly on call or WhatsApp.',
      hi: 'अपने ब्रांड नाम से मसाले बेचना चाहते हैं? हम आपकी ब्रांडिंग के साथ कस्टम पैकिंग की व्यवस्था करते हैं। कस्टम ब्रांडेड पैकिंग के लिए MOQ लागू होता है, जिसका विवरण कॉल या व्हाट्सएप पर साझा किया जाता है।',
    } as BilingualText,
    shippingOffer: {
      en: 'Free shipping on orders up to ₹649.',
      hi: '₹649 तक के ऑर्डर पर मुफ़्त शिपिंग।',
    } as BilingualText,
    suitableFor: {
      en: 'Wholesalers, traders, distributors, restaurants, hotels, food processors, pickle and namkeen makers, caterers, and new food businesses.',
      hi: 'थोक विक्रेता, व्यापारी, डिस्ट्रीब्यूटर, रेस्तरां, होटल, फूड प्रोसेसर, अचार व नमकीन निर्माता, कैटरर्स और नए खाद्य व्यवसाय।',
    } as BilingualText,
    indicativeDisclaimer: {
      en: 'Prices are indicative and may be confirmed at the time of order. Product pictures, where used, are illustrative.',
      hi: 'कीमतें सांकेतिक हैं और ऑर्डर के समय पुष्टि की जाती हैं। उत्पाद चित्र सांकेतिक/उदाहरण के लिए हैं।',
    } as BilingualText,
  },
  colors: {
    primaryMaroon: '#6A1B1F',
    primaryMaroonDark: '#4B0F13',
    secondaryForest: '#13402A',
    backgroundWhite: '#FFFFFF',
    backgroundCream: '#FAF7F2',
    accentGold: '#C99A38',
    accentGoldBright: '#E5BE5C',
    bodyText: '#1F1B1A',
    white: '#FFFFFF',
  },
  /**
   * Official WhatsApp Business / Call number from the brand rate catalogue PDF.
   */
  whatsapp: {
    isPlaceholder: false,
    phoneNumberDigits: '919122433365',
    displayNumber: '+91 9122433365',
    note: {
      en: 'Call or WhatsApp: +91 9122433365 · No MOQ for loose bulk supply',
      hi: 'कॉल या व्हाट्सएप: +91 9122433365 · लूज़ बल्क सप्लाई पर कोई MOQ नहीं',
    } as BilingualText,
  },
  contact: {
    isPlaceholder: true, // Email, address, hours are mock preview values — replace before launch
    email: 'care@mishraspices.in',
    emailIsPlaceholder: true,
    phoneDisplay: '+91 9122433365',
    location: {
      en: 'Plot 14, Spice Market Road, Patna – 800001, Bihar, India (Sample Address)',
      hi: 'प्लॉट 14, स्पाइस मार्केट रोड, पटना – 800001, बिहार, भारत (सांकेतिक पता)',
    } as BilingualText,
    hours: {
      en: 'Mon – Sat · 9:30 AM – 7:00 PM IST',
      hi: 'सोम – शनि · सुबह 9:30 – शाम 7:00 बजे',
    } as BilingualText,
  },
  social: {
    // Mock preview URLs — replace with official brand handles before launch
    instagram: 'https://instagram.com/mishraspices',
    facebook: 'https://facebook.com/mishraspices',
    youtube: 'https://youtube.com/@mishraspices',
  },
  contactForm: {
    backendConnected: false,
    endpoint: '',
  },
  media: {
    logoWordmark:
      '/assets/aistudio/WhatsApp_Image_2026-12-28_at_12.29.27_PM__12__0dcd90ab.jpeg',
    logoCrest:
      '/assets/aistudio/WhatsApp_Image_2026-12-28_at_12.29.27_PM__14__76174044.jpeg',
    packTurmeric:
      '/src/assets/images/pack_turmeric_powder_1798461138617.jpg',
    packRedChilli:
      '/src/assets/images/pack_red_chilli_powder_1798461141226.jpg',
    packCoriander:
      '/src/assets/images/pack_coriander_powder_1798461143177.jpg',
    packGaramMasala:
      '/src/assets/images/pack_garam_masala_1798461141249.jpg',
    packCuminPowder: '/src/assets/images/pack_cumin_powder.jpg',
    packBlackPepper: '/src/assets/images/pack_black_pepper.jpg',
    packBlackPepperPowder: '/src/assets/images/pack_black_pepper_powder.jpg',
    packBiryaniMasala: '/src/assets/images/pack_biryani_masala.jpg',
    promoCustomPacking: '/src/assets/images/promo_custom_packing.jpg',
    promoBulkSacks: '/src/assets/images/promo_bulk_sacks.jpg',
    recipeButterChicken:
      '/src/assets/images/recipe_butter_chicken_1798461144048.jpg',
    recipeShahiPaneer:
      '/src/assets/images/recipe_shahi_paneer_1798461142662.jpg',
    hero: '/src/assets/images/hero_spices_showcase_1798210258528.jpg',
    heroGoldenTurmeric:
      '/src/assets/images/hero_bg_golden_turmeric_1798455458388.jpg',
    heroWholeAromatics:
      '/src/assets/images/hero_bg_whole_aromatics_1798455458195.jpg',
    heroMasalaBlend:
      '/src/assets/images/hero_bg_masala_blend_1798455458405.jpg',
    wholeSpices: '/src/assets/images/category_whole_spices_1798210258661.jpg',
    powderedSpices:
      '/src/assets/images/category_powdered_spices_1798210258533.jpg',
    blendedMasalas:
      '/src/assets/images/category_blended_masalas_1798210260258.jpg',
    manufacturing:
      '/src/assets/images/manufacturing_spice_craft_1798210259368.jpg',
    recipe: '/src/assets/images/recipe_indian_kitchen_1798210260354.jpg',
  },
} as const;
