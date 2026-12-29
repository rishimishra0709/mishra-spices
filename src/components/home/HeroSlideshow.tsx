import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BRAND_CONFIG, type BilingualText } from '../../data/brand';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';

interface HeroSlide {
  id: string;
  src: string;
  alt: BilingualText;
  eyebrow: BilingualText;
  headlineStart: BilingualText;
  headlineAccent: BilingualText;
  subtitle: BilingualText;
  theme: 'maroon' | 'forest';
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'signature',
    src: BRAND_CONFIG.media.promoBulkSacks,
    alt: {
      en: 'Burlap sacks overflowing with golden turmeric, crimson red chilli, cumin seeds, green cardamom, and black pepper',
      hi: 'जूट की बोरियों में हल्दी, लाल मिर्च, जीरा, इलायची और काली मिर्च',
    },
    eyebrow: {
      en: 'PAN INDIA · PURE & HONEST SPICES',
      hi: 'संपूर्ण भारत · शुद्ध और असली मसाले',
    },
    headlineStart: { en: 'Swaad Jo Reh', hi: 'शुद्ध मसाले,' },
    headlineAccent: { en: 'Jaye Yaad.', hi: 'असली स्वाद।' },
    subtitle: BRAND_CONFIG.heroSubcopy,
    theme: 'maroon',
  },
  {
    id: 'custom-packing',
    src: BRAND_CONFIG.media.promoCustomPacking,
    alt: {
      en: 'Matte maroon, forest green, and kraft spice pouches arranged with brass bowls of whole and ground spices',
      hi: 'पीतल के कटोरों में मसालों के साथ मैरून और हरे रंग के मसाला पाउच',
    },
    eyebrow: {
      en: 'PRIVATE LABEL · NO MOQ LOOSE BULK',
      hi: 'कस्टम पैकिंग · लूज़ बल्क पर कोई MOQ नहीं',
    },
    headlineStart: { en: 'Your Brand,', hi: 'आपका ब्रांड,' },
    headlineAccent: { en: 'Our Spices.', hi: 'हमारी शुद्धता।' },
    subtitle: BRAND_CONFIG.commercialTerms.customPackingSummary,
    theme: 'forest',
  },
  {
    id: 'aromatics',
    src: BRAND_CONFIG.media.heroWholeAromatics,
    alt: {
      en: 'Whole green cardamom pods, star anise, cinnamon quills, cloves, mace, and black peppercorns in warm sunlight',
      hi: 'हरी इलायची, चक्रफूल, दालचीनी, लौंग, जावित्री और काली मिर्च',
    },
    eyebrow: {
      en: '30 ESSENTIAL INDIAN SPICES',
      hi: '30 प्रमुख भारतीय मसाले',
    },
    headlineStart: { en: 'Crafted For', hi: 'हर रसोई का' },
    headlineAccent: { en: 'Every Kitchen.', hi: 'सच्चा भरोसा।' },
    subtitle: {
      en: 'From everyday turmeric, chilli, and coriander to rich garam masala and whole aromatics — ready for homes, hotels, and trade.',
      hi: 'रोज़मर्रा की हल्दी, मिर्च, धनिया से लेकर खुशबूदार गरम मसाले और खड़े मसालों तक — घर, होटल और व्यापार के लिए।',
    },
    theme: 'maroon',
  },
  {
    id: 'ground',
    src: BRAND_CONFIG.media.heroGoldenTurmeric,
    alt: {
      en: 'Luminous golden turmeric, crimson red chilli, earthy coriander, and roasted cumin in hammered brass bowls',
      hi: 'पीतल के कटोरों में सुनहरी हल्दी, लाल मिर्च, धनिया और भुना जीरा पाउडर',
    },
    eyebrow: {
      en: 'TRANSPARENT BULK RATES',
      hi: 'पारदर्शी थोक दरें',
    },
    headlineStart: { en: 'Direct Rates,', hi: 'सीधी दरें,' },
    headlineAccent: { en: 'Straight Answers.', hi: 'सीधा संपर्क।' },
    subtitle: {
      en: 'Explore 7 published ₹/kg indicative rates and request live quotes on WhatsApp for all 30 spices. Free shipping on orders up to ₹649.',
      hi: '7 प्रकाशित ₹/किग्रा दरें देखें और सभी 30 मसालों के लिए व्हाट्सएप पर सीधी दर पूछें। ₹649 तक के ऑर्डर पर मुफ़्त शिपिंग।',
    },
    theme: 'forest',
  },
];

const HERO_METRICS = [
  { value: 30, suffix: '+', label: { en: 'Catalogue Spices', hi: 'कुल मसाले' } },
  { value: 3, suffix: '', label: { en: 'Core Categories', hi: 'प्रमुख श्रेणियाँ' } },
  { value: 7, suffix: '', label: { en: 'Published ₹/kg Rates', hi: 'प्रकाशित दरें' } },
  { value: 0, suffix: ' MOQ', label: { en: 'Loose Bulk Supply', hi: 'लूज़ बल्क पर' } },
];

const SLIDE_INTERVAL_MS = 5800;

function AnimatedNumber({ target }: { target: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (
      target === 0 ||
      (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      setCount(target);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return <>{count}</>;
}

export function HeroSlideshow() {
  const { language, navigate } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeSlide = HERO_SLIDES[activeIndex];
  const whatsappUrl = getGeneralWhatsAppUrl(language);

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      aria-label={
        language === 'hi'
          ? 'मिश्रा मसाले मुख्य परिचय'
          : 'Mishra Spices hero showcase'
      }
      className="relative overflow-hidden bg-[#3D0C10] text-[#FFFFFF]"
    >
      {/* Full-Bleed Animated Spice Photography */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-[1100ms] ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt[language]}
                loading={index === 0 ? 'eager' : 'lazy'}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover object-center ${
                  isActive && !isPaused ? 'animate-hero-ken-burns' : 'scale-[1.03]'
                }`}
              />
            </div>
          );
        })}

        {/* Dramatic Maroon / Forest Royal Editorial Scrim */}
        <div
          className={`absolute inset-0 transition-colors duration-700 ${
            activeSlide.theme === 'forest'
              ? 'bg-gradient-to-r from-[#0B2619]/94 via-[#13402A]/78 to-[#0B2619]/22'
              : 'bg-gradient-to-r from-[#3D0C10]/94 via-[#6A1B1F]/76 to-[#3D0C10]/20'
          }`}
        />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#1F080A]/85 to-transparent" />
      </div>

      {/* Left / Right Translucent Carousel Arrows */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label={language === 'hi' ? 'पिछली स्लाइड' : 'Previous slide'}
        className="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFFFFF]/30 bg-[#1F1B1A]/35 text-[#FFFFFF] backdrop-blur-xs transition-colors hover:border-[#E5BE5C] hover:bg-[#E5BE5C] hover:text-[#4B0F13] md:inline-flex"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={handleNext}
        aria-label={language === 'hi' ? 'अगली स्लाइड' : 'Next slide'}
        className="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFFFFF]/30 bg-[#1F1B1A]/35 text-[#FFFFFF] backdrop-blur-xs transition-colors hover:border-[#E5BE5C] hover:bg-[#E5BE5C] hover:text-[#4B0F13] md:inline-flex"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-6 sm:pb-12 sm:pt-20 lg:px-14 lg:pt-24">
        <div key={activeSlide.id} className="animate-fade-settle max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E5BE5C]/45 bg-[#FFFFFF]/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] uppercase text-[#F3D993] backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E5BE5C]" aria-hidden="true" />
            <span>{activeSlide.eyebrow[language]}</span>
          </p>

          <h1
            className={`mt-5 text-[2.5rem] font-bold leading-[1.06] tracking-tight text-[#FFFFFF] sm:text-6xl lg:text-[4.25rem] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {activeSlide.headlineStart[language]}{' '}
            <span className="italic font-semibold text-[#E5BE5C]">
              {activeSlide.headlineAccent[language]}
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#FFFFFF]/90 sm:text-lg">
            {activeSlide.subtitle[language]}
          </p>

          {/* Dual Rakesh-Style Rounded CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#6A1B1F] px-6 py-3 text-xs font-bold tracking-[0.08em] uppercase text-[#FFFFFF] ring-1 ring-[#E5BE5C]/40 shadow-lg transition-all hover:bg-[#8A2429] hover:ring-[#E5BE5C]"
            >
              <span>
                {language === 'hi' ? 'उत्पाद देखें' : 'Explore Products'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#E5BE5C] px-6 py-3 text-xs font-bold tracking-[0.08em] uppercase text-[#4B0F13] shadow-lg transition-colors hover:bg-[#F3D993]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>
                {language === 'hi' ? 'व्हाट्सएप पूछताछ' : 'Enquire on WhatsApp'}
              </span>
            </a>

            <button
              type="button"
              onClick={() => navigate('/about')}
              className="inline-flex min-h-[44px] items-center justify-center gap-1 px-2 text-xs font-bold uppercase tracking-[0.08em] text-[#FFFFFF]/90 underline decoration-[#E5BE5C] underline-offset-4 transition-colors hover:text-[#E5BE5C]"
            >
              <span>{language === 'hi' ? 'हमारी कहानी' : 'Our Story'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom Stats Row + Slide Dots */}
        <div className="mt-12 flex flex-col gap-6 border-t border-[#FFFFFF]/20 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:flex sm:flex-wrap sm:items-center sm:gap-x-10">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label.en}>
                <dd className="font-display-en text-2xl font-bold tabular-nums text-[#E5BE5C] sm:text-3xl">
                  <AnimatedNumber target={metric.value} />
                  {metric.suffix}
                </dd>
                <dt className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#FFFFFF]/80">
                  {metric.label[language]}
                </dt>
              </div>
            ))}
          </dl>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused
                  ? language === 'hi'
                    ? 'स्लाइडशो चलाएँ'
                    : 'Play slideshow'
                  : language === 'hi'
                  ? 'स्लाइडशो रोकें'
                  : 'Pause slideshow'
              }
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#FFFFFF]/30 bg-[#FFFFFF]/10 text-[#FFFFFF] transition-colors hover:border-[#E5BE5C] hover:text-[#E5BE5C]"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>

            <div className="flex items-center gap-2" role="tablist">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 overflow-hidden rounded-full transition-all ${
                      isActive
                        ? 'w-10 bg-[#FFFFFF]/30'
                        : 'w-2.5 bg-[#FFFFFF]/40 hover:bg-[#E5BE5C]'
                    }`}
                  >
                    {isActive ? (
                      <span
                        key={`${slide.id}-${isPaused ? 'p' : 'r'}`}
                        className={`block h-full w-full rounded-full bg-[#E5BE5C] ${
                          isPaused ? '' : 'animate-hero-progress'
                        }`}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
