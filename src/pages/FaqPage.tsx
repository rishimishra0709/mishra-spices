import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { useApp } from '../context/AppContext';
import { FAQS } from '../data/content';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export function FaqPage() {
  const { language } = useApp();
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  useEffect(() => {
    const scriptId = 'mishra-faq-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question[language],
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer[language],
        },
      })),
    };
    script.textContent = JSON.stringify(structuredData);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [language]);

  return (
    <div className="animate-fade-settle">
      <section className="border-b border-[#DDD6C4] bg-[#EFECE2]/55">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading
            kicker={language === 'hi' ? 'सामान्य प्रश्न' : 'FAQ'}
            title={
              language === 'hi'
                ? 'मिश्रा मसाले से जुड़े आम सवाल।'
                : 'Frequently Asked Questions.'
            }
            description={
              language === 'hi'
                ? 'उत्पाद श्रेणियों, व्हाट्सएप पूछताछ, भाषा विकल्प और भंडारण से संबंधित उपयोगी उत्तर।'
                : 'Clear answers on browsing, product categories, WhatsApp enquiries, and spice storage.'
            }
            language={language}
          />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="divide-y divide-[#DDD6C4] border-y border-[#DDD6C4]">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-btn-${faq.id}`;

            return (
              <div key={faq.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#13402A]"
                  >
                    <span
                      className={`text-base font-semibold sm:text-lg ${
                        isOpen ? 'text-[#13402A]' : 'text-[#1F2420]'
                      } ${
                        language === 'hi' ? 'font-display-hi' : 'font-display-en'
                      }`}
                    >
                      {faq.question[language]}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#13402A] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen ? (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-6 pr-8 text-sm leading-relaxed text-[#565B53] sm:text-base"
                  >
                    {faq.answer[language]}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-lg border border-[#DDD6C4] bg-[#FFFFFF] p-6 sm:p-8">
          <h3
            className={`text-lg font-semibold text-[#13402A] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? 'कोई और प्रश्न है?'
              : 'Still have a question?'}
          </h3>
          <p className="mt-2 text-sm text-[#565B53]">
            {language === 'hi'
              ? 'हमसे सीधे व्हाट्सएप पर संपर्क करें—हमें आपकी सहायता करके खुशी होगी।'
              : 'Send your question directly on WhatsApp and our team will reply with the right details.'}
          </p>
          <a
            href={getGeneralWhatsAppUrl(language)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#13402A] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] hover:bg-[#0D2D1E]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>
              {language === 'hi' ? 'व्हाट्सएप पर पूछें' : 'Ask on WhatsApp'}
            </span>
          </a>
        </div>
      </section>
    </div>
  );
}
