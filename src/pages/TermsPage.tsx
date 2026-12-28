import { LanguageToggle } from '../components/ui/LanguageToggle';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useApp } from '../context/AppContext';
import { BRAND_CONFIG } from '../data/brand';

export function TermsPage() {
  const { language } = useApp();

  return (
    <div className="animate-fade-settle">
      <section className="border-b border-[#DFD5C5] bg-[#EDE4D4]/55">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-6 lg:px-8">
          <div className="mb-6">
            <LanguageToggle compact />
          </div>
          <SectionHeading
            kicker={language === 'hi' ? 'कानूनी जानकारी' : 'Legal'}
            title={
              language === 'hi' ? 'नियम एवं शर्तें' : 'Terms & Conditions'
            }
            description={
              language === 'hi'
                ? 'मिश्रा मसाले वेबसाइट के उपयोग से जुड़ी सामान्य शर्तें (लॉन्च से पहले कानूनी समीक्षा आवश्यक)।'
                : 'Draft terms governing the Stage 1 Mishra Spices brand website (review with legal counsel before launch).'
            }
            language={language}
          />
        </div>
      </section>

      <article className="mx-auto max-w-4xl space-y-8 px-5 py-14 text-sm leading-relaxed text-[#34302D] sm:px-6 sm:text-base lg:px-8">
        <section>
          <h2
            className={`text-xl font-semibold text-[#641F2B] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? '1. केवल ब्रांड सूचना एवं पूछताछ'
              : '1. Informational Showcase Only'}
          </h2>
          <p className="mt-2 text-[#5F5953]">
            {language === 'hi'
              ? 'यह वेबसाइट वर्तमान में ऑनलाइन बिक्री, कार्ट, भुगतान या डिलीवरी अनुबंध नहीं करती। सभी ऑर्डर या व्यापारिक समझौते प्रत्यक्ष संवाद और पुष्टि के अधीन हैं।'
              : 'This website serves solely as a brand showcase and enquiry channel. No binding online sale, payment, or shipping agreement is created through this website in Stage 1.'}
          </p>
        </section>

        <section>
          <h2
            className={`text-xl font-semibold text-[#641F2B] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? '2. नमूना उत्पाद जानकारी'
              : '2. Sample Product Listings'}
          </h2>
          <p className="mt-2 text-[#5F5953]">
            {language === 'hi'
              ? 'वेबसाइट पर दिखाए गए कुछ पैक साइज़, सामग्री विवरण, फ़ोटो और संपर्क नंबर प्लेसहोल्डर के रूप में रखे गए हैं और अंतिम पुष्टि पर बिना पूर्व सूचना के अपडेट किए जा सकते हैं।'
              : 'Selected pack sizes, sample ingredient specifications, imagery, and contact numbers are clearly marked placeholders pending official confirmation and may be updated without prior notice.'}
          </p>
        </section>

        <section>
          <h2
            className={`text-xl font-semibold text-[#641F2B] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? '3. बौद्धिक संपदा'
              : '3. Brand Content & Usage'}
          </h2>
          <p className="mt-2 text-[#5F5953]">
            {language === 'hi'
              ? `इस वेबसाइट पर प्रस्तुत ${BRAND_CONFIG.name.en} नाम, लेखन और दृश्य सामग्री बिना अनुमति के व्यावसायिक पुनर्प्रकाशन के लिए उपलब्ध नहीं हैं।`
              : `Text, layout, and brand assets presented under ${BRAND_CONFIG.name.en} may not be copied or republished commercially without permission.`}
          </p>
        </section>

        <section>
          <h2
            className={`text-xl font-semibold text-[#641F2B] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? '4. शर्तों में बदलाव'
              : '4. Updates to These Terms'}
          </h2>
          <p className="mt-2 text-[#5F5953]">
            {language === 'hi'
              ? 'भविष्य में ई-कॉमर्स सुविधाएँ जुड़ने पर इन नियमों और गोपनीयता नीति को अद्यतन किया जाएगा।'
              : 'These terms will be updated before any future ecommerce checkout, account, or payment features are introduced.'}
          </p>
        </section>
      </article>
    </div>
  );
}
