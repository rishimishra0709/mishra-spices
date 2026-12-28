import { SectionHeading } from '../components/ui/SectionHeading';
import { useApp } from '../context/AppContext';
import { BRAND_CONFIG } from '../data/brand';

export function DisclaimerPage() {
  const { language } = useApp();

  return (
    <div className="animate-fade-settle">
      <section className="border-b border-[#DDD6C4] bg-[#EFECE2]/55">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={language === 'hi' ? 'कानूनी जानकारी' : 'Legal'}
            title={language === 'hi' ? 'अस्वीकरण' : 'Disclaimer'}
            description={
              language === 'hi'
                ? 'प्रकाशन से पूर्व इस मसौदा अस्वीकरण की अपने कानूनी सलाहकार से समीक्षा अवश्य कराएँ।'
                : 'Draft disclaimer for the Stage 1 Mishra Spices brand website. Review with qualified legal counsel prior to publishing.'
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
              ? '1. केवल सामान्य जानकारी'
              : '1. General Information Only'}
          </h2>
          <p className="mt-2 text-[#565B53]">
            {language === 'hi'
              ? 'इस वेबसाइट पर दी गई सामग्री केवल ब्रांड परिचय और सामान्य उपयोग जानकारी के लिए है। यह किसी भी प्रकार की चिकित्सीय, पोषण या स्वास्थ्य सलाह नहीं है।'
              : 'Content on this website is provided strictly for general brand information and everyday culinary guidance. It is not intended as medical, nutritional, or health advice.'}
          </p>
        </section>

        <section>
          <h2
            className={`text-xl font-semibold text-[#13402A] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? '2. सांकेतिक दरें, चित्र एवं शेष विवरण'
              : '2. Indicative Rates, Imagery & Pending Details'}
          </h2>
          <p className="mt-2 text-[#565B53]">
            {language === 'hi'
              ? 'कैटलॉग में दी गई दरें सांकेतिक हैं और ऑर्डर के समय बदल सकती हैं। उत्पाद चित्र केवल प्रतिनिधि हैं; वास्तविक पैकेजिंग, सामग्री और बैच जानकारी हमेशा उत्पाद पैक पर ही सत्यापित करें। आधिकारिक कॉल/व्हाट्सएप नंबर +91 9122433365 है, जबकि ईमेल और कार्यालय पता अंतिम पुष्टि के लिए प्लेसहोल्डर हैं।'
              : 'Published catalogue rates are indicative and confirmed at the time of order. Product pictures, where used, are illustrative; always rely on physical packaging labels for final ingredient and allergen details. Call/WhatsApp +91 9122433365 is official, while the listed email address and office location remain placeholders pending update.'}
          </p>
        </section>

        <section>
          <h2
            className={`text-xl font-semibold text-[#13402A] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? '3. एलर्जन एवं भंडारण सावधानी'
              : '3. Allergen & Storage Notice'}
          </h2>
          <p className="mt-2 text-[#565B53]">
            {language === 'hi'
              ? 'मसालों को नमी और सीधी धूप से दूर एयरटाइट डिब्बों में रखें। किसी विशेष खाद्य एलर्जी की स्थिति में उपयोग से पहले पैक लेबल या हमारी टीम से पुष्टि करें।'
              : 'Store spices in airtight containers away from heat and moisture. If you have specific food sensitivities or allergies, please confirm ingredients directly with our team before ordering.'}
          </p>
        </section>

        <section>
          <h2
            className={`text-xl font-semibold text-[#13402A] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? '4. बाहरी लिंक एवं संपर्क'
              : '4. External Links & Contact'}
          </h2>
          <p className="mt-2 text-[#565B53]">
            {language === 'hi'
              ? `व्हाट्सएप लिंक बाहरी सेवा पर खुलते हैं। किसी प्रश्न के लिए संपर्क करें: ${BRAND_CONFIG.contact.email} (प्लेसहोल्डर)।`
              : `WhatsApp buttons open an external messaging service outside our control. Questions may be directed to: ${BRAND_CONFIG.contact.email} (placeholder).`}
          </p>
        </section>
      </article>
    </div>
  );
}
