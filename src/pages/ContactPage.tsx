import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '../components/contact/ContactForm';
import { SectionHeading } from '../components/ui/SectionHeading';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { useApp } from '../context/AppContext';
import { BRAND_CONFIG } from '../data/brand';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export function ContactPage() {
  const { language } = useApp();
  const whatsappUrl = getGeneralWhatsAppUrl(language);

  return (
    <div className="animate-fade-settle">
      <section className="border-b border-[#DDD6C4] bg-[#EFECE2]/55">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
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
            <div className="rounded-lg border border-[#DDD6C4] bg-[#FFFFFF] p-6">
              <h2
                className={`text-xl font-semibold text-[#13402A] ${
                  language === 'hi' ? 'font-display-hi' : 'font-display-en'
                }`}
              >
                {language === 'hi' ? 'संपर्क विवरण' : 'Contact Details'}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#565B53]">
                {language === 'hi'
                  ? 'आधिकारिक कॉल और व्हाट्सएप नंबर +91 9122433365 है। ईमेल व कार्यालय पता पुष्टि के बाद अपडेट किए जाएंगे।'
                  : 'Call or WhatsApp directly on +91 9122433365. Email and physical office address remain placeholders pending final update.'}
              </p>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#13402A]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-medium text-[#1F2420]">
                      {language === 'hi' ? 'फ़ोन / व्हाट्सएप' : 'Phone / WhatsApp'}
                    </dt>
                    <dd className="mt-0.5 tabular-nums text-[#565B53]">
                      <a
                        href="tel:+919122433365"
                        className="transition-colors hover:text-[#13402A] hover:underline"
                      >
                        {BRAND_CONFIG.contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#13402A]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-medium text-[#1F2420]">
                      {language === 'hi' ? 'ईमेल' : 'Email'}
                    </dt>
                    <dd className="mt-0.5 break-all text-[#565B53]">
                      {BRAND_CONFIG.contact.email}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#13402A]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-medium text-[#1F2420]">
                      {language === 'hi' ? 'पता' : 'Address'}
                    </dt>
                    <dd className="mt-0.5 text-[#565B53]">
                      {BRAND_CONFIG.contact.location[language]}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#13402A]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-medium text-[#1F2420]">
                      {language === 'hi' ? 'संपर्क समय' : 'Enquiry Hours'}
                    </dt>
                    <dd className="mt-0.5 text-[#565B53]">
                      {BRAND_CONFIG.contact.hours[language]}
                    </dd>
                  </div>
                </div>
              </dl>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#13402A] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#13402A]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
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
