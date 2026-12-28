import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ContactForm } from '../components/contact/ContactForm';
import { LanguageToggle } from '../components/ui/LanguageToggle';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useApp } from '../context/AppContext';
import { BRAND_CONFIG } from '../data/brand';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export function ContactPage() {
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
            kicker={language === 'hi' ? 'संपर्क करें' : 'Contact Us'}
            title={
              language === 'hi'
                ? 'मिश्रा मसाले से सीधे जुड़ें।'
                : 'Reach the Mishra Spices Enquiry Desk.'
            }
            description={
              language === 'hi'
                ? 'उत्पाद जानकारी, खुदरा सप्लाई या थोक पूछताछ के लिए व्हाट्सएप सबसे तेज़ माध्यम है।'
                : 'WhatsApp is the fastest way to ask about pack sizes, retail supply, or bulk enquiries.'
            }
            language={language}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-lg border border-[#DFD5C5] bg-[#FFFFFF] p-6">
              <h2
                className={`text-xl font-semibold text-[#641F2B] ${
                  language === 'hi' ? 'font-display-hi' : 'font-display-en'
                }`}
              >
                {language === 'hi'
                  ? 'संपर्क विवरण (प्लेसहोल्डर)'
                  : 'Contact Details (Placeholder)'}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#5F5953]">
                {language === 'hi'
                  ? 'लॉन्च से पहले आधिकारिक नंबर, ईमेल और पता src/data/brand.ts में अपडेट करें।'
                  : 'Replace these placeholder values with official business contact details in src/data/brand.ts before launch.'}
              </p>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#641F2B]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-medium text-[#34302D]">
                      {language === 'hi' ? 'फ़ोन / व्हाट्सएप' : 'Phone / WhatsApp'}
                    </dt>
                    <dd className="mt-0.5 tabular-nums text-[#5F5953]">
                      {BRAND_CONFIG.contact.phoneDisplay}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#641F2B]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-medium text-[#34302D]">
                      {language === 'hi' ? 'ईमेल' : 'Email'}
                    </dt>
                    <dd className="mt-0.5 break-all text-[#5F5953]">
                      {BRAND_CONFIG.contact.email}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#641F2B]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-medium text-[#34302D]">
                      {language === 'hi' ? 'पता' : 'Address'}
                    </dt>
                    <dd className="mt-0.5 text-[#5F5953]">
                      {BRAND_CONFIG.contact.location[language]}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#641F2B]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-medium text-[#34302D]">
                      {language === 'hi' ? 'संपर्क समय' : 'Enquiry Hours'}
                    </dt>
                    <dd className="mt-0.5 text-[#5F5953]">
                      {BRAND_CONFIG.contact.hours[language]}
                    </dd>
                  </div>
                </div>
              </dl>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#343C2D] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#641F2B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'सीधे व्हाट्सएप खोलें'
                    : 'Open WhatsApp Directly'}
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
