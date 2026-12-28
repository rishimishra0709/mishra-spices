import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Package,
  Phone,
  Truck,
} from 'lucide-react';
import { ContactForm } from '../components/contact/ContactForm';
import { HeroSlideshow } from '../components/home/HeroSlideshow';
import { ProductCarousel } from '../components/home/ProductCarousel';
import { ZaikaZoneSection } from '../components/home/ZaikaZoneSection';
import { CatalogueRateSheet } from '../components/products/CatalogueRateSheet';
import { CategoryCard } from '../components/products/CategoryCard';
import { BrandLogo } from '../components/ui/BrandLogo';
import { SectionHeading } from '../components/ui/SectionHeading';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { useApp } from '../context/AppContext';
import { BRAND_CONFIG } from '../data/brand';
import { MANUFACTURING_STEPS, PURITY_PILLARS } from '../data/content';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import {
  getCustomPackingWhatsAppUrl,
  getGeneralWhatsAppUrl,
} from '../utils/whatsapp';

export function HomePage() {
  const { language, navigate } = useApp();
  const whatsappUrl = getGeneralWhatsAppUrl(language);
  const publishedRateItems = PRODUCTS.filter((item) => item.hasPublishedRate);

  return (
    <div className="animate-fade-settle">
      {/* 1. Animated Spice Photography Hero */}
      <HeroSlideshow language={language}>
        <div className="max-w-xl">
          <p className="mb-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#B08C45]">
            {BRAND_CONFIG.market[language]}
            <span aria-hidden="true" className="mx-2 text-[#13402A]/35">
              ·
            </span>
            {language === 'hi' ? 'भारतीय मसाले' : 'Finest Indian Flavors'}
          </p>

          <h1 className="font-display-en text-[2.25rem] font-semibold leading-[1.08] tracking-tight text-[#13402A] sm:text-5xl lg:text-[3.75rem]">
            {BRAND_CONFIG.tagline.en}
          </h1>
          <p className="mt-3 font-display-hi text-xl font-medium leading-snug text-[#6A1B1F] sm:text-3xl">
            {BRAND_CONFIG.tagline.hi}
          </p>

          <p className="mt-5 text-[15px] leading-relaxed text-[#1F2420] sm:text-lg">
            {BRAND_CONFIG.heroSubcopy.en}
          </p>
          <p className="mt-2 font-body-hi text-sm leading-relaxed text-[#565B53] sm:text-base">
            {BRAND_CONFIG.heroSubcopy.hi}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md bg-[#13402A] px-6 py-3 text-sm font-semibold tracking-[0.06em] uppercase text-[#FFFFFF] shadow-sm transition-colors duration-150 hover:bg-[#0D2D1E] sm:w-auto"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">ENQUIRE ON WHATSAPP</span>
            </a>

            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                navigate('/products');
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-sm font-semibold text-[#13402A] underline decoration-[#B08C45] underline-offset-4 transition-colors hover:text-[#6A1B1F] sm:justify-start"
            >
              <span>
                {language === 'hi' ? 'उत्पाद देखें' : 'Explore products'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </HeroSlideshow>

      {/* 2. Simple Shop by Category */}
      <section
        id="categories"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            kicker={language === 'hi' ? 'उत्पाद श्रेणियाँ' : 'Shop by Category'}
            title={
              language === 'hi'
                ? 'हर रसोई के लिए तीन मूल श्रेणियाँ'
                : 'Three Essential Spice Categories'
            }
            language={language}
          />
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#13402A] transition-colors hover:text-[#6A1B1F]"
          >
            <span>
              {language === 'hi' ? 'सभी उत्पाद देखें' : 'View all 30 spices'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRODUCT_CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* 3. Sliding Product Showcase (Rakesh Masala–inspired clean carousel) */}
      <section
        id="featured-products"
        className="border-y border-[#DDD6C4] bg-[#EFECE2]/65"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              kicker={language === 'hi' ? 'हमारा संग्रह' : 'Our Spices Range'}
              title={
                language === 'hi'
                  ? 'लोकप्रिय मसाले एवं थोक दरें'
                  : 'Featured Spices & Bulk Rates'
              }
              description={
                language === 'hi'
                  ? 'लूज़ बल्क सप्लाई पर कोई न्यूनतम ऑर्डर (MOQ) नहीं। दाएँ-बाएँ स्लाइड करके मसाले देखें।'
                  : 'Slide through our everyday whole, powdered, and blended spices. No MOQ for loose bulk supply.'
              }
              language={language}
            />
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={BRAND_CONFIG.cataloguePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-md border border-[#13402A] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#13402A] transition-colors hover:bg-[#13402A] hover:text-[#FFFFFF]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {language === 'hi' ? 'PDF दर सूची' : 'Rate Sheet PDF'}
                </span>
              </a>
              <button
                type="button"
                onClick={() => navigate('/products')}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap px-2 text-sm font-semibold text-[#13402A] underline decoration-[#B08C45] underline-offset-4 hover:text-[#6A1B1F]"
              >
                <span>
                  {language === 'hi'
                    ? `सभी ${PRODUCTS.length} उत्पाद`
                    : `Full ${PRODUCTS.length}-item catalogue`}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-9">
            <ProductCarousel />
          </div>
        </div>
      </section>

      {/* 4. Clean Indicative Bulk Rate Card Preview */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <CatalogueRateSheet
          products={publishedRateItems}
          compact
          heading={
            language === 'hi'
              ? 'प्रकाशित थोक दर कार्ड (7 प्रमुख मसाले)'
              : 'Published Bulk Rates — 7 Core Spices'
          }
        />

        <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#DDD6C4] bg-[#FFFFFF] p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#1F2420]">
            <span className="inline-flex items-center gap-2 font-medium text-[#13402A]">
              <Package className="h-4 w-4 text-[#B08C45]" aria-hidden="true" />
              {language === 'hi'
                ? 'कस्टम ब्रांडेड पैकिंग उपलब्ध'
                : 'Custom branded packing available'}
            </span>
            <span className="inline-flex items-center gap-2 text-[#565B53]">
              <Truck className="h-4 w-4 text-[#B08C45]" aria-hidden="true" />
              {BRAND_CONFIG.commercialTerms.shippingOffer[language]}
            </span>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <a
              href={getCustomPackingWhatsAppUrl(language)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#13402A] px-4 py-2 text-xs font-semibold text-[#13402A] transition-colors hover:bg-[#13402A] hover:text-[#FFFFFF] sm:w-auto"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
              <span>
                {language === 'hi' ? 'कस्टम पैकिंग पूछें' : 'Custom Packing'}
              </span>
            </a>
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-[#13402A] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0D2D1E] sm:w-auto"
            >
              <span>
                {language === 'hi'
                  ? 'पूरी सूची देखें'
                  : 'View All 30 Rates'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Simple Brand Story + Ornate Heritage Crest */}
      <section
        id="about"
        className="border-y border-[#DDD6C4] bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="flex flex-col items-center justify-center lg:col-span-5">
              <div className="flex aspect-square w-full max-w-[340px] items-center justify-center rounded-full bg-[#FAF7F2] p-3 ring-1 ring-[#DDD6C4]">
                <BrandLogo
                  variant="crest"
                  alt="Mishra Spices ornate peacock and spices heritage emblem"
                  className="h-full w-full"
                />
              </div>
              <p className="mt-4 text-center text-xs font-medium tracking-[0.14em] uppercase text-[#B08C45]">
                {language === 'hi'
                  ? 'शुद्ध मसाले · असली स्वाद'
                  : 'Finest Indian Flavors'}
              </p>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                kicker={language === 'hi' ? 'हमारे बारे में' : 'About Mishra Spices'}
                title={
                  language === 'hi'
                    ? 'पारंपरिक भारतीय स्वाद, साफ़ और ईमानदार प्रस्तुति।'
                    : 'Traditional Indian Flavours, Honest Quality.'
                }
                language={language}
              />
              <p className="mt-5 text-base leading-relaxed text-[#1F2420]">
                {language === 'hi'
                  ? 'मिश्रा मसाले भारतीय घरों की रसोई और थोक खरीदारों के लिए खड़े मसालों, पिसे मसालों और ब्लेंडेड मसालों की विश्वसनीय श्रृंखला तैयार करता है। हमारा दृष्टिकोण सरल है: प्राकृतिक सुगंध का सम्मान, स्वच्छ रखरखाव और सीधी बातचीत।'
                  : 'Mishra Spices supplies whole spices, powdered spices, and blended masalas crafted for everyday Indian cooking and trade buyers. Our approach is simple: respect natural aroma, maintain hygienic handling, and communicate honestly.'}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#565B53] sm:text-base">
                {language === 'hi'
                  ? 'थोक विक्रेताओं, रेस्तरां, होटलों, कैटरर्स और नए खाद्य व्यवसायों के लिए खुले बल्क ऑर्डर (बिना MOQ) और कस्टम ब्रांडेड पैकिंग की सुविधा उपलब्ध है।'
                  : 'Suitable for wholesalers, distributors, restaurants, caterers, and emerging food brands — with no MOQ for loose bulk supply and custom branded packing available on request.'}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#13402A] px-5 py-2.5 text-sm font-semibold text-[#13402A] transition-colors hover:bg-[#13402A] hover:text-[#FFFFFF]"
                >
                  <span>
                    {language === 'hi' ? 'हमारी कहानी पढ़ें' : 'Read our story'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/wholesale')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-semibold text-[#6A1B1F] underline decoration-[#B08C45] underline-offset-4 hover:text-[#13402A]"
                >
                  <span>
                    {language === 'hi'
                      ? 'थोक व कस्टम पैकिंग'
                      : 'Wholesale & custom packing'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Calm Deep Forest Green Promise Strip */}
      <section className="bg-[#13402A] text-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading
            theme="dark"
            kicker={language === 'hi' ? 'हमारा संकल्प' : 'Our Promise'}
            title={
              language === 'hi'
                ? 'साफ़ प्रक्रिया और सीधी बात से बना विश्वास।'
                : 'Built on Careful Handling and Straight Answers.'
            }
            language={language}
          />

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#F8F7F2]/18 pt-9 sm:grid-cols-2 lg:grid-cols-4">
            {PURITY_PILLARS.map((pillar) => (
              <div key={pillar.title.en}>
                <h3
                  className={`text-lg font-semibold text-[#DEC07D] ${
                    language === 'hi' ? 'font-display-hi' : 'font-display-en'
                  }`}
                >
                  {pillar.title[language]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F8F7F2]/85">
                  {pillar.description[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Simple 5-Step Process */}
      <section
        id="process"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            kicker={
              language === 'hi'
                ? 'निर्माण प्रक्रिया'
                : 'From Spice to Pack'
            }
            title={
              language === 'hi'
                ? 'पाँच सरल और स्वच्छ चरण'
                : 'Five Careful Steps'
            }
            language={language}
          />
          <button
            type="button"
            onClick={() => navigate('/quality')}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#13402A] hover:text-[#6A1B1F]"
          >
            <span>
              {language === 'hi' ? 'गुणवत्ता विवरण' : 'Quality & process'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ol className="mt-10 divide-y divide-[#DDD6C4] border-y border-[#DDD6C4]">
          {MANUFACTURING_STEPS.map((step) => (
            <li
              key={step.number}
              className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <span className="font-display-en text-xl font-semibold tabular-nums text-[#B08C45] sm:col-span-2">
                {step.number}.
              </span>
              <h3
                className={`text-lg font-semibold text-[#13402A] sm:col-span-4 ${
                  language === 'hi' ? 'font-display-hi' : 'font-display-en'
                }`}
              >
                {step.title[language]}
              </h3>
              <p className="text-sm leading-relaxed text-[#565B53] sm:col-span-6">
                {step.description[language]}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 8. Zaika Zone — North Indian Recipes Slider */}
      <ZaikaZoneSection />

      {/* 9. Direct WhatsApp Banner */}
      <section className="bg-[#0D2D1E] text-[#FFFFFF]">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#DEC07D]">
            {language === 'hi' ? 'सीधा संपर्क' : 'Direct Enquiry'}
          </p>
          <h2
            className={`mt-3 text-3xl font-semibold leading-tight text-[#FFFFFF] sm:text-4xl ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? 'दरों की पुष्टि या कस्टम पैकिंग के लिए सीधे व्हाट्सएप करें।'
              : 'Need today’s bulk rates or custom branded packing?'}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#F8F7F2]/80 sm:text-base">
            {language === 'hi'
              ? 'घरेलू ग्राहक, खुदरा विक्रेता और डिस्ट्रीब्यूटर सीधे एक क्लिक में हमारी टीम से जुड़ें।'
              : 'Home cooks, retailers, and distributors can message our enquiry desk directly.'}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#B08C45] px-7 py-3 text-sm font-semibold tracking-[0.05em] uppercase text-[#0D2D1E] transition-colors duration-150 hover:bg-[#DEC07D]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>ENQUIRE ON WHATSAPP</span>
            </a>
          </div>
          <p className="mt-4 text-xs text-[#F8F7F2]/65">
            {BRAND_CONFIG.whatsapp.note[language]}
          </p>
        </div>
      </section>

      {/* 10. Clean Contact Section */}
      <section
        id="contact"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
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
                  : 'Share your product or trade question below, or call and WhatsApp us directly on +91 9122433365. Email and office address are pending final update.'
              }
              language={language}
            />

            <dl className="mt-8 space-y-5 border-t border-[#DDD6C4] pt-6 text-sm">
              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#13402A]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-medium text-[#1F2420]">
                    {language === 'hi' ? 'फ़ोन एवं व्हाट्सएप' : 'Phone & WhatsApp'}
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
                    {language === 'hi' ? 'पता' : 'Location'}
                  </dt>
                  <dd className="mt-0.5 text-[#565B53]">
                    {BRAND_CONFIG.contact.location[language]}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
