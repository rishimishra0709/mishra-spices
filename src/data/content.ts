import { BRAND_CONFIG, type BilingualText } from './brand';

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
  cookTime: BilingualText;
  regionTag: BilingualText;
  imagePath: string;
  imageAlt: BilingualText;
  steps: { en: string[]; hi: string[] };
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
    id: 'shahi-paneer',
    title: { en: 'Royal Shahi Paneer', hi: 'शाही पनीर' },
    subtitle: { en: 'North Indian classic', hi: 'उत्तर भारतीय व्यंजन' },
    description: {
      en: 'Soft paneer cubes simmered in a silky saffron-cashew tomato gravy scented with Garam Masala, Green Cardamom, and Turmeric.',
      hi: 'गरम मसाला, हरी इलायची और हल्दी की सुगंध से सजी मखमली काजू-टमाटर ग्रेवी में पका शाही पनीर।',
    },
    spicesUsed: {
      en: 'Garam Masala · Green Cardamom · Turmeric Powder · Red Chilli Powder',
      hi: 'गरम मसाला · हरी इलायची · हल्दी पाउडर · लाल मिर्च पाउडर',
    },
    prepNote: { en: 'Best with butter naan or jeera rice', hi: 'बटर नान या जीरा राइस के साथ लाजवाब' },
    cookTime: { en: '35 Min', hi: '35 मिनट' },
    regionTag: { en: 'Mughlai', hi: 'मुग़लई' },
    imagePath: BRAND_CONFIG.media.recipeShahiPaneer,
    imageAlt: {
      en: 'North Indian Shahi Paneer in a brass bowl with saffron strands, cream swirl, butter naan, and jeera rice',
      hi: 'पीतल के कटोरे में केसर व क्रीम से सजा शाही पनीर, बटर नान और जीरा राइस',
    },
    steps: {
      en: [
        'Bloom green cardamom, bay leaf, and cloves in warm ghee, then sauté onion, ginger, and cashew paste until fragrant.',
        'Stir in tomato puree, Turmeric Powder, Red Chilli Powder, and Coriander Powder; cook until butter separates gently.',
        'Fold in paneer cubes, fresh cream, and a finishing pinch of Mishra Spices Garam Masala. Serve piping hot.',
      ],
      hi: [
        'गर्म घी में हरी इलायची, तेजपत्ता और लौंग भूनकर प्याज़, अदरक व काजू पेस्ट को खुशबू आने तक पकाएँ।',
        'टमाटर प्यूरी, हल्दी, लाल मिर्च और धनिया पाउडर मिलाकर घी अलग होने तक धीमी आंच पर भूनें।',
        'पनीर के टुकड़े, ताज़ी क्रीम और अंत में मिश्रा मसाले गरम मसाला डालकर गरमागरम परोसें।',
      ],
    },
    featured: true,
  },
  {
    id: 'butter-chicken',
    title: { en: 'Amritsari Butter Chicken Curry', hi: 'अमृतसरी बटर चिकन करी' },
    subtitle: { en: 'Rich & smoky gravy', hi: 'शाही व गाढ़ी ग्रेवी' },
    description: {
      en: 'Tender spiced chicken folded into a velvety butter-tomato masala finished with Chicken Masala, Red Chilli, and Garam Masala.',
      hi: 'चिकन मसाला, लाल मिर्च और गरम मसाला से तैयार मखमली टमाटर-बटर ग्रेवी में पकी स्वादिष्ट चिकन करी।',
    },
    spicesUsed: {
      en: 'Chicken Masala · Red Chilli Powder · Garam Masala · Cumin Powder',
      hi: 'चिकन मसाला · लाल मिर्च पाउडर · गरम मसाला · जीरा पाउडर',
    },
    prepNote: { en: 'Pairs with lachha paratha & basmati rice', hi: 'लच्छा पराठा और बासमती चावल के साथ' },
    cookTime: { en: '50 Min', hi: '50 मिनट' },
    regionTag: { en: 'Punjabi', hi: 'पंजाबी' },
    imagePath: BRAND_CONFIG.media.recipeButterChicken,
    imageAlt: {
      en: 'North Indian Butter Chicken curry in a hammered copper handi beside lachha paratha, basmati rice, and mint chutney',
      hi: 'तांबे की हांडी में बटर चिकन करी, लच्छा पराठा, बासमती चावल और पुदीना चटनी',
    },
    steps: {
      en: [
        'Marinate chicken pieces with yogurt, ginger-garlic paste, Turmeric, Red Chilli Powder, and Chicken Masala for 30 minutes.',
        'Sear lightly in butter, then simmer in slow-cooked tomato-onion gravy with Coriander Powder and Cumin Powder.',
        'Finish with butter, a swirl of cream, and warm Garam Masala; serve beside crisp lachha paratha.',
      ],
      hi: [
        'चिकन को दही, अदरक-लहसुन पेस्ट, हल्दी, लाल मिर्च और चिकन मसाला के साथ 30 मिनट मैरीनेट करें।',
        'मक्खन में हल्का भूनकर धनिया व जीरा पाउडर के साथ टमाटर-प्याज़ की गाढ़ी ग्रेवी में पकाएँ।',
        'अंत में मक्खन, क्रीम और गरम मसाला डालकर लच्छा पराठे के साथ परोसें।',
      ],
    },
    featured: true,
  },
  {
    id: 'dal-tadka',
    title: { en: 'Punjabi Dhaba Dal Tadka', hi: 'पंजाबी ढाबा दाल तड़का' },
    subtitle: { en: 'Everyday comfort', hi: 'रोज़मर्रा का स्वाद' },
    description: {
      en: 'Creamy yellow lentils simmered with Turmeric Powder and topped with sizzling ghee tadka of Whole Cumin, Hing, and Red Chilli.',
      hi: 'हल्दी पाउडर के साथ पकी पीली दाल और घी में साबुत जीरा, हींग व लाल मिर्च का सुगंधित तड़का।',
    },
    spicesUsed: {
      en: 'Turmeric Powder · Cumin Seeds · Asafoetida (Hing) · Red Chilli Powder',
      hi: 'हल्दी पाउडर · साबुत जीरा · हींग · लाल मिर्च पाउडर',
    },
    prepNote: { en: 'Classic lunch or dinner staple', hi: 'दोपहर या रात के भोजन के लिए' },
    cookTime: { en: '30 Min', hi: '30 मिनट' },
    regionTag: { en: 'Dhaba Style', hi: 'ढाबा स्टाइल' },
    imagePath: BRAND_CONFIG.media.recipe,
    imageAlt: {
      en: 'Yellow dal tadka in a bronze handi garnished with roasted cumin and whole red chilli beside flatbread',
      hi: 'पीतल की हांडी में जीरा और साबुत लाल मिर्च तड़के वाली पीली दाल',
    },
    steps: {
      en: [
        'Pressure-cook rinsed toor and moong lentils with water, salt, and Turmeric Powder until smooth.',
        'Heat desi ghee in a tadka pan; crackle Cumin Seeds, Asafoetida (Hing), garlic, and dried red chilli.',
        'Turn off flame, stir in Red Chilli Powder for bright colour, and pour directly over hot dal.',
      ],
      hi: [
        'धोई हुई अरहर और मूंग दाल को नमक और हल्दी पाउडर के साथ नरम होने तक पकाएँ।',
        'तड़का पैन में देसी घी गर्म करें; जीरा, हींग, लहसुन और साबुत लाल मिर्च चटकाएँ।',
        'आंच बंद कर रंग के लिए लाल मिर्च पाउडर मिलाएँ और गरमागरम दाल पर डालें।',
      ],
    },
    featured: true,
  },
  {
    id: 'pav-bhaji',
    title: { en: 'Old Delhi Pav Bhaji', hi: 'पुरानी दिल्ली पाव भाजी' },
    subtitle: { en: 'Street-style favourite', hi: 'स्ट्रीट फूड स्पेशल' },
    description: {
      en: 'Spiced mashed seasonal vegetables slow-roasted on a tawa with Pav Bhaji Masala, Red Chilli Powder, and generous butter.',
      hi: 'मक्खन, पाव भाजी मसाला और लाल मिर्च पाउडर के साथ तवे पर भुनी स्वादिष्ट भाजी और क्रिस्पी पाव।',
    },
    spicesUsed: {
      en: 'Pav Bhaji Masala · Red Chilli Powder · Coriander Powder · Cumin Powder',
      hi: 'पाव भाजी मसाला · लाल मिर्च पाउडर · धनिया पाउडर · जीरा पाउडर',
    },
    prepNote: { en: 'Serve hot with toasted pav & lemon', hi: 'गरम मक्खन पाव और नींबू के साथ' },
    cookTime: { en: '40 Min', hi: '40 मिनट' },
    regionTag: { en: 'Street Food', hi: 'स्ट्रीट फूड' },
    imagePath: BRAND_CONFIG.media.heroGoldenTurmeric,
    imageAlt: {
      en: 'Brass bowls of golden turmeric, red chilli, coriander, and cumin powders used in pav bhaji',
      hi: 'पाव भाजी के लिए पीतल के कटोरों में सुनहरी हल्दी, लाल मिर्च, धनिया और जीरा पाउडर',
    },
    steps: {
      en: [
        'Boil potatoes, peas, carrots, and cauliflower, then mash finely on a hot griddle.',
        'Sauté finely chopped onions, capsicum, and tomatoes in butter with Pav Bhaji Masala and Red Chilli Powder.',
        'Blend mashed vegetables with the spice base, simmer 10 minutes, and serve with butter-toasted pav.',
      ],
      hi: [
        'आलू, मटर, गाजर और फूलगोभी उबालकर अच्छी तरह मैश कर लें।',
        'मक्खन में प्याज़, शिमला मिर्च और टमाटर भूनें; फिर पाव भाजी मसाला और लाल मिर्च डालें।',
        'मैश की हुई सब्ज़ियाँ मिलाकर 10 मिनट धीमी आंच पर पकाएँ और भुने पाव के साथ परोसें।',
      ],
    },
    featured: false,
  },
  {
    id: 'awadhi-biryani',
    title: { en: 'Awadhi Aromatic Biryani', hi: 'अवधी सुगंधित बिरयानी' },
    subtitle: { en: 'Festive dum rice', hi: 'खास उत्सव व्यंजन' },
    description: {
      en: 'Long-grain basmati rice layered with spiced vegetables and whole aromatics—Shahi Jeera, Cloves, Bay Leaves, and Biryani Masala.',
      hi: 'शाही जीरा, लौंग, तेजपत्ता और बिरयानी मसाला की खुशबू से भरपूर लज़ीज़ अवधी दम बिरयानी।',
    },
    spicesUsed: {
      en: 'Biryani Masala · Black Cumin (Shahi Jeera) · Cloves · Bay Leaves · Black Cardamom',
      hi: 'बिरयानी मसाला · शाही जीरा · लौंग · तेजपत्ता · बड़ी इलायची',
    },
    prepNote: { en: 'Enjoy with mint raita & onion salad', hi: 'पुदीना रायता और सलाद के साथ' },
    cookTime: { en: '55 Min', hi: '55 मिनट' },
    regionTag: { en: 'Awadhi', hi: 'अवधी' },
    imagePath: BRAND_CONFIG.media.heroWholeAromatics,
    imageAlt: {
      en: 'Whole green cardamom, cloves, cinnamon sticks, star anise, and black pepper used for Awadhi biryani',
      hi: 'अवधी बिरयानी के लिए हरी इलायची, लौंग, दालचीनी, चक्रफूल और काली मिर्च',
    },
    steps: {
      en: [
        'Par-boil soaked basmati rice with Bay Leaves, Cloves, Black Cardamom, and Shahi Jeera until 70% done.',
        'Simmer seasonal vegetables or paneer with yogurt, golden fried onions, and Biryani Masala.',
        'Layer rice and masala in a heavy pot, seal tightly, and cook on low dum heat for 15 minutes.',
      ],
      hi: [
        'भिगोए बासमती चावल को तेजपत्ता, लौंग, बड़ी इलायची और शाही जीरा के साथ 70% उबाल लें।',
        'दही, भुने प्याज़ और बिरयानी मसाला में सब्ज़ियों या पनीर को भूनें।',
        'चावल और मसाले की परत लगाकर बर्तन बंद करें और 15 मिनट धीमी दम आंच पर पकाएँ।',
      ],
    },
    featured: false,
  },
  {
    id: 'lucknowi-masala-curry',
    title: { en: 'Spiced Masala Curry', hi: 'पारंपरिक मसाला करी' },
    subtitle: { en: 'Slow-cooked homestyle', hi: 'धीमी आंच का स्वाद' },
    description: {
      en: 'Deeply roasted onion-tomato curry lifted with Meat Masala, freshly cracked Black Pepper, Cinnamon, and Coriander Powder.',
      hi: 'मीट मसाला, ताज़ी काली मिर्च, दालचीनी और धनिया पाउडर के मेल से बनी गाढ़ी पारंपरिक करी।',
    },
    spicesUsed: {
      en: 'Meat Masala · Black Pepper · Cinnamon · Coriander Powder',
      hi: 'मीट मसाला · काली मिर्च · दालचीनी · धनिया पाउडर',
    },
    prepNote: { en: 'Weekend family feast dish', hi: 'वीकेंड के खास भोजन के लिए' },
    cookTime: { en: '60 Min', hi: '60 मिनट' },
    regionTag: { en: 'Lucknowi', hi: 'लखनवी' },
    imagePath: BRAND_CONFIG.media.heroMasalaBlend,
    imageAlt: {
      en: 'Freshly ground dark masala blend beside a brass mortar and pestle with dried chillies',
      hi: 'पीतल के खलबत्ते और सूखी लाल मिर्च के साथ पारंपरिक मसाला मिश्रण',
    },
    steps: {
      en: [
        'Brown sliced onions slowly with Cinnamon, Cloves, and freshly crushed Black Pepper in mustard oil or ghee.',
        'Add Meat Masala, Turmeric, Red Chilli, and Coriander Powder, stirring until rich and glossy.',
        'Simmer gently covered until tender and deeply aromatic; serve warm with tandoori roti or steamed rice.',
      ],
      hi: [
        'सरसों के तेल या घी में दालचीनी, लौंग और कुटी काली मिर्च के साथ प्याज़ को सुनहरा भूनें।',
        'मीट मसाला, हल्दी, लाल मिर्च और धनिया पाउडर मिलाकर मसाला अच्छे से भूनें।',
        'ढककर धीमी आंच पर पकने दें और रोटी या चावल के साथ गरमागरम परोसें।',
      ],
    },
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
      en: 'Is there a minimum order quantity (MOQ) for bulk or custom branded packing?',
      hi: 'क्या लूज़ बल्क या कस्टम ब्रांडेड पैकिंग के लिए कोई न्यूनतम ऑर्डर मात्रा (MOQ) है?',
    },
    answer: {
      en: 'There is No MOQ for loose bulk supply. Custom branded packing (packed under your own brand name) carries an MOQ, and applicable details are shared on call or WhatsApp (+91 9122433365).',
      hi: 'लूज़ बल्क सप्लाई के लिए कोई MOQ नहीं है। कस्टम ब्रांडेड पैकिंग (आपके अपने ब्रांड नाम से पैकिंग) पर MOQ लागू होता है, जिसकी जानकारी कॉल या व्हाट्सएप (+91 9122433365) पर साझा की जाती है।',
    },
  },
  {
    id: 'faq-placeholders',
    question: {
      en: 'Are the prices shown on the website final?',
      hi: 'क्या वेबसाइट पर दिखाई गई कीमतें अंतिम हैं?',
    },
    answer: {
      en: 'All listed ₹/kg rates are transcribed directly from our official rate catalogue PDF and are indicative. Final rates are confirmed at the time of order. Free shipping is available on orders up to ₹649.',
      hi: 'वेबसाइट पर दिखाए गए सभी ₹/किग्रा दर आधिकारिक PDF कैटलॉग से लिए गए हैं और सांकेतिक हैं। अंतिम दर ऑर्डर के समय पुष्टि की जाती है। ₹649 तक के ऑर्डर पर मुफ़्त शिपिंग उपलब्ध है।',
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
