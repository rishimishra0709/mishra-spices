import { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RECIPES } from '../../data/content';
import { ResilientImage } from '../ui/ResilientImage';

/**
 * Rakesh Masala "Zaika Zone"-inspired horizontal recipe showcase.
 */
export function ZaikaZoneSection() {
  const { language, navigate } = useApp();
  const trackRef = useRef<HTMLDivElement>(null);

  const slideBy = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('article');
    const step = card ? card.clientWidth + 24 : 360;
    track.scrollBy({ left: step * direction, behavior: 'smooth' });
  };

  return (
    <section
      id="recipes"
      className="border-t border-[#E5DCD0] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* Centered Zaika Zone Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className={`text-3xl font-bold tracking-tight text-[#6A1B1F] sm:text-4xl lg:text-[2.75rem] ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi' ? 'ज़ायका ज़ोन' : 'Zaika Zone'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C524E] sm:text-base">
            {language === 'hi'
              ? 'हर भारतीय रसोई के लिए उत्तर भारतीय व्यंजन, स्वाद के नुस्खे और मसालों के सही उपयोग।'
              : 'Explore authentic North Indian recipes, cooking tips, and flavour inspirations crafted for every kitchen.'}
          </p>
          <span
            aria-hidden="true"
            className="mx-auto mt-4 block h-1 w-12 rounded-full bg-[#E5BE5C]"
          />
        </div>

        {/* Utility Row */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => slideBy(-1)}
              aria-label={language === 'hi' ? 'पिछली रेसिपी' : 'Previous recipe'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DCD0] bg-[#FFFFFF] text-[#6A1B1F] transition-colors hover:border-[#6A1B1F] hover:bg-[#6A1B1F] hover:text-[#FFFFFF]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => slideBy(1)}
              aria-label={language === 'hi' ? 'अगली रेसिपी' : 'Next recipe'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DCD0] bg-[#FFFFFF] text-[#6A1B1F] transition-colors hover:border-[#6A1B1F] hover:bg-[#6A1B1F] hover:text-[#FFFFFF]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => navigate('/recipes')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6A1B1F] transition-colors hover:text-[#13402A]"
          >
            <span>{language === 'hi' ? 'सभी देखें' : 'View All'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Horizontal Snap-Scrolling Recipe Cards */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-3"
        >
          {RECIPES.map((recipe) => (
            <article
              key={recipe.id}
              onClick={() => navigate('/recipes')}
              className="group flex w-[84%] shrink-0 cursor-pointer snap-start flex-col overflow-hidden rounded-2xl bg-[#FFFFFF] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <div className="overflow-hidden rounded-2xl border border-[#E5DCD0]">
                <ResilientImage
                  src={recipe.imagePath}
                  alt={recipe.imageAlt[language]}
                  fallbackLabel={recipe.title[language]}
                  className="aspect-[4/3] w-full"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
              </div>

              <div className="mt-3.5 flex items-baseline justify-between gap-2 text-xs">
                <span className="font-medium text-[#5C524E]">
                  {language === 'hi' ? 'रेसिपी' : 'Recipes'}
                  <span aria-hidden="true" className="mx-1.5">
                    |
                  </span>
                  {recipe.cookTime[language]}
                </span>
                <span className="text-right font-semibold text-[#13402A]">
                  #{recipe.regionTag[language].replace(/\s+/g, '')}
                </span>
              </div>

              <h3
                className={`mt-2 flex items-center gap-2 text-lg font-bold leading-snug text-[#1F1B1A] transition-colors group-hover:text-[#6A1B1F] ${
                  language === 'hi' ? 'font-display-hi' : 'font-display-en'
                }`}
              >
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#C99A38] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
                <span>{recipe.title[language]}</span>
              </h3>

              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#5C524E]">
                {recipe.description[language]}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
