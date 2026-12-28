import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ContactForm } from '../components/contact/ContactForm';
import { CategoryCard } from '../components/products/CategoryCard';
import { ProductCard } from '../components/products/ProductCard';
import { LanguageToggle } from '../components/ui/LanguageToggle';
import { ResilientImage } from '../components/ui/ResilientImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useApp } from '../context/AppContext';
import { BRAND_CONFIG } from '../data/brand';
import {
  MANUFACTURING_STEPS,
  PURITY_PILLARS,
  RECIPES,
  WHY_CHOOSE_ITEMS,
} from '../data/content';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export function HomePage() {
  const { language, navigate } = useApp();
  const whatsappUrl = getGeneralWhatsAppUrl(language);
  const featuredProducts = PRODUCTS.filter(
    (item) => item.featured && item.displayStatus === 'active'
  );
  const leadRecipe = RECIPES[0];
  const secondaryRecipes = RECIPES.slice(1);

  return (
    <div className="animate-fade-settle">
      {/* 2. Premium Bilingual Hero Section */}
      <section className="relative overflow-hidden border-b border-[#DFD5C5] bg-[#F6F0E5]">
        {/* Full-bleed desktop editorial photography behind measured left scrim */}
        <div className="absolute inset-0 hidden lg:block">
          <img
            src={BRAND_CONFIG.media.hero}
            alt="Whole spices and brass bowls of turmeric, red chilli, and coriander powder on warm travertine stone"
            loading="eager"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-right"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#F6F0E5] via-[#F6F0E5]/95 to-[#F6F0E5]/10"
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
          <div className="max-w-xl">
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <LanguageToggle compact />
              <span className="text-xs font-medium text-[#5F5953]">
                {BRAND_CONFIG.market[language]}
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                {language === 'hi' ? 'भारतीय मसाले' : 'Indian Spices'}
              </span>
            </div>

            <h1 className="font-display-en text-4xl font-semibold leading-[1.1] tracking-tight text-[#641F2B] sm:text-5xl lg:text-[3.5rem]">
              {BRAND_CONFIG.tagline.en}
            </h1>
            <p className="mt-3 font-display-hi text-2xl font-medium leading-snug text-[#343C2D] sm:text-3xl">
              {BRAND_CONFIG.tagline.hi}
            </p>

            <p className="mt-6 text-base leading-relaxed text-[#34302D] sm:text-lg">
              {BRAND_CONFIG.heroSubcopy.en}
            </p>
            <p className="mt-2 font-body-hi text-base leading-relaxed text-[#5F5953]">
              {BRAND_CONFIG.heroSubcopy.hi}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#641F2B] px-6 py-3 text-sm font-semibold tracking-[0.06em] uppercase text-[#FFFFFF] transition-colors duration-150 hover:bg-[#4B151F]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">ENQUIRE ON WHATSAPP</span>
              </a>

              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/products');
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#34302D] underline decoration-[#C99A38] underline-offset-4 transition-colors hover:text-[#641F2B]"
              >
                <span>
                  {language === 'hi' ? 'उत्पाद देखें' : 'Explore products'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Mobile & Tablet Hero Photography Frame */}
          <div className="mt-10 overflow-hidden rounded-lg border border-[#DFD5C5] lg:hidden">
            <ResilientImage
              src={BRAND_CONFIG.media.hero}
              alt="Whole spices and brass bowls of turmeric, red chilli, and coriander powder on warm travertine stone"
              loading="eager"
              fallbackLabel="Mishra Spices"
              className="aspect-[16/10] w-full"
            />
          </div>
        </div>
      </section>

      {/* 3. Product Categories Section */}
      <section
        id="categories"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker={language === 'hi' ? 'उत्पाद श्रेणियाँ' : 'Shop by Category'}
            title={
              language === 'hi'
                ? 'हर भारतीय रसोई के लिए तीन मूल श्रेणियाँ'
                : 'Three Essential Categories for Indian Kitchens'
            }
            description={
              language === 'hi'
                ? 'तड़के के लिए खड़े मसाले, रोज़ाना के पिसे मसाले और खास व्यंजनों के लिए संतुलित ब्लेंडेड मसाले।'
                : 'Whole spices for tempering, everyday powdered staples, and balanced traditional blends.'
            }
            language={language}
          />
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#641F2B] transition-colors hover:text-[#4B151F]"
          >
            <span>
              {language === 'hi' ? 'सभी उत्पाद देखें' : 'View full catalogue'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {PRODUCT_CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* 4. Featured Products Section */}
      <section
        id="featured-products"
        className="border-y border-[#DFD5C5] bg-[#EDE4D4]/55"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              kicker={language === 'hi' ? 'प्रमुख उत्पाद' : 'Featured Products'}
              title={
                language === 'hi'
                  ? 'रोज़मर्रा के मसालों का हमारा नमूना संग्रह'
                  : 'Everyday Staples from Our Sample Range'
              }
              description={
                language === 'hi'
                  ? 'नीचे दिखाए गए उत्पाद और पैक साइज़ नमूना विवरण हैं। आधिकारिक पुष्टि के बाद ये अपडेट होंगे—कीमत या उपलब्धता के लिए व्हाट्सएप पर पूछें।'
                  : 'Products and pack sizes shown below are clearly marked sample entries awaiting final confirmation. Reach us on WhatsApp for availability.'
              }
              language={language}
            />
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#641F2B] underline decoration-[#C99A38] underline-offset-4 hover:text-[#4B151F]"
            >
              <span>
                {language === 'hi' ? 'संपूर्ण सूची देखें' : 'Browse all products'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. About Mishra Spices */}
      <section
        id="about"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ResilientImage
              src={BRAND_CONFIG.media.manufacturing}
              alt="Clean stainless steel trays holding whole turmeric rhizomes, cumin seeds, and dried red chillies beside a grinding stone"
              fallbackLabel={BRAND_CONFIG.name[language]}
              className="aspect-[16/10] w-full rounded-lg border border-[#DFD5C5] lg:h-full lg:aspect-auto"
            />
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <SectionHeading
              kicker={language === 'hi' ? 'हमारे बारे में' : 'About Mishra Spices'}
              title={
                language === 'hi'
                  ? 'पारंपरिक भारतीय स्वाद, आधुनिक स्पष्टता के साथ।'
                  : 'Traditional Indian Flavours, Presented with Clarity.'
              }
              language={language}
            />
            <p className="mt-5 text-base leading-relaxed text-[#34302D]">
              {language === 'hi'
                ? 'मिश्रा मसाले भारतीय घरों की रसोई के लिए खड़े मसालों, पिसे मसालों और ब्लेंडेड मसालों की विश्वसनीय श्रृंखला तैयार करने पर केंद्रित है। हमारा दृष्टिकोण सरल है: प्राकृतिक सुगंध का सम्मान, स्वच्छ रखरखाव और ग्राहकों से ईमानदार संवाद।'
                : 'Mishra Spices focuses on whole spices, powdered spices, and blended masalas shaped for everyday Indian cooking. Our approach is straightforward: respect natural aroma, maintain clean handling practices, and speak honestly with every household and buyer.'}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#5F5953]">
              {language === 'hi'
                ? 'इस पहले चरण की वेबसाइट का उद्देश्य आपको हमारे ब्रांड और श्रेणियों से परिचित कराना तथा व्हाट्सएप के माध्यम से सीधी बातचीत शुरू करना है।'
                : 'This Stage 1 website introduces our product categories and philosophy while giving households, retailers, and distributors a direct line to enquire on WhatsApp.'}
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#641F2B] px-5 py-2.5 text-sm font-medium text-[#641F2B] transition-colors hover:bg-[#641F2B] hover:text-[#FFFFFF]"
              >
                <span>
                  {language === 'hi'
                    ? 'मिश्रा मसाले के बारे में और पढ़ें'
                    : 'Read more about us'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Our Promise of Purity */}
      <section className="bg-[#641F2B] text-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            theme="dark"
            kicker={language === 'hi' ? 'हमारा संकल्प' : 'Our Promise of Purity'}
            title={
              language === 'hi'
                ? 'विश्वास जो साफ़ प्रक्रिया और सीधी बात से बनता है।'
                : 'Trust Built on Careful Handling and Straight Answers.'
            }
            description={
              language === 'hi'
                ? 'हम किसी भी काल्पनिक प्रमाणपत्र या अतिशयोक्तिपूर्ण दावे का उपयोग नहीं करते। हमारी प्राथमिकता स्वच्छता, प्राकृतिक स्वाद और पारदर्शी जानकारी है।'
                : 'Rather than relying on invented badges or exaggerated claims, we focus on four practical standards behind every enquiry.'
            }
            language={language}
          />

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-[#F6F0E5]/20 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {PURITY_PILLARS.map((pillar) => (
              <div key={pillar.title.en}>
                <h3
                  className={`text-lg font-semibold text-[#E3C16E] ${
                    language === 'hi' ? 'font-display-hi' : 'font-display-en'
                  }`}
                >
                  {pillar.title[language]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F6F0E5]/85">
                  {pillar.description[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Manufacturing & Processing Journey */}
      <section
        id="process"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker={
              language === 'hi'
                ? 'निर्माण प्रक्रिया'
                : 'Manufacturing & Processing'
            }
            title={
              language === 'hi'
                ? 'कच्चे मसाले से आपकी रसोई तक पाँच स्पष्ट चरण'
                : 'Five Careful Steps from Whole Spice to Sealed Pack'
            }
            language={language}
          />
          <button
            type="button"
            onClick={() => navigate('/quality')}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#641F2B] hover:text-[#4B151F]"
          >
            <span>
              {language === 'hi'
                ? 'पूरी प्रक्रिया समझें'
                : 'View quality & process'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ol className="mt-12 divide-y divide-[#DFD5C5] border-y border-[#DFD5C5]">
          {MANUFACTURING_STEPS.map((step) => (
            <li
              key={step.number}
              className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <span className="font-display-en text-2xl font-medium tabular-nums text-[#C99A38] sm:col-span-2">
                {step.number}.
              </span>
              <h3
                className={`text-xl font-semibold text-[#34302D] sm:col-span-4 ${
                  language === 'hi' ? 'font-display-hi' : 'font-display-en'
                }`}
              >
                {step.title[language]}
              </h3>
              <p className="text-sm leading-relaxed text-[#5F5953] sm:col-span-6">
                {step.description[language]}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 8. Why Choose Mishra Spices */}
      <section className="border-y border-[#DFD5C5] bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            kicker={
              language === 'hi' ? 'हमें क्यों चुनें' : 'Why Choose Mishra Spices'
            }
            title={
              language === 'hi'
                ? 'सादा भरोसा, हर दिन के खाने के लिए।'
                : 'Dependable Basics for Everyday Cooking.'
            }
            language={language}
          />

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.number}
                className="flex items-start gap-5 border-t border-[#DFD5C5] pt-6"
              >
                <span className="font-display-en text-lg font-medium tabular-nums text-[#C99A38]">
                  {item.number}
                </span>
                <div>
                  <h3
                    className={`text-lg font-semibold text-[#641F2B] ${
                      language === 'hi' ? 'font-display-hi' : 'font-display-en'
                    }`}
                  >
                    {item.title[language]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5F5953]">
                    {item.description[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Recipes & Usage Inspiration */}
      <section
        id="recipes"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <SectionHeading
          kicker={
            language === 'hi'
              ? 'रसोई में उपयोग'
              : 'Recipes & Usage Inspiration'
          }
          title={
            language === 'hi'
              ? 'रोज़ के व्यंजनों में मसालों का संतुलित इस्तेमाल'
              : 'Simple Ways to Use Our Spices Every Day'
          }
          language={language}
        />

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Featured Recipe with Bespoke Kitchen Photography */}
          <article className="overflow-hidden rounded-lg border border-[#DFD5C5] bg-[#FFFFFF] lg:col-span-7">
            <ResilientImage
              src={BRAND_CONFIG.media.recipe}
              alt="Yellow dal tadka in a hammered bronze handi garnished with roasted cumin and whole red chilli beside flatbread and spice bowls"
              fallbackLabel={leadRecipe.title[language]}
              className="aspect-[4/3] w-full border-b border-[#DFD5C5]/70"
            />
            <div className="p-6 sm:p-8">
              <p className="text-xs text-[#5F5953]">
                {leadRecipe.subtitle[language]}
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                {leadRecipe.prepNote[language]}
              </p>
              <h3
                className={`mt-2 text-2xl font-semibold text-[#641F2B] ${
                  language === 'hi' ? 'font-display-hi' : 'font-display-en'
                }`}
              >
                {leadRecipe.title[language]}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5F5953] sm:text-base">
                {leadRecipe.description[language]}
              </p>
              <p className="mt-5 border-t border-[#DFD5C5]/80 pt-4 text-xs text-[#34302D]">
                <span className="font-semibold text-[#641F2B]">
                  {language === 'hi' ? 'उपयुक्त मसाले: ' : 'Spices used: '}
                </span>
                {leadRecipe.spicesUsed[language]}
              </p>
            </div>
          </article>

          {/* Secondary Editorial Recipe Notes */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            {secondaryRecipes.map((recipe) => (
              <article
                key={recipe.id}
                className="flex flex-1 flex-col justify-center rounded-lg border border-[#DFD5C5] bg-[#FFFFFF] p-6 sm:p-8"
              >
                <p className="text-xs text-[#5F5953]">
                  {recipe.subtitle[language]}
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  {recipe.prepNote[language]}
                </p>
                <h3
                  className={`mt-2 text-xl font-semibold text-[#641F2B] ${
                    language === 'hi' ? 'font-display-hi' : 'font-display-en'
                  }`}
                >
                  {recipe.title[language]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5F5953]">
                  {recipe.description[language]}
                </p>
                <p className="mt-5 border-t border-[#DFD5C5]/80 pt-4 text-xs text-[#34302D]">
                  <span className="font-semibold text-[#641F2B]">
                    {language === 'hi' ? 'उपयुक्त मसाले: ' : 'Spices used: '}
                  </span>
                  {recipe.spicesUsed[language]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Large WhatsApp Enquiry CTA */}
      <section className="bg-[#343C2D] text-[#FFFFFF]">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#E3C16E]">
            {language === 'hi' ? 'सीधा संपर्क' : 'Direct Enquiry'}
          </p>
          <h2
            className={`mt-3 text-3xl font-semibold leading-tight text-[#FFFFFF] sm:text-4xl ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? 'पैक साइज़, उपलब्धता या थोक पूछताछ के लिए व्हाट्सएप पर जुड़ें।'
              : 'Questions about pack sizes, retail supply, or availability?'}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#F6F0E5]/85">
            {language === 'hi'
              ? 'घरेलू ग्राहक, खुदरा विक्रेता और डिस्ट्रीब्यूटर सीधे एक क्लिक में हमारी टीम को संदेश भेज सकते हैं।'
              : 'Home cooks, retailers, and distributors can message the Mishra Spices desk directly with a pre-filled enquiry.'}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#C99A38] px-7 py-3 text-sm font-semibold tracking-[0.05em] uppercase text-[#1F1C19] transition-colors duration-150 hover:bg-[#dfb350]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>ENQUIRE ON WHATSAPP</span>
            </a>
          </div>
          <p className="mt-4 text-xs text-[#F6F0E5]/65">
            {BRAND_CONFIG.whatsapp.note[language]}
          </p>
        </div>
      </section>

      {/* 11. Contact Section */}
      <section
        id="contact"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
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
                  : 'Share your product or trade question below. We keep our placeholder contact notes transparent until official numbers are updated.'
              }
              language={language}
            />

            <dl className="mt-8 space-y-5 border-t border-[#DFD5C5] pt-6 text-sm">
              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#641F2B]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-medium text-[#34302D]">
                    {language === 'hi' ? 'फ़ोन एवं व्हाट्सएप' : 'Phone & WhatsApp'}
                  </dt>
                  <dd className="mt-0.5 tabular-nums text-[#5F5953]">
                    {BRAND_CONFIG.contact.phoneDisplay}{' '}
                    <span className="text-xs">
                      ({language === 'hi' ? 'प्लेसहोल्डर' : 'placeholder'})
                    </span>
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
                    {language === 'hi' ? 'पता' : 'Location'}
                  </dt>
                  <dd className="mt-0.5 text-[#5F5953]">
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
