import { BRAND_CONFIG, type BilingualText } from './brand';

export type ProductCategoryId = 'whole' | 'powdered' | 'blended';

export type ProductDisplayStatus = 'active' | 'coming_soon' | 'hidden';

/**
 * Reserved interfaces for future Stage 2 ecommerce expansion.
 * Not used in Stage 1 brand website UI.
 */
export interface FutureEcommerceVariantSlot {
  sku?: string;
  packSizeLabel?: string;
  mrpInr?: number;
  sellingPriceInr?: number;
  inventoryQty?: number;
  batchCode?: string;
}

export interface ProductCategory {
  id: ProductCategoryId;
  name: BilingualText;
  description: BilingualText;
  imagePath: string;
  imageAlt: BilingualText;
  productCountNote: BilingualText;
}

export interface ProductItem {
  id: string;
  slug: string;
  nameEn: string;
  nameHi: string;
  category: ProductCategoryId;
  shortDescriptionEn: string;
  shortDescriptionHi: string;
  imagePath: string;
  imageAlt: BilingualText;
  /** Distinct warm accent swatch used for typographic/secondary editorial visual cues */
  spiceTone: string;
  /** Sample placeholder pack sizes awaiting owner confirmation */
  packSizes: string[];
  ingredients?: BilingualText;
  featured: boolean;
  displayStatus: ProductDisplayStatus;
  /** Explicitly marks sample entries until official catalogue is confirmed */
  isPlaceholder: boolean;
  /** Optional future-ready slot for Stage 2 ecommerce */
  futureVariants?: FutureEcommerceVariantSlot[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'whole',
    name: { en: 'Whole Spices', hi: 'खड़े मसाले' },
    description: {
      en: 'Aromatic seeds, pods, barks, and dried chillies selected for tempering and slow-cooked dishes.',
      hi: 'तड़के और धीमी आंच के व्यंजनों के लिए चुने गए साबुत बीज, फलियाँ, छाल और सूखी मिर्च।',
    },
    imagePath: BRAND_CONFIG.media.wholeSpices,
    imageAlt: {
      en: 'Brass and stoneware bowls filled with whole green cardamom, cumin seeds, black pepper, cloves, star anise, cinnamon, and bay leaves',
      hi: 'पीतल और मिट्टी के कटोरों में हरी इलायची, जीरा, काली मिर्च, लौंग, चक्रफूल, दालचीनी और तेजपत्ता',
    },
    productCountNote: {
      en: 'Sample selection',
      hi: 'नमूना संग्रह',
    },
  },
  {
    id: 'powdered',
    name: { en: 'Powdered Spices', hi: 'पिसे मसाले' },
    description: {
      en: 'Everyday single-origin ground staples prepared for balanced colour, natural aroma, and smooth texture.',
      hi: 'प्राकृतिक रंग, खुशबू और संतुलित स्वाद के लिए रोज़मर्रा के पिसे हुए शुद्ध मसाले।',
    },
    imagePath: BRAND_CONFIG.media.powderedSpices,
    imageAlt: {
      en: 'Ceramic bowls of turmeric powder, red chilli powder, coriander powder, and cumin powder with wooden spice spoons',
      hi: 'सिरेमिक कटोरों में हल्दी, लाल मिर्च, धनिया और जीरा पाउडर लकड़ी के चम्मचों के साथ',
    },
    productCountNote: {
      en: 'Sample selection',
      hi: 'नमूना संग्रह',
    },
  },
  {
    id: 'blended',
    name: { en: 'Blended Masalas', hi: 'ब्लेंडेड मसाले' },
    description: {
      en: 'Thoughtfully balanced traditional Indian spice blends designed for everyday curries and festive kitchens.',
      hi: 'रोज़ाना की सब्ज़ी और खास अवसरों के लिए संतुलित पारंपरिक भारतीय मसाला मिश्रण।',
    },
    imagePath: BRAND_CONFIG.media.blendedMasalas,
    imageAlt: {
      en: 'Dark stoneware bowls of blended Indian masalas beside a brass mortar and pestle with whole spices',
      hi: 'पीतल के खलबत्ते और खड़े मसालों के साथ गहरे कटोरों में भारतीय ब्लेंडेड मसाले',
    },
    productCountNote: {
      en: 'Sample selection',
      hi: 'नमूना संग्रह',
    },
  },
];

/**
 * Sample placeholder catalogue for Stage 1 layout and WhatsApp enquiry flows.
 * Replace with confirmed Mishra Spices SKUs, photographs, ingredients, and pack sizes.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: 'ms-turmeric-powder',
    slug: 'turmeric-powder',
    nameEn: 'Turmeric Powder',
    nameHi: 'हल्दी पाउडर',
    category: 'powdered',
    shortDescriptionEn:
      'Finely ground golden turmeric for everyday dals, vegetables, and traditional home tempering.',
    shortDescriptionHi:
      'रोज़ाना की दाल, सब्ज़ी और पारंपरिक तड़के के लिए बारीक पिसी सुनहरी हल्दी।',
    imagePath: BRAND_CONFIG.media.powderedSpices,
    imageAlt: {
      en: 'Finely ground turmeric powder in a cream ceramic bowl with wooden spoon',
      hi: 'क्रीम सिरेमिक कटोरे में बारीक पिसी हल्दी पाउडर',
    },
    spiceTone: '#C99A38',
    packSizes: ['100g', '200g', '500g'],
    ingredients: {
      en: 'Whole turmeric rhizomes (sample specification)',
      hi: 'साबुत हल्दी गांठें (नमूना विवरण)',
    },
    featured: true,
    displayStatus: 'active',
    isPlaceholder: true,
  },
  {
    id: 'ms-red-chilli-powder',
    slug: 'red-chilli-powder',
    nameEn: 'Red Chilli Powder',
    nameHi: 'लाल मिर्च पाउडर',
    category: 'powdered',
    shortDescriptionEn:
      'Richly coloured ground red chilli suited for balanced warmth in gravies, dry curries, and tadkas.',
    shortDescriptionHi:
      'ग्रेवी, सूखी सब्ज़ियों और तड़के में संतुलित रंग व तीखेपन के लिए पिसी लाल मिर्च।',
    imagePath: BRAND_CONFIG.media.powderedSpices,
    imageAlt: {
      en: 'Deep red ground chilli powder served beside whole spice tasting bowls',
      hi: 'अन्य मसालों के साथ गहरे लाल रंग का लाल मिर्च पाउडर',
    },
    spiceTone: '#8C2A24',
    packSizes: ['100g', '200g', '500g'],
    ingredients: {
      en: 'Dried red chillies (sample specification)',
      hi: 'सूखी लाल मिर्च (नमूना विवरण)',
    },
    featured: true,
    displayStatus: 'active',
    isPlaceholder: true,
  },
  {
    id: 'ms-coriander-powder',
    slug: 'coriander-powder',
    nameEn: 'Coriander Powder',
    nameHi: 'धनिया पाउडर',
    category: 'powdered',
    shortDescriptionEn:
      'Earthy, mildly citrus ground coriander seeds that lend body and gentle fragrance to everyday sabzis.',
    shortDescriptionHi:
      'रोज़ की सब्ज़ियों और ग्रेवी को गाढ़ापन और सौंधी खुशबू देने वाला धनिया पाउडर।',
    imagePath: BRAND_CONFIG.media.powderedSpices,
    imageAlt: {
      en: 'Freshly ground coriander powder in minimalist stoneware bowl',
      hi: 'सिरेमिक कटोरे में पिसा हुआ धनिया पाउडर',
    },
    spiceTone: '#8E7342',
    packSizes: ['100g', '200g', '500g'],
    ingredients: {
      en: 'Whole coriander seeds (sample specification)',
      hi: 'साबुत धनिया के बीज (नमूना विवरण)',
    },
    featured: true,
    displayStatus: 'active',
    isPlaceholder: true,
  },
  {
    id: 'ms-garam-masala',
    slug: 'garam-masala',
    nameEn: 'Garam Masala',
    nameHi: 'गरम मसाला',
    category: 'blended',
    shortDescriptionEn:
      'A warming finishing blend crafted from aromatic whole spices, best added towards the end of cooking.',
    shortDescriptionHi:
      'खड़े मसालों के संतुलन से तैयार सुगंधित मिश्रण, जिसे व्यंजन पकने के अंत में डाला जाता है।',
    imagePath: BRAND_CONFIG.media.blendedMasalas,
    imageAlt: {
      en: 'Aromatic garam masala blend in matte dark bowl beside brass mortar and pestle',
      hi: 'पीतल के खलबत्ते के पास गहरे कटोरे में सुगंधित गरम मसाला',
    },
    spiceTone: '#641F2B',
    packSizes: ['50g', '100g', '200g'],
    ingredients: {
      en: 'Coriander, cumin, black pepper, cardamom, cloves, cinnamon, bay leaf (sample list — confirm final recipe)',
      hi: 'धनिया, जीरा, काली मिर्च, इलायची, लौंग, दालचीनी, तेजपत्ता (नमूना सूची — अंतिम रेसिपी की पुष्टि बाकी)',
    },
    featured: true,
    displayStatus: 'active',
    isPlaceholder: true,
  },
  {
    id: 'ms-sabzi-masala',
    slug: 'sabzi-masala',
    nameEn: 'Sabzi Masala',
    nameHi: 'सब्ज़ी मसाला',
    category: 'blended',
    shortDescriptionEn:
      'Versatile everyday vegetable blend tailored for dry stir-fries, seasonal greens, and light curries.',
    shortDescriptionHi:
      'सूखी सब्ज़ी, मौसमी तरकारी और हल्की ग्रेवी के लिए बहुउपयोगी रोज़मर्रा का मसाला।',
    imagePath: BRAND_CONFIG.media.blendedMasalas,
    imageAlt: {
      en: 'Golden-brown Indian sabzi masala spice mix in dark stoneware bowl',
      hi: 'गहरे मिट्टी के कटोरे में सुनहरा-भूरा सब्ज़ी मसाला',
    },
    spiceTone: '#A5752A',
    packSizes: ['50g', '100g', '200g'],
    ingredients: {
      en: 'Coriander, turmeric, cumin, red chilli, dry mango, blended spices (sample list — confirm final recipe)',
      hi: 'धनिया, हल्दी, जीरा, लाल मिर्च, अमचूर और खड़े मसाले (नमूना सूची — पुष्टि बाकी)',
    },
    featured: false,
    displayStatus: 'active',
    isPlaceholder: true,
  },
  {
    id: 'ms-kitchen-king',
    slug: 'kitchen-king-masala',
    nameEn: 'Kitchen King Masala',
    nameHi: 'किचन किंग मसाला',
    category: 'blended',
    shortDescriptionEn:
      'Balanced all-purpose curry blend bringing depth to paneer dishes, mixed vegetables, and special meals.',
    shortDescriptionHi:
      'पनीर, मिक्स वेज और खास व्यंजनों को गहराई देने वाला संतुलित ऑल-पर्पस मसाला।',
    imagePath: BRAND_CONFIG.media.blendedMasalas,
    imageAlt: {
      en: 'Traditional Indian curry masala powder accompanied by cloves and cardamom',
      hi: 'लौंग और इलायची के साथ पारंपरिक किचन किंग मसाला',
    },
    spiceTone: '#7B3F22',
    packSizes: ['50g', '100g', '200g'],
    ingredients: {
      en: 'Sample placeholder blend — final confirmed ingredient list to be supplied by Mishra Spices',
      hi: 'नमूना मिश्रण — अंतिम सामग्री सूची मिश्रा मसाले द्वारा पुष्टि के बाद अपडेट होगी',
    },
    featured: false,
    displayStatus: 'active',
    isPlaceholder: true,
  },
  {
    id: 'ms-whole-cumin',
    slug: 'whole-cumin-seeds',
    nameEn: 'Whole Cumin (Jeera)',
    nameHi: 'साबुत जीरा',
    category: 'whole',
    shortDescriptionEn:
      'Fragrant dried cumin seeds ideal for daily tempering in ghee or oil, jeera rice, and roasted spice mixes.',
    shortDescriptionHi:
      'घी या तेल में तड़के, जीरा राइस और भुने मसालों के लिए खुशबूदार साबुत जीरा।',
    imagePath: BRAND_CONFIG.media.wholeSpices,
    imageAlt: {
      en: 'Whole cumin seeds alongside cardamom, cloves, and cinnamon in stoneware bowls',
      hi: 'अन्य खड़े मसालों के साथ साबुत जीरा',
    },
    spiceTone: '#7D6A4A',
    packSizes: ['100g', '200g', '500g'],
    ingredients: {
      en: 'Whole dried cumin seeds (sample specification)',
      hi: 'साबुत सूखा जीरा (नमूना विवरण)',
    },
    featured: true,
    displayStatus: 'active',
    isPlaceholder: true,
  },
  {
    id: 'ms-green-cardamom',
    slug: 'green-cardamom',
    nameEn: 'Green Cardamom (Elaichi)',
    nameHi: 'हरी इलायची',
    category: 'whole',
    shortDescriptionEn:
      'Sweet, floral whole green cardamom pods suited for masala chai, pulao, festive kheer, and desserts.',
    shortDescriptionHi:
      'मसाला चाय, पुलाव, खीर और मिठाइयों के लिए मीठी खुशबू वाली साबुत हरी इलायची।',
    imagePath: BRAND_CONFIG.media.wholeSpices,
    imageAlt: {
      en: 'Whole green cardamom pods resting in a dark stoneware bowl',
      hi: 'गहरे सिरेमिक कटोरे में साबुत हरी इलायची',
    },
    spiceTone: '#4E6241',
    packSizes: ['25g', '50g', '100g'],
    ingredients: {
      en: 'Whole green cardamom pods (sample specification)',
      hi: 'साबुत हरी इलायची (नमूना विवरण)',
    },
    featured: true,
    displayStatus: 'active',
    isPlaceholder: true,
  },
  {
    id: 'ms-black-pepper',
    slug: 'black-peppercorns',
    nameEn: 'Black Pepper (Kali Mirch)',
    nameHi: 'काली मिर्च',
    category: 'whole',
    shortDescriptionEn:
      'Sun-dried whole black peppercorns delivering crisp warmth for soups, kadha, rice, and freshly cracked seasoning.',
    shortDescriptionHi:
      'सूप, काढ़ा, पुलाव और ताज़ी कुटी सीज़निंग के लिए धूप में सुखाई साबुत काली मिर्च।',
    imagePath: BRAND_CONFIG.media.wholeSpices,
    imageAlt: {
      en: 'Whole black peppercorns displayed in a hammered brass bowl',
      hi: 'पीतल के कटोरे में साबुत काली मिर्च के दाने',
    },
    spiceTone: '#34302D',
    packSizes: ['50g', '100g', '250g'],
    ingredients: {
      en: 'Whole dried black peppercorns (sample specification)',
      hi: 'साबुत सूखी काली मिर्च (नमूना विवरण)',
    },
    featured: false,
    displayStatus: 'active',
    isPlaceholder: true,
  },
];
