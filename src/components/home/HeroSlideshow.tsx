import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BRAND_CONFIG, type BilingualText, type Language } from '../../data/brand';

export interface HeroSlide {
  id: string;
  src: string;
  alt: BilingualText;
  caption: BilingualText;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'signature',
    src: BRAND_CONFIG.media.hero,
    alt: {
      en: 'Whole spices and brass bowls of golden turmeric, red chilli, and coriander powder on warm travertine stone',
      hi: 'गर्म पत्थर पर खड़े मसाले और पीतल के कटोरों में हल्दी, लाल मिर्च और धनिया पाउडर',
    },
    caption: {
      en: 'Signature Spices',
      hi: 'प्रमुख मसाले',
    },
  },
  {
    id: 'powdered',
    src: BRAND_CONFIG.media.heroGoldenTurmeric,
    alt: {
      en: 'Luminous golden turmeric powder, crimson red chilli, earthy coriander, and roasted cumin in hammered brass bowls',
      hi: 'पीतल के कटोरों में सुनहरी हल्दी, लाल मिर्च, धनिया और भुना जीरा पाउडर',
    },
    caption: {
      en: 'Ground Essentials',
      hi: 'पिसे मसाले',
    },
  },
  {
    id: 'whole',
    src: BRAND_CONFIG.media.heroWholeAromatics,
    alt: {
      en: 'Aromatic whole green cardamom pods, star anise, cinnamon quills, cloves, mace, and black peppercorns in warm sunlight',
      hi: 'हरी इलायची, चक्रफूल, दालचीनी, लौंग, जावित्री और काली मिर्च',
    },
    caption: {
      en: 'Whole Aromatics',
      hi: 'खड़े मसाले',
    },
  },
  {
    id: 'blended',
    src: BRAND_CONFIG.media.heroMasalaBlend,
    alt: {
      en: 'Freshly ground Indian garam masala in a dark stoneware bowl beside a brass mortar and pestle and dried red chillies',
      hi: 'पीतल के खलबत्ते और सूखी लाल मिर्च के साथ सुगंधित गरम मसाला',
    },
    caption: {
      en: 'Blended Masalas',
      hi: 'ब्लेंडेड मसाले',
    },
  },
];

const SLIDE_INTERVAL_MS = 5800;

interface HeroSlideshowProps {
  language: Language;
  children: React.ReactNode;
}

export function HeroSlideshow({ language, children }: HeroSlideshowProps) {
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

  return (
    <section
      aria-label={language === 'hi' ? 'मिश्रा मसाले मुख्य परिचय' : 'Mishra Spices hero showcase'}
      className="relative overflow-hidden border-b border-[#DDD6C4] bg-[#F8F7F2]"
    >
      {/* Animated Full-Bleed Spice Photography Layers */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt[language]}
                loading={index === 0 ? 'eager' : 'lazy'}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover object-[72%_center] sm:object-right ${
                  isActive && !isPaused ? 'animate-hero-ken-burns' : 'scale-[1.03]'
                }`}
              />
            </div>
          );
        })}

        {/* Measured Soft Ivory Scrim matching official logo canvas */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F7F2] via-[#F8F7F2]/92 to-[#F8F7F2]/25 sm:via-[#F8F7F2]/88 lg:via-[#F8F7F2]/84 lg:to-transparent" />
        <div className="absolute inset-0 bg-[#F8F7F2]/55 sm:bg-[#F8F7F2]/30 lg:bg-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F8F7F2]/70 to-transparent" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {children}

        {/* Minimal Editorial Slide Controls & Active Spice Label */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#13402A]/12 pt-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused
                  ? language === 'hi'
                    ? 'स्लाइडशो चलाएँ'
                    : 'Play background slideshow'
                  : language === 'hi'
                  ? 'स्लाइडशो रोकें'
                  : 'Pause background slideshow'
              }
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#13402A]/25 bg-[#F8F7F2]/85 text-[#13402A] backdrop-blur-xs transition-colors hover:border-[#13402A] hover:bg-[#13402A] hover:text-[#FFFFFF]"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <div
              role="tablist"
              aria-label={language === 'hi' ? 'मसाला चित्र चुनें' : 'Select spice photograph'}
              className="flex items-center gap-2"
            >
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${index + 1}. ${slide.caption[language]}`}
                    onClick={() => setActiveIndex(index)}
                    className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-10 bg-[#13402A]/20'
                        : 'w-2.5 bg-[#13402A]/25 hover:bg-[#B08C45]'
                    }`}
                  >
                    {isActive ? (
                      <span
                        key={`${slide.id}-${activeIndex}-${isPaused ? 'paused' : 'play'}`}
                        className={`block h-full w-full rounded-full bg-[#13402A] ${
                          isPaused ? '' : 'animate-hero-progress'
                        }`}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs font-medium text-[#1F2420]/85">
            <span className="tabular-nums font-semibold text-[#13402A]">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
            <span aria-hidden="true" className="mx-2 text-[#1F2420]/35">
              ·
            </span>
            <span>{activeSlide.caption[language]}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
