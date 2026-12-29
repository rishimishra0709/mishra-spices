import { ArrowRight, Download, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '../components/contact/ContactForm';
import { BrandBentoGrid } from '../components/home/BrandBentoGrid';
import { CategoryIconStrip } from '../components/home/CategoryIconStrip';
import { HeroSlideshow } from '../components/home/HeroSlideshow';
import { MarqueeTicker } from '../components/home/MarqueeTicker';
import { ProcessTimelineBanner } from '../components/home/ProcessTimelineBanner';
import { ProductCarousel } from '../components/home/ProductCarousel';
import { PromoBanners } from '../components/home/PromoBanners';
import { ZaikaZoneSection } from '../components/home/ZaikaZoneSection';
import { CatalogueRateSheet } from '../components/products/CatalogueRateSheet';
import { SectionHeading } from '../components/ui/SectionHeading';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { useApp } from '../context/AppContext';
import { BRAND_CONFIG } from '../data/brand';
import { PURITY_PILLARS } from '../data/content';
import { PRODUCTS } from '../data/products';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export function HomePage() {
  const { language, navigate } = useApp();
  const whatsappUrl = getGeneralWhatsAppUrl(language);
  const publishedRateItems = PRODUCTS.filter((item) => item.hasPublishedRate);

  return (
    <div className="animate-fade-settle bg-[#FFFFFF]">
      {/* 1. Full-Bleed Royal Maroon & Forest Hero Carousel */}
      <HeroSlideshow />

      {/* 2. Continuous Gold Supply Terms Marquee */}
      <MarqueeTicker />

      {/* 3. Asymmetric 5-Card Bento Brand & Supply Showcase */}
      <BrandBentoGrid />

      {/* 4. Best Sellers Carousel + Category Icon Quick-Strip */}
      <section
        id="featured-products"
        className="border-t border-[#E5DCD0] bg-[#FAF7F2]/65 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            kicker={language === 'hi' ? 'प्रमुख मसाले' : 'Best Sellers'}
            title={
              language === 'hi'
                ? 'रसोई और व्यापार के भरोसेमंद मसाले'
                : 'Signature Spices & Bulk Rates'
            }
            description={
              language === 'hi'
                ? 'खड़े, पिसे और ब्लेंडेड मसालों की चुनिंदा रेंज — लूज़ बल्क सप्लाई पर कोई MOQ नहीं।'
                : 'Handpicked everyday staples packed with natural aroma. Click any pack to view details or add to your WhatsApp enquiry list.'
            }
            language={language}
          />

          <div className="mt-9">
            <CategoryIconStrip />
          </div>

          <div className="mt-9">
            <ProductCarousel variant="best" showFilterTabs />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#6A1B1F] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-[#FFFFFF] transition-colors hover:bg-[#4B0F13]"
            >
              <span>
                {language === 'hi'
                  ? `सभी ${PRODUCTS.length} मसाले देखें`
                  : `Browse All ${PRODUCTS.length} Spices`}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <a
              href={BRAND_CONFIG.cataloguePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#6A1B1F] bg-[#FFFFFF] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-[#6A1B1F] transition-colors hover:bg-[#6A1B1F] hover:text-[#FFFFFF]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{language === 'hi' ? 'PDF दर सूची' : 'Rate Sheet PDF'}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 5. Dual Side-by-Side Promotional Banners */}
      <PromoBanners />

      {/* 6. Whole Aromatics & Blended Masalas Discovery Carousel */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <SectionHeading
          align="center"
          kicker={language === 'hi' ? 'विशेष संग्रह' : 'Kitchen Favourites'}
          title={
            language === 'hi'
              ? 'खड़े मसाले व पारंपरिक ब्लेंडेड मसाले'
              : 'Whole Aromatics & Signature Blends'
          }
          description={
            language === 'hi'
              ? 'रेस्तरां, कैटरिंग और घरेलू रसोई के लिए सुगंधित खड़े मसाले और संतुलित ब्लेंड।'
              : 'From Biryani and Garam Masala to whole cardamom, cloves, and peppercorns.'
          }
          language={language}
        />

        <div className="mt-9">
          <ProductCarousel variant="discovery" showFilterTabs={false} />
        </div>
      </section>


      <ProcessTimelineBanner />

      {/* 9. Forest Green Purity Promise Strip */}
      <section className="bg-forest-royal text-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PURITY_PILLARS.map((pillar) => (
              <div
                key={pillar.title.en}
                className="border-l-2 border-[#E5BE5C] pl-5"
              >
                <h3
                  className={`text-lg font-bold text-[#F3D993] ${
                    language === 'hi' ? 'font-display-hi' : 'font-display-en'
                  }`}
                >
                  {pillar.title[language]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#FFFFFF]/84">
                  {pillar.description[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Zaika Zone Recipes Carousel */}
      <ZaikaZoneSection />

      {/* 11. Direct Contact Desk */}
      <section
        id="contact"
        className="border-t border-[#E5DCD0] bg-[#FAF7F2]/75 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                kicker={language === 'hi' ? 'संपर्क करें' : 'Contact Mishra Spices'}
                title={
                  language === 'hi'
                    ? 'हमें अपना संदेश भेजें।'
                    : 'Write to Our Enquiry Desk.'
                }
                description={
                  language === 'hi'
                    ? 'चाहे आपको किसी खास मसाले की जानकारी चाहिए या व्यापारिक पूछताछ करनी हो, नीचे दिया फ़ॉर्म भरें या सीधे व्हाट्सएप करें।'
                    : 'Share your product, retail, or private-label question below, or call and WhatsApp us directly on +91 9122433365.'
                }
                language={language}
              />

              <dl className="mt-8 space-y-5 border-t border-[#E5DCD0] pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#6A1B1F]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#1F1B1A]">
                      {language === 'hi' ? 'फ़ोन एवं व्हाट्सएप' : 'Phone & WhatsApp'}
                    </dt>
                    <dd className="mt-0.5 tabular-nums text-[#5C524E]">
                      <a
                        href={`tel:+${BRAND_CONFIG.whatsapp.phoneNumberDigits}`}
                        className="font-semibold text-[#6A1B1F] hover:underline"
                      >
                        {BRAND_CONFIG.contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#6A1B1F]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#1F1B1A]">
                      {language === 'hi' ? 'ईमेल' : 'Email'}
                    </dt>
                    <dd className="mt-0.5 break-all text-[#5C524E]">
                      {BRAND_CONFIG.contact.email}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#6A1B1F]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#1F1B1A]">
                      {language === 'hi' ? 'पता' : 'Location'}
                    </dt>
                    <dd className="mt-0.5 text-[#5C524E]">
                      {BRAND_CONFIG.contact.location[language]}
                    </dd>
                  </div>
                </div>
              </dl>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#13402A] px-6 py-3 text-xs font-bold uppercase tracking-[0.06em] text-[#FFFFFF] transition-colors hover:bg-[#0D2D1E]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>
                  {language === 'hi'
                    ? 'व्हाट्सएप पर तुरंत बात करें'
                    : 'Chat Directly on WhatsApp'}
                </span>
              </a>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
