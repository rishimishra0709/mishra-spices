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
  spiceTone: string;
  /** Indicative wholesale/bulk price per kg from the official PDF catalogue; null if Price on Request */
  pricePerKg: number | null;
  priceLabel: BilingualText;
  moq: BilingualText;
  /** Available supply modes */
  supplyNote: BilingualText;
  featured: boolean;
  displayStatus: ProductDisplayStatus;
  /** True for items whose pricing is listed in the official catalogue PDF */
  hasPublishedRate: boolean;
  /** True when product uses an isolated white-background studio packaging mockup */
  isMockupPack?: boolean;
  isPlaceholder: boolean;
  futureVariants?: FutureEcommerceVariantSlot[];
}

const STANDARD_MOQ: BilingualText = {
  en: 'No MOQ for loose bulk supply',
  hi: 'लूज़ बल्क सप्लाई के लिए कोई MOQ नहीं',
};

const STANDARD_SUPPLY: BilingualText = {
  en: 'Loose bulk & custom branded packing',
  hi: 'लूज़ बल्क व कस्टम ब्रांडेड पैकिंग',
};

const PRICE_ON_REQUEST: BilingualText = {
  en: 'Price on Request',
  hi: 'दर पूछने पर',
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'powdered',
    name: { en: 'Powdered Spices', hi: 'पिसे मसाले' },
    description: {
      en: 'Core everyday ground spices including Coriander, Turmeric, Red Chilli, Cumin, Black Pepper Powder, Dry Ginger, and Hing.',
      hi: 'धनिया, हल्दी, लाल मिर्च, जीरा, काली मिर्च पाउडर, सोंठ और हींग सहित रोज़मर्रा के पिसे मसाले।',
    },
    imagePath: BRAND_CONFIG.media.powderedSpices,
    imageAlt: {
      en: 'Ceramic bowls of turmeric powder, red chilli powder, coriander powder, and cumin powder with wooden spice spoons',
      hi: 'सिरेमिक कटोरों में हल्दी, लाल मिर्च, धनिया और जीरा पाउडर लकड़ी के चम्मचों के साथ',
    },
    productCountNote: {
      en: '8 products · 5 published rates',
      hi: '8 उत्पाद · 5 प्रकाशित दरें',
    },
  },
  {
    id: 'whole',
    name: { en: 'Whole Spices', hi: 'खड़े मसाले' },
    description: {
      en: 'Whole aromatic seeds, pods, barks, and leaves including Black Pepper, Cumin, Cardamom, Cloves, Cinnamon, and Shahi Jeera.',
      hi: 'काली मिर्च, जीरा, इलायची, लौंग, दालचीनी, तेजपत्ता और शाही जीरा सहित खुशबूदार खड़े मसाले।',
    },
    imagePath: BRAND_CONFIG.media.wholeSpices,
    imageAlt: {
      en: 'Brass and stoneware bowls filled with whole green cardamom, cumin seeds, black pepper, cloves, star anise, cinnamon, and bay leaves',
      hi: 'पीतल और मिट्टी के कटोरों में हरी इलायची, जीरा, काली मिर्च, लौंग, चक्रफूल, दालचीनी और तेजपत्ता',
    },
    productCountNote: {
      en: '13 products · Loose bulk ready',
      hi: '13 उत्पाद · थोक आपूर्ति उपलब्ध',
    },
  },
  {
    id: 'blended',
    name: { en: 'Blended Masalas', hi: 'ब्लेंडेड मसाले' },
    description: {
      en: 'Garam Masala, Biryani, Chicken, Meat, Pav Bhaji, Chaat, Sambar, Curry Powder, and Kitchen King Masala for kitchens & caterers.',
      hi: 'गरम मसाला, बिरयानी, चिकन, मीट, पाव भाजी, चाट, सांभर, करी पाउडर और किचन किंग मसाला।',
    },
    imagePath: BRAND_CONFIG.media.blendedMasalas,
    imageAlt: {
      en: 'Dark stoneware bowls of blended Indian masalas beside a brass mortar and pestle with whole spices',
      hi: 'पीतल के खलबत्ते और खड़े मसालों के साथ गहरे कटोरों में भारतीय ब्लेंडेड मसाले',
    },
    productCountNote: {
      en: '9 products · Custom packing available',
      hi: '9 उत्पाद · कस्टम पैकिंग उपलब्ध',
    },
  },
];

/**
 * Complete 30-item official product catalogue transcribed directly from
 * Misra_Spices_Updated_Product_Catalogue_v2.pdf.
 * Indicative prices are confirmed at the time of order. Product photos are illustrative.
 */
export const PRODUCTS: ProductItem[] = [
  // ---- 7 PUBLISHED RATE ITEMS (ORDER MATCHES PDF PAGE 1) ----
  {
    id: 'ms-coriander-powder',
    slug: 'coriander-powder',
    nameEn: 'Coriander Powder',
    nameHi: 'धनिया पाउडर',
    category: 'powdered',
    shortDescriptionEn:
      'Earthy, finely milled coriander powder suited for daily sabzis, gravies, namkeen, and commercial kitchens.',
    shortDescriptionHi:
      'रोज़ की सब्ज़ी, ग्रेवी, नमकीन और व्यावसायिक रसोई के लिए बारीक पिसा धनिया पाउडर।',
    imagePath: BRAND_CONFIG.media.packCoriander,
    imageAlt: {
      en: 'Illustrative Mishra Spices Coriander Powder matte forest green stand-up pouch mockup',
      hi: 'मिश्रा मसाले धनिया पाउडर पैकेट मॉकअप (सांकेतिक पैकेजिंग)',
    },
    spiceTone: '#8E7342',
    pricePerKg: 260,
    priceLabel: { en: '₹260/kg', hi: '₹260/किग्रा' },
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: true,
    hasPublishedRate: true,
    isMockupPack: true,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-turmeric-powder',
    slug: 'turmeric-powder',
    nameEn: 'Turmeric Powder',
    nameHi: 'हल्दी पाउडर',
    category: 'powdered',
    shortDescriptionEn:
      'Golden ground turmeric for everyday dals, curries, pickles, and bulk food processing.',
    shortDescriptionHi:
      'रोज़ाना की दाल, सब्ज़ी, अचार और थोक खाद्य उपयोग के लिए सुनहरी हल्दी पाउडर।',
    imagePath: BRAND_CONFIG.media.packTurmeric,
    imageAlt: {
      en: 'Illustrative Mishra Spices Turmeric Powder matte forest green and gold pouch mockup',
      hi: 'मिश्रा मसाले हल्दी पाउडर पैकेट मॉकअप (सांकेतिक पैकेजिंग)',
    },
    spiceTone: '#C99A38',
    pricePerKg: 340,
    priceLabel: { en: '₹340/kg', hi: '₹340/किग्रा' },
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: true,
    hasPublishedRate: true,
    isMockupPack: true,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-red-chilli-powder',
    slug: 'red-chilli-powder',
    nameEn: 'Red Chilli Powder',
    nameHi: 'लाल मिर्च पाउडर',
    category: 'powdered',
    shortDescriptionEn:
      'Vibrant ground red chilli supplying consistent colour and warmth for home cooking, hotels, and pickle makers.',
    shortDescriptionHi:
      'घरेलू रसोई, होटल और अचार निर्माताओं के लिए संतुलित रंग व तीखेपन वाली लाल मिर्च पाउडर।',
    imagePath: BRAND_CONFIG.media.packRedChilli,
    imageAlt: {
      en: 'Illustrative Mishra Spices Red Chilli Powder forest green and spice maroon pouch mockup',
      hi: 'मिश्रा मसाले लाल मिर्च पाउडर पैकेट मॉकअप (सांकेतिक पैकेजिंग)',
    },
    spiceTone: '#8C2A24',
    pricePerKg: 340,
    priceLabel: { en: '₹340/kg', hi: '₹340/किग्रा' },
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: true,
    hasPublishedRate: true,
    isMockupPack: true,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-cumin-powder',
    slug: 'cumin-powder',
    nameEn: 'Cumin Powder',
    nameHi: 'जीरा पाउडर',
    category: 'powdered',
    shortDescriptionEn:
      'Aromatic ground cumin for raita, chaat blends, curries, beverages, and catering batches.',
    shortDescriptionHi:
      'रायता, चाट, करी, पेय और कैटरिंग उपयोग के लिए सुगंधित जीरा पाउडर।',
    imagePath: BRAND_CONFIG.media.packCuminPowder,
    imageAlt: {
      en: 'Illustrative Mishra Spices Cumin Powder matte maroon and gold stand-up pouch mockup',
      hi: 'मिश्रा मसाले जीरा पाउडर पैकेट मॉकअप (सांकेतिक पैकेजिंग)',
    },
    spiceTone: '#7D6A4A',
    pricePerKg: 600,
    priceLabel: { en: '₹600/kg', hi: '₹600/किग्रा' },
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: true,
    hasPublishedRate: true,
    isMockupPack: true,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-garam-masala',
    slug: 'garam-masala',
    nameEn: 'Garam Masala',
    nameHi: 'गरम मसाला',
    category: 'blended',
    shortDescriptionEn:
      'Warming traditional finishing blend crafted for north Indian curries, dals, biryanis, and bulk catering.',
    shortDescriptionHi:
      'सब्ज़ी, दाल, बिरयानी और कैटरिंग के लिए सुगंधित पारंपरिक गरम मसाला।',
    imagePath: BRAND_CONFIG.media.packGaramMasala,
    imageAlt: {
      en: 'Illustrative Mishra Spices Garam Masala heritage maroon and gold box carton mockup',
      hi: 'मिश्रा मसाले गरम मसाला बॉक्स मॉकअप (सांकेतिक पैकेजिंग)',
    },
    spiceTone: '#6A1B1F',
    pricePerKg: 1000,
    priceLabel: { en: '₹1,000/kg', hi: '₹1,000/किग्रा' },
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: true,
    hasPublishedRate: true,
    isMockupPack: true,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-black-pepper',
    slug: 'black-pepper',
    nameEn: 'Black Pepper',
    nameHi: 'काली मिर्च',
    category: 'whole',
    shortDescriptionEn:
      'Whole black peppercorns delivering crisp warmth for tempering, soups, masala blends, and trade supply.',
    shortDescriptionHi:
      'तड़का, सूप, मसाला मिश्रण और थोक व्यापार के लिए साबुत काली मिर्च।',
    imagePath: BRAND_CONFIG.media.packBlackPepper,
    imageAlt: {
      en: 'Illustrative Mishra Spices Black Pepper matte forest green and gold stand-up pouch mockup',
      hi: 'मिश्रा मसाले काली मिर्च पैकेट मॉकअप (सांकेतिक पैकेजिंग)',
    },
    spiceTone: '#34302D',
    pricePerKg: 1000,
    priceLabel: { en: '₹1,000/kg', hi: '₹1,000/किग्रा' },
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: true,
    hasPublishedRate: true,
    isMockupPack: true,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-black-pepper-powder',
    slug: 'black-pepper-powder',
    nameEn: 'Black Pepper Powder',
    nameHi: 'काली मिर्च पाउडर',
    category: 'powdered',
    shortDescriptionEn:
      'Freshly milled sharp black pepper powder for seasoning, snacks, marinades, and restaurant prep.',
    shortDescriptionHi:
      'सीज़निंग, स्नैक्स, मैरिनेड और रेस्तरां उपयोग के लिए पिसी काली मिर्च।',
    imagePath: BRAND_CONFIG.media.packBlackPepperPowder,
    imageAlt: {
      en: 'Illustrative Mishra Spices Black Pepper Powder matte maroon retail spice box mockup',
      hi: 'मिश्रा मसाले काली मिर्च पाउडर पैक मॉकअप (सांकेतिक पैकेजिंग)',
    },
    spiceTone: '#3E3A36',
    pricePerKg: 1200,
    priceLabel: { en: '₹1,200/kg', hi: '₹1,200/किग्रा' },
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: true,
    hasPublishedRate: true,
    isMockupPack: true,
    displayStatus: 'active',
    isPlaceholder: false,
  },

  // ---- REMAINING 23 CATALOGUE ITEMS (PRICE ON REQUEST) ----
  {
    id: 'ms-cumin-seeds',
    slug: 'cumin-seeds',
    nameEn: 'Cumin Seeds',
    nameHi: 'साबुत जीरा',
    category: 'whole',
    shortDescriptionEn:
      'Fragrant dried cumin seeds for daily tadka, jeera rice, roasted masalas, and bulk supply.',
    shortDescriptionHi:
      'रोज़ाना के तड़के, जीरा राइस और भुने मसालों के लिए खुशबूदार साबुत जीरा।',
    imagePath: BRAND_CONFIG.media.wholeSpices,
    imageAlt: {
      en: 'Illustrative photo of whole cumin seeds with assorted whole spices',
      hi: 'अन्य खड़े मसालों के साथ साबुत जीरा (सांकेतिक चित्र)',
    },
    spiceTone: '#7D6A4A',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-chilli-flakes',
    slug: 'chilli-flakes',
    nameEn: 'Chilli Flakes',
    nameHi: 'चिली फ्लेक्स',
    category: 'powdered',
    shortDescriptionEn:
      'Crushed dried red chilli flakes ideal for snacks, fast food, cafés, pizzas, and table seasoning.',
    shortDescriptionHi:
      'स्नैक्स, फ़ास्ट फ़ूड, कैफ़े और टेबल सीज़निंग के लिए कुटी हुई लाल मिर्च (चिली फ्लेक्स)।',
    imagePath: BRAND_CONFIG.media.hero,
    imageAlt: {
      en: 'Illustrative photo of dried red chillies and ground crimson spice',
      hi: 'सूखी लाल मिर्च और क्रश्ड मसाले (सांकेतिक चित्र)',
    },
    spiceTone: '#9C2D27',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-fennel-seeds',
    slug: 'fennel-seeds',
    nameEn: 'Fennel Seeds',
    nameHi: 'सौंफ',
    category: 'whole',
    shortDescriptionEn:
      'Sweet aromatic whole fennel seeds for pickles, namkeen, curries, teas, and mouth fresheners.',
    shortDescriptionHi:
      'अचार, नमकीन, सब्ज़ी, चाय और मुखवास के लिए मीठी खुशबूदार सौंफ।',
    imagePath: BRAND_CONFIG.media.wholeSpices,
    imageAlt: {
      en: 'Illustrative photo of whole aromatic spice seeds in bowls',
      hi: 'कटोरों में साबुत सुगंधित बीज (सांकेतिक चित्र)',
    },
    spiceTone: '#6D7B4A',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-fenugreek-seeds',
    slug: 'fenugreek-seeds',
    nameEn: 'Fenugreek Seeds',
    nameHi: 'मेथी दाना',
    category: 'whole',
    shortDescriptionEn:
      'Essential whole fenugreek seeds widely used in pickles, south Indian tempering, and seasonal sabzis.',
    shortDescriptionHi:
      'अचार, तड़के और पारंपरिक सब्ज़ियों के लिए उपयोगी साबुत मेथी दाना।',
    imagePath: BRAND_CONFIG.media.wholeSpices,
    imageAlt: {
      en: 'Illustrative photo of whole fenugreek seeds and dry spices',
      hi: 'खड़े मसालों के साथ मेथी दाना (सांकेतिक चित्र)',
    },
    spiceTone: '#A57C34',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-mustard-seeds',
    slug: 'mustard-seeds',
    nameEn: 'Mustard Seeds',
    nameHi: 'सरसों / राई दाना',
    category: 'whole',
    shortDescriptionEn:
      'Crisp whole mustard seeds for south Indian tadka, achar (pickle) manufacturing, and everyday curries.',
    shortDescriptionHi:
      'तड़के, अचार निर्माण और रोज़मर्रा के व्यंजनों के लिए साबुत सरसों के दाने।',
    imagePath: BRAND_CONFIG.media.wholeSpices,
    imageAlt: {
      en: 'Illustrative photo of whole seeds arranged for tempering',
      hi: 'तड़के के लिए साबुत दाने (सांकेतिक चित्र)',
    },
    spiceTone: '#5C4630',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-carom-seeds',
    slug: 'carom-seeds-ajwain',
    nameEn: 'Carom Seeds (Ajwain)',
    nameHi: 'अजवाइन',
    category: 'whole',
    shortDescriptionEn:
      'Sharp, fragrant ajwain seeds for parathas, namkeen, pakoras, pickles, and bakery mixes.',
    shortDescriptionHi:
      'पराठे, नमकीन, पकोड़े, अचार और बेकरी के लिए सुगंधित अजवाइन।',
    imagePath: BRAND_CONFIG.media.wholeSpices,
    imageAlt: {
      en: 'Illustrative photo of aromatic whole spice seeds',
      hi: 'सुगंधित खड़े मसाले व अजवाइन (सांकेतिक चित्र)',
    },
    spiceTone: '#8C7452',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-cloves',
    slug: 'cloves',
    nameEn: 'Cloves',
    nameHi: 'लौंग',
    category: 'whole',
    shortDescriptionEn:
      'Aromatic dried whole cloves essential for pulao, biryani, garam masala, and festive spice mixes.',
    shortDescriptionHi:
      'पुलाव, बिरयानी, गरम मसाला और पारंपरिक मिश्रणों के लिए सुगंधित लौंग।',
    imagePath: BRAND_CONFIG.media.heroWholeAromatics,
    imageAlt: {
      en: 'Illustrative photo of whole cloves beside cinnamon bark and star anise',
      hi: 'दालचीनी और चक्रफूल के साथ साबुत लौंग (सांकेतिक चित्र)',
    },
    spiceTone: '#4B2D24',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-green-cardamom',
    slug: 'green-cardamom',
    nameEn: 'Green Cardamom',
    nameHi: 'हरी इलायची',
    category: 'whole',
    shortDescriptionEn:
      'Sweet floral green cardamom pods suited for masala chai, desserts, biryani, and premium blends.',
    shortDescriptionHi:
      'मसाला चाय, मिठाइयों, बिरयानी और प्रीमियम मिश्रणों के लिए मीठी हरी इलायची।',
    imagePath: BRAND_CONFIG.media.heroWholeAromatics,
    imageAlt: {
      en: 'Illustrative photo of plump whole green cardamom pods in natural sunlight',
      hi: 'प्राकृतिक रोशनी में साबुत हरी इलायची (सांकेतिक चित्र)',
    },
    spiceTone: '#4E6241',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-black-cardamom',
    slug: 'black-cardamom',
    nameEn: 'Black Cardamom',
    nameHi: 'बड़ी इलायची',
    category: 'whole',
    shortDescriptionEn:
      'Smoky, bold whole black cardamom pods for rich gravies, biryanis, stews, and whole garam masala.',
    shortDescriptionHi:
      'गाढ़ी ग्रेवी, बिरयानी और खड़े गरम मसाले के लिए सुगंधित बड़ी इलायची।',
    imagePath: BRAND_CONFIG.media.wholeSpices,
    imageAlt: {
      en: 'Illustrative photo of dark whole aromatic pods in antique bowl',
      hi: 'कटोरे में साबुत खड़े मसाले व बड़ी इलायची (सांकेतिक चित्र)',
    },
    spiceTone: '#3F322A',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-cinnamon',
    slug: 'cinnamon',
    nameEn: 'Cinnamon',
    nameHi: 'दालचीनी',
    category: 'whole',
    shortDescriptionEn:
      'Fragrant rolled cinnamon bark ideal for curries, rice dishes, chai blends, and confectionery.',
    shortDescriptionHi:
      'करी, पुलाव, चाय मिश्रण और मिठाइयों के लिए सुगंधित दालचीनी की छाल।',
    imagePath: BRAND_CONFIG.media.heroWholeAromatics,
    imageAlt: {
      en: 'Illustrative photo of rolled cinnamon bark sticks on stone table',
      hi: 'पत्थर की मेज़ पर दालचीनी की छाल (सांकेतिक चित्र)',
    },
    spiceTone: '#7B462B',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-bay-leaves',
    slug: 'bay-leaves',
    nameEn: 'Bay Leaves',
    nameHi: 'तेजपत्ता',
    category: 'whole',
    shortDescriptionEn:
      'Dried aromatic Indian bay leaves for slow-simmered dals, pulao, curries, and catering kitchens.',
    shortDescriptionHi:
      'दाल, पुलाव, सब्ज़ी और कैटरिंग के लिए सुगंधित सूखा तेजपत्ता।',
    imagePath: BRAND_CONFIG.media.heroMasalaBlend,
    imageAlt: {
      en: 'Illustrative photo of dried bay leaves beside brass mortar and pestle',
      hi: 'खलबत्ते के पास सूखे तेजपत्ते (सांकेतिक चित्र)',
    },
    spiceTone: '#5A6345',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-dry-ginger-powder',
    slug: 'dry-ginger-powder',
    nameEn: 'Dry Ginger Powder',
    nameHi: 'सोंठ पाउडर',
    category: 'powdered',
    shortDescriptionEn:
      'Finely ground dry ginger powder for masala blends, chutneys, bakery items, and warm beverages.',
    shortDescriptionHi:
      'मसाला मिश्रण, चटनी, बेकरी और गर्म पेय के लिए बारीक सोंठ पाउडर।',
    imagePath: BRAND_CONFIG.media.powderedSpices,
    imageAlt: {
      en: 'Illustrative photo of finely milled pale golden spice powder',
      hi: 'बारीक पिसा सोंठ पाउडर (सांकेतिक चित्र)',
    },
    spiceTone: '#B59B6B',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-asafoetida-hing',
    slug: 'asafoetida-hing',
    nameEn: 'Asafoetida (Hing)',
    nameHi: 'हींग',
    category: 'powdered',
    shortDescriptionEn:
      'Pungent classic hing for everyday dal tadka, pickles, papad, namkeen, and savoury snacks.',
    shortDescriptionHi:
      'दाल तड़का, अचार, पापड़ और नमकीन में खास खुशबू के लिए हींग।',
    imagePath: BRAND_CONFIG.media.powderedSpices,
    imageAlt: {
      en: 'Illustrative photo of traditional Indian spice powders in ceramic bowls',
      hi: 'सिरेमिक कटोरों में भारतीय मसाले व हींग (सांकेतिक चित्र)',
    },
    spiceTone: '#B0852A',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-curry-powder',
    slug: 'curry-powder',
    nameEn: 'Curry Powder',
    nameHi: 'करी पाउडर',
    category: 'blended',
    shortDescriptionEn:
      'All-purpose aromatic curry blend prepared for versatile home curries, hotels, and food processors.',
    shortDescriptionHi:
      'विविध करी, होटल और फूड प्रोसेसिंग के लिए संतुलित करी पाउडर।',
    imagePath: BRAND_CONFIG.media.blendedMasalas,
    imageAlt: {
      en: 'Illustrative photo of golden curry powder in dark stoneware bowl',
      hi: 'गहरे कटोरे में सुनहरा करी पाउडर (सांकेतिक चित्र)',
    },
    spiceTone: '#B5892D',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-biryani-masala',
    slug: 'biryani-masala',
    nameEn: 'Biryani Masala',
    nameHi: 'बिरयानी मसाला',
    category: 'blended',
    shortDescriptionEn:
      'Fragrant layered rice blend suited for dum biryani, pulao, restaurants, and bulk catering.',
    shortDescriptionHi:
      'दम बिरयानी, पुलाव, रेस्तरां और कैटरिंग के लिए सुगंधित बिरयानी मसाला।',
    imagePath: BRAND_CONFIG.media.packBiryaniMasala,
    imageAlt: {
      en: 'Illustrative Mishra Spices Biryani Masala matte maroon and gold carton mockup',
      hi: 'मिश्रा मसाले बिरयानी मसाला पैक मॉकअप (सांकेतिक पैकेजिंग)',
    },
    spiceTone: '#7B3F22',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: true,
    hasPublishedRate: false,
    isMockupPack: true,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-chicken-masala',
    slug: 'chicken-masala',
    nameEn: 'Chicken Masala',
    nameHi: 'चिकन मसाला',
    category: 'blended',
    shortDescriptionEn:
      'Balanced savoury spice blend tailored for homestyle and restaurant-style chicken curries.',
    shortDescriptionHi:
      'घरेलू व रेस्तरां शैली की चिकन करी के लिए संतुलित चिकन मसाला।',
    imagePath: BRAND_CONFIG.media.blendedMasalas,
    imageAlt: {
      en: 'Illustrative photo of blended masala powder in matte bowl',
      hi: 'कटोरे में सुगंधित चिकन मसाला मिश्रण (सांकेतिक चित्र)',
    },
    spiceTone: '#8C3526',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-meat-masala',
    slug: 'meat-masala',
    nameEn: 'Meat Masala',
    nameHi: 'मीट मसाला',
    category: 'blended',
    shortDescriptionEn:
      'Robust, warming blend crafted for slow-cooked rich gravies and traditional restaurant dishes.',
    shortDescriptionHi:
      'धीमी आंच की गाढ़ी ग्रेवी और पारंपरिक व्यंजनों के लिए गहरा मीट मसाला।',
    imagePath: BRAND_CONFIG.media.heroMasalaBlend,
    imageAlt: {
      en: 'Illustrative photo of robust dark blended spice mix beside mortar',
      hi: 'खलबत्ते के साथ गहरा मीट मसाला मिश्रण (सांकेतिक चित्र)',
    },
    spiceTone: '#641F2B',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-pav-bhaji-masala',
    slug: 'pav-bhaji-masala',
    nameEn: 'Pav Bhaji Masala',
    nameHi: 'पाव भाजी मसाला',
    category: 'blended',
    shortDescriptionEn:
      'Tangy, aromatic street-style blend perfect for bhaji, tawa pulao, cafés, and catering stalls.',
    shortDescriptionHi:
      'भाजी, तवा पुलाव, कैफ़े और कैटरिंग के लिए चटपटा पाव भाजी मसाला।',
    imagePath: BRAND_CONFIG.media.blendedMasalas,
    imageAlt: {
      en: 'Illustrative photo of warm spiced masala blend in stoneware bowls',
      hi: 'मिट्टी के कटोरों में पाव भाजी मसाला (सांकेतिक चित्र)',
    },
    spiceTone: '#A54E2A',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-chaat-masala',
    slug: 'chaat-masala',
    nameEn: 'Chaat Masala',
    nameHi: 'चाट मसाला',
    category: 'blended',
    shortDescriptionEn:
      'Zesty finishing sprinkle designed for salads, fruits, snacks, namkeen makers, and street foods.',
    shortDescriptionHi:
      'सलाद, फल, स्नैक्स और नमकीन निर्माताओं के लिए चटपटा चाट मसाला।',
    imagePath: BRAND_CONFIG.media.blendedMasalas,
    imageAlt: {
      en: 'Illustrative photo of tangy chaat masala spice blend',
      hi: 'चटपटा चाट मसाला मिश्रण (सांकेतिक चित्र)',
    },
    spiceTone: '#9C8250',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-sambar-masala',
    slug: 'sambar-masala',
    nameEn: 'Sambar Masala',
    nameHi: 'सांभर मसाला',
    category: 'blended',
    shortDescriptionEn:
      'Classic south Indian spice blend balanced for everyday lentil sambar, rasam variations, and hotels.',
    shortDescriptionHi:
      'दाल सांभर और दक्षिण भारतीय व्यंजनों के लिए संतुलित सांभर मसाला।',
    imagePath: BRAND_CONFIG.media.blendedMasalas,
    imageAlt: {
      en: 'Illustrative photo of aromatic sambar masala with whole spices',
      hi: 'खड़े मसालों के साथ सांभर मसाला (सांकेतिक चित्र)',
    },
    spiceTone: '#9E6128',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-kitchen-king',
    slug: 'kitchen-king-masala',
    nameEn: 'Kitchen King Masala',
    nameHi: 'किचन किंग मसाला',
    category: 'blended',
    shortDescriptionEn:
      'Versatile everyday blend crafted for paneer dishes, mixed vegetables, and commercial food prep.',
    shortDescriptionHi:
      'पनीर, मिक्स वेज और व्यावसायिक रसोई के लिए बहुउपयोगी किचन किंग मसाला।',
    imagePath: BRAND_CONFIG.media.blendedMasalas,
    imageAlt: {
      en: 'Illustrative photo of traditional kitchen king masala blend',
      hi: 'पारंपरिक किचन किंग मसाला (सांकेतिक चित्र)',
    },
    spiceTone: '#A5752A',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-coriander-seeds',
    slug: 'coriander-seeds',
    nameEn: 'Coriander Seeds',
    nameHi: 'साबुत धनिया',
    category: 'whole',
    shortDescriptionEn:
      'Whole dried coriander seeds for grinding, tempering, pickle makers, and masala blending.',
    shortDescriptionHi:
      'पिसाई, तड़के, अचार और मसाला मिश्रण के लिए साबुत धनिया के बीज।',
    imagePath: BRAND_CONFIG.media.wholeSpices,
    imageAlt: {
      en: 'Illustrative photo of whole coriander seeds alongside dry spices',
      hi: 'अन्य मसालों के साथ साबुत धनिया (सांकेतिक चित्र)',
    },
    spiceTone: '#A0864B',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
  {
    id: 'ms-black-cumin-shahi-jeera',
    slug: 'black-cumin-shahi-jeera',
    nameEn: 'Black Cumin (Shahi Jeera)',
    nameHi: 'शाही जीरा',
    category: 'whole',
    shortDescriptionEn:
      'Delicate, earthy shahi jeera valued for biryanis, pulao, rich kormas, and specialty spice blends.',
    shortDescriptionHi:
      'बिरयानी, पुलाव, कोरमा और खास मसाला मिश्रणों के लिए सुगंधित शाही जीरा।',
    imagePath: BRAND_CONFIG.media.wholeSpices,
    imageAlt: {
      en: 'Illustrative photo of dark whole aromatic seeds including shahi jeera',
      hi: 'सुगंधित खड़े बीजों के साथ शाही जीरा (सांकेतिक चित्र)',
    },
    spiceTone: '#453B33',
    pricePerKg: null,
    priceLabel: PRICE_ON_REQUEST,
    moq: STANDARD_MOQ,
    supplyNote: STANDARD_SUPPLY,
    featured: false,
    hasPublishedRate: false,
    displayStatus: 'active',
    isPlaceholder: false,
  },
];
