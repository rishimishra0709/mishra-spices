import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MANUFACTURING_STEPS } from '../../data/content';
import { BrandLogo } from '../ui/BrandLogo';

/**
 * Full-width deep royal maroon wavy gold timeline banner inspired by Rakesh Masala's
 * signature heritage banner — faithfully representing Mishra Spices' 5 real process steps.
 */
export function ProcessTimelineBanner() {
  const { language, navigate } = useApp();

  return (
    <section
      id="process"
      className="bg-maroon-royal relative overflow-hidden py-16 text-[#FFFFFF] sm:py-20"
    >
      {/* Subtle decorative rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#E5BE5C]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-96 w-96 rounded-full border border-[#E5BE5C]/12"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Top Row: Heritage Seal + Heading + Crest */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#E5BE5C]">
              {language === 'hi'
                ? 'स्रोत • सफाई • पिसाई • विश्वास'
                : 'PURITY • AROMA • CARE • HONESTY'}
            </p>
            <h2
              className={`mt-2 text-3xl font-bold leading-tight text-[#FFFFFF] sm:text-4xl lg:text-5xl ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {language === 'hi'
                ? 'खड़े दाने से सीलबंद पैक तक की '
                : 'Our Five-Step '}
              <span className="italic font-semibold text-[#E5BE5C]">
                {language === 'hi' ? 'साफ़ यात्रा' : 'Spice Journey'}
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#FFFFFF]/82 sm:text-base">
              {language === 'hi'
                ? 'कोई बनावटी स्कोर नहीं — केवल स्वच्छ रखरखाव, प्राकृतिक सुगंध और सीधी जानकारी।'
                : 'No exaggerated claims — just hygienic handling, measured aroma balance, and sealed packs built for everyday cooking.'}
            </p>
          </div>

          <div className="hidden shrink-0 items-center justify-center rounded-full border-2 border-[#E5BE5C]/50 bg-[#FAF7F2] p-1.5 shadow-xl md:flex">
            <BrandLogo
              variant="crest"
              alt="Mishra Spices crest"
              className="h-28 w-28 lg:h-32 lg:w-32"
            />
          </div>
        </div>

        {/* Horizontal Wavy Gold Connector (Desktop) */}
        <div className="relative mt-12">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 60"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none hidden h-12 w-full lg:block"
          >
            <path
              d="M0,30 C150,0 300,60 450,30 C600,0 750,60 900,30 C1050,0 1125,45 1200,30"
              stroke="#E5BE5C"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              opacity="0.7"
            />
          </svg>

          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:-mt-9 lg:grid-cols-5 lg:gap-5">
            {MANUFACTURING_STEPS.map((step) => (
              <li
                key={step.number}
                className="relative flex flex-col rounded-2xl border border-[#E5BE5C]/25 bg-[#3D0C10]/65 p-5 backdrop-blur-xs transition-colors hover:border-[#E5BE5C]/65"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E5BE5C] font-display-en text-sm font-bold tabular-nums text-[#4B0F13] shadow-md">
                  {step.number}
                </span>
                <h3
                  className={`mt-4 text-base font-bold text-[#F3D993] ${
                    language === 'hi' ? 'font-display-hi' : 'font-display-en'
                  }`}
                >
                  {step.title[language]}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#FFFFFF]/82">
                  {step.description[language]}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/quality')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E5BE5C] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-[#4B0F13] transition-colors hover:bg-[#F3D993]"
          >
            <span>
              {language === 'hi'
                ? 'गुणवत्ता प्रक्रिया विस्तार से देखें'
                : 'Explore Quality & Process'}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
