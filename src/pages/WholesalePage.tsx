import {
  ArrowRight,
  Building2,
  Download,
  Package,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import { ResilientImage } from '../components/ui/ResilientImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { useApp } from '../context/AppContext';
import { BRAND_CONFIG } from '../data/brand';
import {
  buildWhatsAppUrl,
  getCustomPackingWhatsAppUrl,
} from '../utils/whatsapp';

const BUYER_TYPES = [
  {
    icon: Store,
    title: { en: 'Kirana & Retail Stores', hi: 'किराना एवं खुदरा दुकानें' },
    description: {
      en: 'Everyday consumer pack enquiries across whole spices, powdered spices, and blended masalas.',
      hi: 'खड़े, पिसे और ब्लेंडेड मसालों के दैनिक उपभोक्ता पैक के लिए पूछताछ।',
    },
  },
  {
    icon: Building2,
    title: { en: 'Distributors & Wholesalers', hi: 'डिस्ट्रीब्यूटर एवं थोक विक्रेता' },
    description: {
      en: 'City-level distribution discussions, trade availability, and recurring supply planning.',
      hi: 'शहर-स्तरीय वितरण, उपलब्धता और नियमित आपूर्ति पर चर्चा।',
    },
  },
  {
    icon: UtensilsCrossed,
    title: { en: 'Hotels, Restaurants & Catering', hi: 'होटल, रेस्तरां एवं कैटरिंग' },
    description: {
      en: 'Practical bulk spice requirements for commercial kitchens, tiffin services, and events.',
      hi: 'व्यावसायिक रसोई, टिफिन सेवा और आयोजनों के लिए थोक मसाला आवश्यकताएँ।',
    },
  },
  {
    icon: Package,
    title: { en: 'Custom Pack Requirements', hi: 'कस्टम पैक आवश्यकताएँ' },
    description: {
      en: 'Share preferred pack weights and approximate order quantities so our team can respond accurately.',
      hi: 'अपनी पसंदीदा पैक मात्रा और अनुमानित ऑर्डर बताएं ताकि हम सही विवरण साझा कर सकें।',
    },
  },
];

const TRADE_STEPS = [
  {
    number: '01',
    title: { en: 'Share Your Requirement', hi: 'अपनी आवश्यकता साझा करें' },
    description: {
      en: 'Send us your city, business type, spice categories of interest, and approximate monthly or one-time quantity.',
      hi: 'अपना शहर, व्यवसाय का प्रकार, पसंदीदा मसाला श्रेणियाँ और अनुमानित मात्रा भेजें।',
    },
  },
  {
    number: '02',
    title: { en: 'Confirm Pack Options & Availability', hi: 'पैक विकल्प एवं उपलब्धता' },
    description: {
      en: 'Our team replies directly over WhatsApp or phone with verified current pack options and dispatch timelines.',
      hi: 'हमारी टीम व्हाट्सएप या फ़ोन पर वर्तमान पैक विकल्प और डिलीवरी समय साझा करती है।',
    },
  },
  {
    number: '03',
    title: { en: 'Direct Coordination', hi: 'सीधा समन्वय' },
    description: {
      en: 'All commercial terms, pricing, and documentation are finalized directly with the Mishra Spices team—no automated checkout yet.',
      hi: 'सभी मूल्य, शर्तें और दस्तावेज़ सीधे मिश्रा मसाले टीम के साथ अंतिम रूप से तय होते हैं।',
    },
  },
];

export function WholesalePage() {
  const { language, navigate } = useApp();

  const bulkWhatsAppMessage =
    language === 'hi'
      ? 'नमस्ते मिश्रा मसाले टीम, मुझे थोक / डिस्ट्रीब्यूटर / व्यावसायिक सप्लाई के बारे में जानकारी चाहिए।\nशहर:\nव्यवसाय का प्रकार:\nआवश्यक मसाले / पैक साइज़:'
      : 'Hello Mishra Spices team, I would like to enquire about wholesale / retail / bulk supply.\nCity:\nBusiness type:\nSpices / pack sizes of interest:';
  const bulkWhatsappUrl = buildWhatsAppUrl(bulkWhatsAppMessage);

  return (
    <div className="animate-fade-settle">
      <section className="border-b border-[#DDD6C4] bg-[#EFECE2]/55">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading
            kicker={language === 'hi' ? 'थोक एवं व्यापारिक पूछताछ' : 'Wholesale & Bulk'}
            title={
              language === 'hi'
                ? 'खुदरा दुकानों, डिस्ट्रीब्यूटर और कैटरिंग के लिए सीधा संपर्क।'
                : 'Partner with Mishra Spices for Retail & Bulk Supply.'
            }
            description={
              language === 'hi'
                ? 'यह पेज व्यापारिक पूछताछ के लिए है। मूल्य सूची, न्यूनतम ऑर्डर मात्रा (MOQ) और उपलब्धता सीधे व्हाट्सएप पर पुष्टि के बाद साझा की जाती है।'
                : 'Reach our enquiry desk directly for store stocking, city distribution, or bulk kitchen supply. Pricing and minimum order quantities are confirmed directly.'
            }
            language={language}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {BUYER_TYPES.map((buyer) => {
            const Icon = buyer.icon;
            return (
              <div
                key={buyer.title.en}
                className="flex flex-col rounded-lg border border-[#DDD6C4] bg-[#FFFFFF] p-6"
              >
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-md border border-[#DDD6C4] bg-[#F8F7F2] text-[#13402A]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2
                  className={`text-lg font-semibold text-[#13402A] ${
                    language === 'hi' ? 'font-display-hi' : 'font-display-en'
                  }`}
                >
                  {buyer.title[language]}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#565B53]">
                  {buyer.description[language]}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ResilientImage
              src={BRAND_CONFIG.media.blendedMasalas}
              alt="Blended Indian masalas and whole spices arranged beside a brass mortar and pestle"
              fallbackLabel={language === 'hi' ? 'थोक पूछताछ' : 'Bulk Supply'}
              className="aspect-[4/3] w-full rounded-lg border border-[#DDD6C4] lg:h-full lg:aspect-auto"
            />
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <SectionHeading
              kicker={language === 'hi' ? 'कैसे शुरू करें' : 'How It Works'}
              title={
                language === 'hi'
                  ? 'तीन सरल चरणों में व्यापारिक पूछताछ'
                  : 'Three Simple Steps for Trade Enquiries'
              }
              language={language}
            />
            <ol className="mt-8 divide-y divide-[#DDD6C4] border-y border-[#DDD6C4]">
              {TRADE_STEPS.map((step) => (
                <li key={step.number} className="flex gap-5 py-5">
                  <span className="font-display-en text-xl font-medium tabular-nums text-[#B08C45]">
                    {step.number}.
                  </span>
                  <div>
                    <h3
                      className={`text-base font-semibold text-[#1F2420] ${
                        language === 'hi' ? 'font-display-hi' : 'font-display-en'
                      }`}
                    >
                      {step.title[language]}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#565B53]">
                      {step.description[language]}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={bulkWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#13402A] px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#0D2D1E] sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>
                  {language === 'hi'
                    ? 'व्हाट्सएप पर थोक पूछताछ भेजें'
                    : 'Start Bulk Enquiry on WhatsApp'}
                </span>
              </a>
              <a
                href={BRAND_CONFIG.cataloguePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md border border-[#13402A] bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#13402A] transition-colors hover:bg-[#13402A] hover:text-[#FFFFFF] sm:w-auto"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>
                  {language === 'hi' ? 'दर सूची PDF' : 'Download Rate PDF'}
                </span>
              </a>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-sm font-medium text-[#1F2420] underline decoration-[#B08C45] underline-offset-4 hover:text-[#13402A] sm:justify-start"
              >
                <span>
                  {language === 'hi' ? 'संपर्क फ़ॉर्म भरें' : 'Use contact form'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Custom Branded Packing Official Block */}
        <div className="mt-16 rounded-lg border border-[#DDD6C4] bg-[#13402A] p-6 text-[#F8F7F2] sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#DEC07D]">
                {language === 'hi'
                  ? 'कस्टम ब्रांडेड पैकिंग'
                  : 'Custom Branded Packing'}
              </p>
              <h2
                className={`mt-2 text-2xl font-semibold text-[#FFFFFF] sm:text-3xl ${
                  language === 'hi' ? 'font-display-hi' : 'font-display-en'
                }`}
              >
                {language === 'hi'
                  ? 'अपने स्वयं के ब्रांड नाम से मसाले पैक कराएँ।'
                  : 'Packed Under Your Own Brand Name.'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F8F7F2]/85 sm:text-base">
                {BRAND_CONFIG.commercialTerms.customPackingSummary[language]}
              </p>
              <p className="mt-3 text-xs text-[#F8F7F2]/70">
                <strong className="font-medium text-[#DEC07D]">
                  {language === 'hi' ? 'उपयुक्त: ' : 'Suitable for: '}
                </strong>
                {BRAND_CONFIG.commercialTerms.suitableFor[language]}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a
                href={getCustomPackingWhatsAppUrl(language)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#B08C45] px-6 py-3 text-sm font-semibold text-[#0D2D1E] transition-colors hover:bg-[#DEC07D] sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>
                  {language === 'hi'
                    ? 'MOQ और विवरण जानें'
                    : 'Discuss Packing MOQ'}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
