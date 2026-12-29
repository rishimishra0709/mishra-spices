import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BRAND_CONFIG } from '../../data/brand';

/**
 * Asymmetric 5-card bento showcase inspired by Rakesh Masala's flagship grid:
 * Left tall card | Center-top wide card + 2 center-bottom cards | Right tall card.
 * Uses Mishra Spices' Maroon, Forest Green & Gold accents with 100% honest copy.
 */
export function BrandBentoGrid() {
  const { language, navigate } = useApp();

  return (
    <section
      aria-label={language === 'hi' ? 'मिश्रा मसाले की पहचान' : 'Brand highlights'}
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
        {/* Left Tall Card: Heritage & Foundation */}
        <article className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl bg-[#13402A] p-7 text-[#FFFFFF] shadow-sm md:col-span-1 lg:col-span-3 lg:row-span-2 lg:min-h-[460px]">
          <img
            src={BRAND_CONFIG.media.wholeSpices}
            alt={language === 'hi' ? 'भारतीय खड़े मसाले' : 'Aromatic whole Indian spices'}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D2D1E] via-[#13402A]/72 to-[#13402A]/25" />
          <div className="relative z-10">
            <h2
              className={`text-2xl font-bold text-[#FFFFFF] sm:text-3xl ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {language === 'hi' ? 'हमारा आधार' : 'Foundation'}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#FFFFFF]/88">
              {language === 'hi'
                ? '30 प्रमुख खड़े, पिसे और ब्लेंडेड मसाले — बिना बनावटी दावों के शुद्धता, सुगंध और सीधी बात पर आधारित।'
                : '30 essential whole, ground, and blended spices built on careful sourcing, honest labelling, and direct relationships across India.'}
            </p>
            <button
              type="button"
              onClick={() => navigate('/about')}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#E5BE5C] px-4 py-2 text-xs font-bold text-[#4B0F13] transition-colors hover:bg-[#F3D993]"
            >
              <span>{language === 'hi' ? 'हमारी कहानी' : 'Know Our Story'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Center-Top Wide Card: Who we are? */}
        <article className="group relative flex min-h-[240px] flex-col justify-center overflow-hidden rounded-3xl bg-[#4B0F13] p-7 text-[#FFFFFF] shadow-sm md:col-span-1 lg:col-span-6 lg:row-span-1 lg:p-8">
          <img
            src={BRAND_CONFIG.media.promoBulkSacks}
            alt={language === 'hi' ? 'थोक मसाले' : 'Bulk spice sacks'}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3D0C10]/94 via-[#6A1B1F]/76 to-[#3D0C10]/25" />
          <div className="relative z-10 max-w-md">
            <h2
              className={`text-2xl font-bold text-[#FFFFFF] sm:text-3xl ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {language === 'hi' ? 'हम कौन हैं?' : 'Who we are?'}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#FFFFFF]/90">
              {language === 'hi'
                ? 'भारतीय रसोई, रेस्तरां, होटलों और थोक व्यापारियों का विश्वसनीय मसाला साथी — बिना MOQ लूज़ बल्क सप्लाई के साथ।'
                : 'A transparent Indian spice supplier serving home kitchens, kirana stores, hotels, caterers, and wholesale traders with zero-MOQ loose bulk supply.'}
            </p>
            <button
              type="button"
              onClick={() => navigate('/about')}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#E5BE5C] px-4 py-2 text-xs font-bold text-[#4B0F13] transition-colors hover:bg-[#F3D993]"
            >
              <span>{language === 'hi' ? 'हमारे बारे में' : 'About Us'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Right Tall Card: Custom Branded Packing */}
        <article className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl bg-[#3D0C10] p-7 text-[#FFFFFF] shadow-sm md:col-span-2 lg:col-span-3 lg:row-span-2 lg:min-h-[460px]">
          <img
            src={BRAND_CONFIG.media.promoCustomPacking}
            alt={language === 'hi' ? 'कस्टम ब्रांडेड पैकिंग' : 'Custom branded spice pouches'}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3D0C10] via-[#6A1B1F]/70 to-[#3D0C10]/20" />
          <div className="relative z-10">
            <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#E5BE5C]">
              {language === 'hi' ? 'प्राइवेट लेबल' : 'Private Label'}
            </p>
            <h2
              className={`mt-1 text-2xl font-bold text-[#FFFFFF] sm:text-3xl ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {language === 'hi'
                ? 'आपका अपना ब्रांड पैक'
                : 'Custom Branded Packing'}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#FFFFFF]/88">
              {language === 'hi'
                ? 'अपने ब्रांड नाम और डिज़ाइन में मसाले पैक कराएँ। नए व बढ़ते खाद्य व्यवसायों के लिए सीधी सुविधा।'
                : 'Launch or scale spices under your own label and packaging. Applicable MOQ shared directly on WhatsApp or call.'}
            </p>
            <button
              type="button"
              onClick={() => navigate('/wholesale')}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#E5BE5C] px-4 py-2 text-xs font-bold text-[#4B0F13] transition-colors hover:bg-[#F3D993]"
            >
              <span>{language === 'hi' ? 'और जानें' : 'Know More'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Center-Bottom Left Card: What we do? */}
        <article className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl border border-[#E5DCD0] bg-[#FAF7F2] p-6 shadow-sm lg:col-span-3">
          <div className="relative z-10 max-w-[78%]">
            <h3
              className={`text-xl font-bold text-[#6A1B1F] sm:text-2xl ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {language === 'hi' ? 'हम क्या करते हैं?' : 'What we do?'}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#5C524E] sm:text-sm">
              {language === 'hi'
                ? 'पिसे मसाले, खड़े मसाले और ब्लेंडेड मसालों की संपूर्ण रेंज — 7 प्रकाशित थोक दरों सहित।'
                : '30 whole, ground & blended spices with transparent ₹/kg indicative rates and instant PDF catalogue.'}
            </p>
          </div>
          <img
            src={BRAND_CONFIG.media.packGaramMasala}
            alt=""
            loading="lazy"
            className="pointer-events-none absolute -bottom-3 -right-3 h-32 w-24 rotate-6 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
          />
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="relative z-10 mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#6A1B1F] px-4 py-2 text-xs font-bold text-[#FFFFFF] transition-colors hover:bg-[#4B0F13]"
          >
            <span>{language === 'hi' ? 'यहाँ देखें' : 'Explore Here'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </article>

        {/* Center-Bottom Right Card: How we do? */}
        <article className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl bg-[#1F1B1A] p-6 text-[#FFFFFF] shadow-sm lg:col-span-3">
          <img
            src={BRAND_CONFIG.media.manufacturing}
            alt={language === 'hi' ? 'मसाला निर्माण प्रक्रिया' : 'Spice sorting and grinding process'}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#4B0F13]/92 via-[#6A1B1F]/65 to-transparent" />
          <div className="relative z-10">
            <h3
              className={`text-xl font-bold text-[#FFFFFF] sm:text-2xl ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {language === 'hi' ? 'हम कैसे करते हैं?' : 'How we do?'}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#FFFFFF]/88 sm:text-sm">
              {language === 'hi'
                ? 'स्रोत, सफाई, नियंत्रित पिसाई, मिश्रण और स्वच्छ पैकेजिंग के पाँच अनुशासित चरण।'
                : 'Five disciplined steps — selection, cleaning, grinding, aroma blending, and neat sealed packing.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/quality')}
            className="relative z-10 mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#E5BE5C] px-4 py-2 text-xs font-bold text-[#4B0F13] transition-colors hover:bg-[#F3D993]"
          >
            <span>{language === 'hi' ? 'प्रक्रिया जानें' : 'Learn More'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </article>
      </div>
    </section>
  );
}
