import { LanguageToggle } from '../components/ui/LanguageToggle';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useApp } from '../context/AppContext';
import { BRAND_CONFIG } from '../data/brand';

export function PrivacyPage() {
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
            title={language === 'hi' ? 'गोपनीयता नीति' : 'Privacy Policy'}
            description={
              language === 'hi'
                ? 'यह नीति मिश्रा मसाले के Stage 1 ब्रांड वेबसाइट के लिए है। लॉन्च से पहले इसे अपने कानूनी सलाहकार से समीक्षा अवश्य कराएँ।'
                : 'Draft policy for the Stage 1 Mishra Spices brand website. Review with qualified legal counsel prior to public launch.'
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
              ? '1. हम कौन सी जानकारी एकत्र करते हैं'
              : '1. Information This Website Collects'}
          </h2>
          <p className="mt-2 text-[#5F5953]">
            {language === 'hi'
              ? 'यह ब्रांड परिचय वेबसाइट उपयोगकर्ता खाते, ऑनलाइन भुगतान या डेटाबेस का उपयोग नहीं करती। संपर्क फ़ॉर्म में भरी गई जानकारी केवल आपके ब्राउज़र में व्हाट्सएप या ईमेल ड्राफ्ट तैयार करने के लिए उपयोग होती है।'
              : 'This Stage 1 brand website does not maintain customer accounts, online payment forms, or a database. Fields entered into the contact form remain inside your browser strictly to prepare a WhatsApp or email enquiry draft.'}
          </p>
        </section>

        <section>
          <h2
            className={`text-xl font-semibold text-[#641F2B] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? '2. भाषा वरीयता (Local Storage)'
              : '2. Language Preference'}
          </h2>
          <p className="mt-2 text-[#5F5953]">
            {language === 'hi'
              ? 'आपकी चुनी हुई भाषा (अंग्रेज़ी या हिंदी) को केवल सुविधा के लिए आपके ब्राउज़र के localStorage में सहेजा जाता है।'
              : 'Your selected display language (English or Hindi) may be stored locally in your browser via localStorage purely for reading convenience.'}
          </p>
        </section>

        <section>
          <h2
            className={`text-xl font-semibold text-[#641F2B] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? '3. व्हाट्सएप एवं बाहरी लिंक'
              : '3. WhatsApp & Third-Party Links'}
          </h2>
          <p className="mt-2 text-[#5F5953]">
            {language === 'hi'
              ? 'जब आप किसी व्हाट्सएप बटन पर क्लिक करते हैं, तो आप WhatsApp (Meta) की सेवा पर जाते हैं, जहाँ उनकी अपनी गोपनीयता नीति लागू होती है।'
              : 'Clicking any WhatsApp enquiry link redirects you to WhatsApp, which operates under its own terms and privacy policy.'}
          </p>
        </section>

        <section>
          <h2
            className={`text-xl font-semibold text-[#641F2B] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi' ? '4. संपर्क' : '4. Contact'}
          </h2>
          <p className="mt-2 text-[#5F5953]">
            {language === 'hi'
              ? `इस नीति से संबंधित प्रश्नों के लिए ईमेल करें: ${BRAND_CONFIG.contact.email} (प्लेसहोल्डर)।`
              : `For questions regarding this privacy notice, contact: ${BRAND_CONFIG.contact.email} (placeholder).`}
          </p>
        </section>
      </article>
    </div>
  );
}
