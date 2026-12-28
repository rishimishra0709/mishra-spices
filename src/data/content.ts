import type { BilingualText } from './brand';

export interface ProcessStep {
  number: string;
  title: BilingualText;
  description: BilingualText;
}

export interface PurityPillar {
  title: BilingualText;
  description: BilingualText;
}

export interface RecipeItem {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  spicesUsed: BilingualText;
  prepNote: BilingualText;
  featured: boolean;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const PURITY_PILLARS: PurityPillar[] = [
  {
    title: { en: 'Careful Selection', hi: 'सावधानीपूर्वक चयन' },
    description: {
      en: 'Whole spices are chosen with attention to natural aroma, colour, and texture before entering processing.',
      hi: 'प्रोसेसिंग से पहले प्राकृतिक सुगंध, रंग और बनावट को ध्यान में रखते हुए खड़े मसालों का चयन किया जाता है।',
    },
  },
  {
    title: { en: 'Hygienic Handling', hi: 'स्वच्छ रखरखाव' },
    description: {
      en: 'Cleaning, grading, and grinding stages are planned around clean food-handling practices and neat storage.',
      hi: 'सफाई, ग्रेडिंग और पिसाई के प्रत्येक चरण में स्वच्छ खाद्य रखरखाव और सुरक्षित भंडारण का ध्यान रखा जाता है।',
    },
  },
  {
    title: { en: 'Honest Labelling', hi: 'ईमानदार जानकारी' },
    description: {
      en: 'No exaggerated claims, invented scores, or fabricated badges—only clear product details you can verify with us.',
      hi: 'कोई बढ़ा-चढ़ाकर किया गया दावा या बनावटी बैज नहीं—केवल स्पष्ट और विश्वसनीय उत्पाद जानकारी।',
    },
  },
  {
    title: { en: 'Direct Enquiry', hi: 'सीधा संवाद' },
    description: {
      en: 'Reach our team directly on WhatsApp for pack sizes, availability, wholesale enquiries, and product questions.',
      hi: 'पैक साइज़, उपलब्धता, थोक पूछताछ और उत्पाद जानकारी के लिए सीधे व्हाट्सएप पर हमसे बात करें।',
    },
  },
];

export const MANUFACTURING_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: { en: 'Sourcing & Inspection', hi: 'स्रोत एवं जांच' },
    description: {
      en: 'Raw whole spices are inspected visually for cleanliness, dryness, and natural fragrance before acceptance.',
      hi: 'कच्चे खड़े मसालों को स्वीकार करने से पहले उनकी सफाई, सूखेपन और प्राकृतिक खुशबू की जांच की जाती है।',
    },
  },
  {
    number: '02',
    title: { en: 'Cleaning & Sorting', hi: 'सफाई एवं छंटाई' },
    description: {
      en: 'Stems, dust, and unwanted particles are carefully separated so only uniform whole spice lots move ahead.',
      hi: 'डंठल, धूल और अवांछित कणों को सावधानी से अलग कर केवल एक समान व साफ दाने आगे बढ़ाए जाते हैं।',
    },
  },
  {
    number: '03',
    title: { en: 'Controlled Grinding', hi: 'नियंत्रित पिसाई' },
    description: {
      en: 'Powdered spices and blended masalas are milled carefully to help preserve natural character and balanced texture.',
      hi: 'प्राकृतिक गुण और संतुलित बनावट बनाए रखने के लिए पिसे व ब्लेंडेड मसालों की नियंत्रित पिसाई की जाती है।',
    },
  },
  {
    number: '04',
    title: { en: 'Blending & Aroma Check', hi: 'मिश्रण एवं सुगंध परख' },
    description: {
      en: 'Traditional spice blends follow measured proportions so everyday curries taste consistent across batches.',
      hi: 'पारंपरिक मसाला मिश्रण संतुलित अनुपात में तैयार होते हैं ताकि हर बैच में एक जैसा स्वाद मिले।',
    },
  },
  {
    number: '05',
    title: { en: 'Clean Packaging', hi: 'स्वच्छ पैकेजिंग' },
    description: {
      en: 'Finished spices are packed neatly in sealed pouches suited for home kitchens, retailers, and bulk buyers.',
      hi: 'तैयार मसालों को घरेलू रसोई, खुदरा विक्रेताओं और थोक खरीदारों के लिए उपयुक्त सीलबंद पैक में भरा जाता है।',
    },
  },
];

export const WHY_CHOOSE_ITEMS: ProcessStep[] = [
  {
    number: '01',
    title: { en: 'Authentic Indian Flavour Profiles', hi: 'असली भारतीय स्वाद' },
    description: {
      en: 'Focused on everyday staples—haldi, mirch, dhaniya, jeera, and classic masalas—tailored for real Indian cooking.',
      hi: 'हल्दी, मिर्च, धनिया, जीरा और पारंपरिक मसालों की ऐसी रेंज जो असली भारतीय खाना पकाने के लिए बनी है।',
    },
  },
  {
    number: '02',
    title: { en: 'Clarity Over Clutter', hi: 'साफ़ और पारदर्शी सोच' },
    description: {
      en: 'We present straightforward ingredient and pack information without fake reviews, inflated ratings, or noisy claims.',
      hi: 'हम बिना किसी झूठी समीक्षा या बढ़ा-चढ़ाकर किए गए दावों के, सीधी और स्पष्ट जानकारी देते हैं।',
    },
  },
  {
    number: '03',
    title: { en: 'Home & Trade Enquiries Welcome', hi: 'घरेलू व व्यापारिक पूछताछ' },
    description: {
      en: 'Whether you cook for one family or stock a local store, our WhatsApp enquiry desk connects you quickly.',
      hi: 'चाहे परिवार के लिए मसाले चाहिए या दुकान के लिए थोक माल, हमारा व्हाट्सएप संपर्क तुरंत उपलब्ध है।',
    },
  },
  {
    number: '04',
    title: { en: 'Built for Pan-India Kitchens', hi: 'संपूर्ण भारत की रसोई के लिए' },
    description: {
      en: 'Bilingual information in English and Hindi helps families across India understand and choose confidently.',
      hi: 'अंग्रेज़ी और हिंदी दोनों भाषाओं में जानकारी होने से देश भर के परिवार भरोसे के साथ सही चुनाव कर सकते हैं।',
    },
  },
];

export const RECIPES: RecipeItem[] = [
  {
    id: 'dal-tadka',
    title: { en: 'Homestyle Dal Tadka', hi: 'घर जैसा दाल तड़का' },
    subtitle: { en: 'Everyday comfort', hi: 'रोज़मर्रा का स्वाद' },
    description: {
      en: 'Simmer yellow lentils with a pinch of Turmeric Powder, then finish with hot ghee tempered with Whole Cumin and Red Chilli Powder.',
      hi: 'पीली दाल को चुटकी भर हल्दी के साथ उबालें और अंत में घी में साबुत जीरा व लाल मिर्च पाउडर का सुगंधित तड़का लगाएँ।',
    },
    spicesUsed: {
      en: 'Turmeric Powder · Whole Cumin · Red Chilli Powder',
      hi: 'हल्दी पाउडर · साबुत जीरा · लाल मिर्च पाउडर',
    },
    prepNote: { en: 'Serving idea for lunch or dinner', hi: 'दोपहर या रात के भोजन के लिए' },
    featured: true,
  },
  {
    id: 'seasonal-sabzi',
    title: { en: 'Aloo Gobhi Home Style', hi: 'सौंधी आलू गोभी' },
    subtitle: { en: 'Dry skillet dish', hi: 'सूखी सब्ज़ी' },
    description: {
      en: 'Cook cauliflower and potatoes gently with Coriander Powder, Turmeric, and a finishing spoon of Garam Masala for warm aroma.',
      hi: 'फूलगोभी और आलू को धनिया पाउडर, हल्दी और अंत में थोड़ा गरम मसाला डालकर धीमी आंच पर पकाएँ।',
    },
    spicesUsed: {
      en: 'Coriander Powder · Sabzi Masala · Garam Masala',
      hi: 'धनिया पाउडर · सब्ज़ी मसाला · गरम मसाला',
    },
    prepNote: { en: 'Pairs well with fresh phulka or paratha', hi: 'गरमागरम फुल्के या पराठे के साथ स्वादिष्ट' },
    featured: false,
  },
  {
    id: 'masala-chai',
    title: { en: 'Aromatic Cardamom Chai', hi: 'इलायची वाली कड़क चाय' },
    subtitle: { en: 'Morning ritual', hi: 'सुबह की चाय' },
    description: {
      en: 'Lightly crush Green Cardamom pods with a hint of Black Pepper and simmer briefly with tea leaves, milk, and water.',
      hi: 'हरी इलायची और चुटकी भर काली मिर्च को हल्का कूटकर चायपत्ती, पानी और दूध के साथ उबालें।',
    },
    spicesUsed: {
      en: 'Green Cardamom · Black Pepper',
      hi: 'हरी इलायची · काली मिर्च',
    },
    prepNote: { en: 'Warming evening beverage', hi: 'शाम की थकान मिटाने वाला पेय' },
    featured: false,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-order',
    question: {
      en: 'Can I buy Mishra Spices directly from this website right now?',
      hi: 'क्या मैं अभी इस वेबसाइट से सीधे मिश्रा मसाले खरीद सकता/सकती हूँ?',
    },
    answer: {
      en: 'This Stage 1 website is our brand showcase and enquiry portal. Online checkout is not enabled yet. You can click any Enquire on WhatsApp button to ask about availability, pack sizes, and ordering.',
      hi: 'यह वेबसाइट अभी हमारे ब्रांड परिचय और पूछताछ के लिए है। ऑनलाइन चेकआउट अभी शुरू नहीं हुआ है। उपलब्धता, पैक साइज़ और ऑर्डर की जानकारी के लिए आप किसी भी व्हाट्सएप बटन से सीधे संपर्क कर सकते हैं।',
    },
  },
  {
    id: 'faq-categories',
    question: {
      en: 'Which spice categories does Mishra Spices offer?',
      hi: 'मिश्रा मसाले किन-किन श्रेणियों के मसाले उपलब्ध कराता है?',
    },
    answer: {
      en: 'Our showcase highlights three core categories: Whole Spices (खड़े मसाले), Powdered Spices (पिसे मसाले), and Blended Masalas (ब्लेंडेड मसाले). Sample products shown on the site will be updated as our confirmed range is finalized.',
      hi: 'हमारी रेंज तीन मुख्य श्रेणियों में है: खड़े मसाले, पिसे मसाले और ब्लेंडेड मसाले। वेबसाइट पर दिखाए गए नमूना उत्पाद अंतिम सूची की पुष्टि होते ही अपडेट किए जाएंगे।',
    },
  },
  {
    id: 'faq-bulk',
    question: {
      en: 'Do you accept retail, distributor, or bulk enquiries?',
      hi: 'क्या आप खुदरा, डिस्ट्रीब्यूटर या थोक पूछताछ स्वीकार करते हैं?',
    },
    answer: {
      en: 'Yes. Retailers, distributors, and catering buyers are welcome to reach out via WhatsApp or the Contact page with their city and approximate quantity requirement.',
      hi: 'जी हाँ। खुदरा विक्रेता, डिस्ट्रीब्यूटर और कैटरिंग खरीदार अपने शहर और आवश्यकता की जानकारी के साथ व्हाट्सएप या संपर्क पेज के ज़रिए पूछताछ कर सकते हैं।',
    },
  },
  {
    id: 'faq-placeholders',
    question: {
      en: 'Why do pack sizes and contact numbers say placeholder?',
      hi: 'कुछ पैक साइज़ और संपर्क नंबर पर प्लेसहोल्डर क्यों लिखा है?',
    },
    answer: {
      en: 'To remain completely honest and accurate, we never publish invented prices, certifications, reviews, or phone numbers. Placeholder labels mark details waiting for final confirmation from the Mishra Spices team.',
      hi: 'पूरी ईमानदारी और सटीकता बनाए रखने के लिए हम कोई भी काल्पनिक मूल्य, प्रमाणपत्र, समीक्षा या नंबर नहीं दिखाते। प्लेसहोल्डर उन जानकारियों को चिह्नित करते हैं जिनकी आधिकारिक पुष्टि अभी बाकी है।',
    },
  },
  {
    id: 'faq-storage',
    question: {
      en: 'How should whole and ground spices be stored at home?',
      hi: 'घर पर खड़े और पिसे मसालों को कैसे संग्रहित करना चाहिए?',
    },
    answer: {
      en: 'Keep spices in clean, airtight containers away from direct sunlight, moisture, and stove heat, and always use a dry spoon to preserve natural aroma.',
      hi: 'मसालों को सीधी धूप, नमी और चूल्हे की गर्मी से दूर, सूखे एयरटाइट डिब्बों में रखें और निकालते समय हमेशा सूखे चम्मच का उपयोग करें।',
    },
  },
  {
    id: 'faq-language',
    question: {
      en: 'Can I browse the website and enquire in Hindi?',
      hi: 'क्या मैं वेबसाइट को हिंदी में देखकर हिंदी में ही पूछताछ कर सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes. Use the EN / हिन्दी toggle to switch page text between English and Hindi. WhatsApp enquiry messages also adapt to your selected language.',
      hi: 'जी हाँ। EN / हिन्दी बटन से आप वेबसाइट की भाषा बदल सकते हैं। व्हाट्सएप पर भेजे जाने वाले पूछताछ संदेश भी आपकी चुनी हुई भाषा में तैयार होते हैं।',
    },
  },
];
