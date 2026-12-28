import { MessageCircle } from 'lucide-react';
import { LanguageToggle } from '../components/ui/LanguageToggle';
import { ResilientImage } from '../components/ui/ResilientImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useApp } from '../context/AppContext';
import { BRAND_CONFIG } from '../data/brand';
import { MANUFACTURING_STEPS, PURITY_PILLARS } from '../data/content';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export function QualityPage() {
  const { language } = useApp();
  const whatsappUrl = getGeneralWhatsAppUrl(language);

  return (
    <div className="animate-fade-settle">
      <section className="border-b border-[#DFD5C5] bg-[#EDE4D4]/55">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-6">
            <LanguageToggle compact />
          </div>
          <SectionHeading
            kicker={
              language === 'hi'
                ? 'गुणवत्ता और निर्माण'
                : 'Quality & Manufacturing'
            }
            title={
              language === 'hi'
                ? 'सफाई, छंटाई, पिसाई और पैकेजिंग की व्यवस्थित प्रक्रिया।'
                : 'A Disciplined Journey from Selection to Sealed Pack.'
            }
            description={
              language === 'hi'
                ? 'हम इस पेज पर कोई काल्पनिक प्रमाणपत्र या लैब स्कोर नहीं दिखाते—आधिकारिक प्रमाणन विवरण पुष्टि होने पर ही जोड़े जाएंगे।'
                : 'We intentionally omit invented certification numbers or test scores. Official quality documentation will be listed here once supplied.'
            }
            language={language}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <ResilientImage
          src={BRAND_CONFIG.media.manufacturing}
          alt="Hygienic spice sorting trays filled with whole turmeric, cumin seeds, and dried red chillies beside a grinding stone"
          fallbackLabel={language === 'hi' ? 'निर्माण प्रक्रिया' : 'Processing Craft'}
          className="aspect-[16/9] w-full rounded-lg border border-[#DFD5C5]"
        />

        <div className="mt-16">
          <SectionHeading
            kicker={language === 'hi' ? 'पाँच चरण' : 'Process Steps'}
            title={
              language === 'hi'
                ? 'हमारी निर्माण यात्रा'
                : 'How Spices Are Prepared'
            }
            language={language}
          />

          <ol className="mt-10 divide-y divide-[#DFD5C5] border-y border-[#DFD5C5]">
            {MANUFACTURING_STEPS.map((step) => (
              <li
                key={step.number}
                className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <span className="font-display-en text-2xl font-medium tabular-nums text-[#C99A38] sm:col-span-2">
                  {step.number}.
                </span>
                <h3
                  className={`text-xl font-semibold text-[#641F2B] sm:col-span-4 ${
                    language === 'hi' ? 'font-display-hi' : 'font-display-en'
                  }`}
                >
                  {step.title[language]}
                </h3>
                <p className="text-sm leading-relaxed text-[#5F5953] sm:col-span-6 sm:text-base">
                  {step.description[language]}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-[#DFD5C5] bg-[#641F2B] text-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionHeading
                theme="dark"
                kicker={language === 'hi' ? 'पारदर्शिता' : 'Transparency Note'}
                title={
                  language === 'hi'
                    ? 'प्रमाणपत्र एवं पैकेजिंग विवरण मांगने के लिए संपर्क करें।'
                    : 'Request Verified Documentation Directly.'
                }
                description={
                  language === 'hi'
                    ? 'खुदरा या थोक खरीदार आधिकारिक पैकेजिंग, बैच विवरण और उपलब्ध गुणवत्ता दस्तावेज़ों के लिए व्हाट्सएप पर संपर्क कर सकते हैं।'
                    : 'Retail and wholesale buyers can reach our enquiry desk for verified packaging specifications and official compliance records.'
                }
                language={language}
              />
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#C99A38] px-6 py-3 text-sm font-semibold text-[#1F1C19] transition-colors hover:bg-[#dfb350]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>
                  {language === 'hi' ? 'व्हाट्सएप पूछताछ' : 'Enquire on WhatsApp'}
                </span>
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#F6F0E5]/20 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {PURITY_PILLARS.map((pillar) => (
              <div key={pillar.title.en}>
                <h3
                  className={`text-base font-semibold text-[#E3C16E] ${
                    language === 'hi' ? 'font-display-hi' : 'font-display-en'
                  }`}
                >
                  {pillar.title[language]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F6F0E5]/85">
                  {pillar.description[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
