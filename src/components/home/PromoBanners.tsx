import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BRAND_CONFIG } from '../../data/brand';
import { getCustomPackingWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Dual side-by-side rounded promotional banners inspired by Rakesh Masala's mid-page callouts.
 */
export function PromoBanners() {
  const { language, navigate } = useApp();

  return (
    <section
      aria-label={language === 'hi' ? 'प्रमुख ऑफ़र व सेवाएँ' : 'Featured offers'}
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Left Banner: Soft Cream & Packshots */}
        <article className="group relative flex min-h-[240px] items-center overflow-hidden rounded-3xl border border-[#E5DCD0] bg-[#FAF7F2] p-7 sm:p-9">
          <div className="relative z-10 max-w-xs sm:max-w-sm">
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#13402A]">
              {language === 'hi' ? 'सीधा ऑर्डर लाभ' : 'Direct Supply Offer'}
            </p>
            <h3
              className={`mt-2 text-2xl font-bold leading-snug text-[#6A1B1F] sm:text-[1.75rem] ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {language === 'hi'
                ? 'असली मसाले, हर रसोई और व्यापार के लिए।'
                : 'Authentic Spices, Rich Taste, Made for Every Kitchen.'}
            </h3>
            <p className="mt-2 text-xs text-[#5C524E] sm:text-sm">
              {BRAND_CONFIG.commercialTerms.shippingOffer[language]}{' '}
              {language === 'hi' ? 'लूज़ बल्क पर कोई MOQ नहीं।' : 'Zero MOQ on loose bulk.'}
            </p>
            <button
              type="button"
              onClick={() => navigate('/products', { pricedOnly: true })}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#6A1B1F] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-colors hover:bg-[#4B0F13]"
            >
              <span>{language === 'hi' ? 'दरें देखें' : 'View Rates'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="pointer-events-none absolute -bottom-4 -right-2 hidden items-end sm:flex">
            <img
              src={BRAND_CONFIG.media.packTurmeric}
              alt=""
              loading="lazy"
              className="h-44 w-32 -rotate-6 object-contain drop-shadow-lg transition-transform duration-300 group-hover:-translate-y-1"
            />
            <img
              src={BRAND_CONFIG.media.packBiryaniMasala}
              alt=""
              loading="lazy"
              className="-ml-10 h-48 w-36 rotate-3 object-contain drop-shadow-xl transition-transform duration-300 group-hover:-translate-y-2"
            />
          </div>
        </article>

        {/* Right Banner: Rich Maroon Photo Banner (Custom Branded Packing) */}
        <article className="group relative flex min-h-[240px] items-center overflow-hidden rounded-3xl bg-[#4B0F13] p-7 text-[#FFFFFF] sm:p-9">
          <img
            src={BRAND_CONFIG.media.promoCustomPacking}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3D0C10]/95 via-[#6A1B1F]/80 to-[#3D0C10]/30" />

          <div className="relative z-10 max-w-sm">
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#E5BE5C]">
              {language === 'hi' ? 'कस्टम ब्रांडेड पैकिंग' : 'Custom Branded Packing'}
            </p>
            <h3
              className={`mt-2 text-2xl font-bold leading-snug text-[#FFFFFF] sm:text-[1.75rem] ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {language === 'hi'
                ? 'अपना खुद का मसाला ब्रांड शुरू करें।'
                : 'Pure Spices, Packed Under Your Own Brand Name.'}
            </h3>
            <p className="mt-2 text-xs text-[#FFFFFF]/85 sm:text-sm">
              {language === 'hi'
                ? 'कस्टम पैकिंग MOQ की जानकारी सीधे व्हाट्सएप पर पाएं।'
                : 'Tailored branding & packing options — enquire directly for MOQ details.'}
            </p>
            <a
              href={getCustomPackingWhatsAppUrl(language)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#E5BE5C] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.05em] text-[#4B0F13] transition-colors hover:bg-[#F3D993]"
            >
              <span>{language === 'hi' ? 'पूछताछ करें' : 'Enquire Now'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
