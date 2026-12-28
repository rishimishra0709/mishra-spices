import { SectionHeading } from '../components/ui/SectionHeading';
import { useApp } from '../context/AppContext';
import { BRAND_CONFIG } from '../data/brand';

export function TermsPage() {
  const { language } = useApp();

  return (
    <div className="animate-fade-settle">
      <section className="border-b border-[#DDD6C4] bg-[#EFECE2]/55">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-6 lg:px-8">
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

      <article className="mx-auto max-w-4xl space-y-8 px-5 py-14 text-sm leading-relaxed text-[#1F2420] sm:px-6 sm:text-base lg:px-8">
        <section>
          <h2
            className={`text-xl font-semibold text-[#13402A] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? '1. केवल ब्रांड सूचना एवं पूछताछ'
              : '1. Informational Showcase Only'}
          </h2>
          <p className="mt-2 text-[#565B53]">
            {language === 'hi'
              ? 'यह वेबसाइट वर्तमान में ऑनलाइन बिक्री, कार्ट, भुगतान या डिलीवरी अनुबंध नहीं करती। सभी ऑर्डर या व्यापारिक समझौते प्रत्यक्ष संवाद और पुष्टि के अधीन हैं।'
              : 'This website serves solely as a brand showcase and enquiry channel. No binding online sale, payment, or shipping agreement is created through this website in Stage 1.'}
          </p>
        </section>

        <section>
          <h2
            className={`text-xl font-semibold text-[#13402A] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? '2. उत्पाद सूची एवं सांकेतिक दरें'
              : '2. Product Catalogue & Indicative Rates'}
          </h2>
          <p className="mt-2 text-[#565B53]">
            {language === 'hi'
              ? 'वेबसाइट पर दिखाए गए मसाले और प्रकाशित दरें (₹/किग्रा) आधिकारिक पीडीएफ कैटलॉग से ली गई हैं और केवल सांकेतिक हैं; ऑर्डर के समय उनकी पुष्टि की जाती है। खुले थोक ऑर्डर पर कोई MOQ नहीं है। उत्पाद चित्र प्रतिनिधि हैं। आधिकारिक कॉल/व्हाट्सएप नंबर +91 9122433365 है; ईमेल व कार्यालय पता अभी अपडेट किए जाने बाकी हैं।'
              : 'Product listings and published ₹/kg rates reflect our current PDF catalogue and are indicative only—final pricing is confirmed at the time of order. Loose bulk supply carries no MOQ, while custom branded packing terms are shared on call. Product photos are illustrative. Our official Call/WhatsApp number is +91 9122433365; email and office address are pending final update.'}
          </p>
        </section>

        <section>
          <h2
            className={`text-xl font-semibold text-[#13402A] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? '3. बौद्धिक संपदा'
              : '3. Brand Content & Usage'}
          </h2>
          <p className="mt-2 text-[#565B53]">
            {language === 'hi'
              ? `इस वेबसाइट पर प्रस्तुत ${BRAND_CONFIG.name.en} नाम, लेखन और दृश्य सामग्री बिना अनुमति के व्यावसायिक पुनर्प्रकाशन के लिए उपलब्ध नहीं हैं।`
              : `Text, layout, and brand assets presented under ${BRAND_CONFIG.name.en} may not be copied or republished commercially without permission.`}
          </p>
        </section>

        <section>
          <h2
            className={`text-xl font-semibold text-[#13402A] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? '4. शर्तों में बदलाव'
              : '4. Updates to These Terms'}
          </h2>
          <p className="mt-2 text-[#565B53]">
            {language === 'hi'
              ? 'भविष्य में ई-कॉमर्स सुविधाएँ जुड़ने पर इन नियमों और गोपनीयता नीति को अद्यतन किया जाएगा।'
              : 'These terms will be updated before any future ecommerce checkout, account, or payment features are introduced.'}
          </p>
        </section>
      </article>
    </div>
  );
}
