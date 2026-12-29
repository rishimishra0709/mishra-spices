import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategoryId,
  type ProductItem,
} from '../../data/products';
import { ProductCard } from '../products/ProductCard';

type CarouselFilter = 'all' | 'rates' | ProductCategoryId;

interface ProductCarouselProps {
  /** 'best' prioritizes studio packshot mockups & priced SKUs; 'discovery' highlights whole & blended items */
  variant?: 'best' | 'discovery';
  showFilterTabs?: boolean;
  defaultFilter?: CarouselFilter;
}

const FILTER_TABS: Array<{ id: CarouselFilter; label: { en: string; hi: string } }> = [
  { id: 'all', label: { en: 'Featured', hi: 'प्रमुख' } },
  { id: 'rates', label: { en: 'Published Rates', hi: 'प्रकाशित दरें' } },
  ...PRODUCT_CATEGORIES.map((cat) => ({
    id: cat.id as CarouselFilter,
    label: cat.name,
  })),
];

const AUTO_SLIDE_MS = 4800;

export function ProductCarousel({
  variant = 'best',
  showFilterTabs = true,
  defaultFilter = 'all',
}: ProductCarouselProps) {
  const { language } = useApp();
  const [activeFilter, setActiveFilter] = useState<CarouselFilter>(defaultFilter);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const items = useMemo<ProductItem[]>(() => {
    const active = PRODUCTS.filter((item) => item.displayStatus === 'active');

    if (variant === 'discovery' && activeFilter === 'all') {
      const blendsAndWhole = active.filter(
        (item) => item.category === 'blended' || item.category === 'whole'
      );
      const mockups = blendsAndWhole.filter((i) => i.isMockupPack);
      const rest = blendsAndWhole.filter((i) => !i.isMockupPack);
      return [...mockups, ...rest].slice(0, 12);
    }

    if (activeFilter === 'rates') {
      return active.filter((item) => item.hasPublishedRate);
    }
    if (activeFilter === 'all') {
      const mockupsFirst = active.filter((item) => item.isMockupPack);
      const otherRates = active.filter(
        (item) => item.hasPublishedRate && !item.isMockupPack
      );
      const others = active.filter(
        (item) => !item.hasPublishedRate && item.featured
      );
      return [...mockupsFirst, ...otherRates, ...others].slice(0, 12);
    }
    return active.filter((item) => item.category === activeFilter);
  }, [activeFilter, variant]);

  const scrollToIndex = useCallback(
    (targetIndex: number) => {
      const track = trackRef.current;
      if (!track || items.length === 0) return;

      const clamped =
        ((targetIndex % items.length) + items.length) % items.length;
      const slideEl = track.children[clamped] as HTMLElement | undefined;
      if (!slideEl) return;

      track.scrollTo({ left: slideEl.offsetLeft, behavior: 'smooth' });
      setActiveIndex(clamped);
    },
    [items.length]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (track) track.scrollTo({ left: 0, behavior: 'auto' });
    setActiveIndex(0);
  }, [activeFilter]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const firstSlide = track.children[0] as HTMLElement | undefined;
        if (!firstSlide) return;
        const step = firstSlide.offsetWidth + 20;
        const nextIndex = Math.round(track.scrollLeft / step);
        setActiveIndex(Math.max(0, Math.min(items.length - 1, nextIndex)));
      });
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener('scroll', handleScroll);
    };
  }, [items.length]);

  useEffect(() => {
    if (isPaused || isHovering || items.length <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const atEnd =
        track.scrollLeft + track.clientWidth >= track.scrollWidth - 24;
      scrollToIndex(atEnd ? 0 : activeIndex + 1);
    }, AUTO_SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, isHovering, items.length, activeIndex, scrollToIndex]);

  const handlePrev = () => {
    const track = trackRef.current;
    if (!track) return;
    scrollToIndex(track.scrollLeft <= 12 ? items.length - 1 : Math.max(0, activeIndex - 1));
  };

  const handleNext = () => {
    const track = trackRef.current;
    if (!track) return;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 24;
    scrollToIndex(atEnd ? 0 : activeIndex + 1);
  };

  return (
    <div
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onFocusCapture={() => setIsHovering(true)}
      onBlurCapture={() => setIsHovering(false)}
    >
      {/* Top Bar: Filter Tabs + Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {showFilterTabs ? (
          <div
            role="tablist"
            aria-label={
              language === 'hi'
                ? 'मसाला श्रेणी चुनें'
                : 'Filter sliding products by category'
            }
            className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                    isSelected
                      ? 'border-[#6A1B1F] bg-[#6A1B1F] text-[#FFFFFF]'
                      : 'border-[#E5DCD0] bg-[#FFFFFF] text-[#1F1B1A] hover:border-[#C99A38] hover:text-[#6A1B1F]'
                  }`}
                >
                  {tab.label[language]}
                </button>
              );
            })}
          </div>
        ) : (
          <div />
        )}

        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={
              isPaused
                ? language === 'hi'
                  ? 'ऑटो स्लाइड चलाएँ'
                  : 'Resume auto-slide'
                : language === 'hi'
                ? 'ऑटो स्लाइड रोकें'
                : 'Pause auto-slide'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DCD0] bg-[#FFFFFF] text-[#1F1B1A] transition-colors hover:border-[#6A1B1F] hover:text-[#6A1B1F]"
          >
            {isPaused ? (
              <Play className="h-4 w-4 translate-x-[0.5px]" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={handlePrev}
            aria-label={language === 'hi' ? 'पिछला उत्पाद' : 'Previous products'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DCD0] bg-[#FFFFFF] text-[#6A1B1F] transition-colors hover:border-[#6A1B1F] hover:bg-[#6A1B1F] hover:text-[#FFFFFF]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label={language === 'hi' ? 'अगला उत्पाद' : 'Next products'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DCD0] bg-[#FFFFFF] text-[#6A1B1F] transition-colors hover:border-[#6A1B1F] hover:bg-[#6A1B1F] hover:text-[#FFFFFF]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontal Snap-Scrolling Track */}
      <div className="relative mt-6">
        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-3"
          aria-live="polite"
        >
          {items.map((product) => (
            <div
              key={product.id}
              className="w-[84%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Pagination Indicator */}
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              tabIndex={-1}
              onClick={() => scrollToIndex(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'w-7 bg-[#6A1B1F]'
                  : 'w-2 bg-[#E5DCD0] hover:bg-[#C99A38]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={handlePrev}
            aria-label={language === 'hi' ? 'पिछला' : 'Previous'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5DCD0] bg-[#FFFFFF] text-[#6A1B1F]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label={language === 'hi' ? 'अगला' : 'Next'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5DCD0] bg-[#FFFFFF] text-[#6A1B1F]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="hidden text-xs tabular-nums text-[#5C524E] sm:block">
          {String(activeIndex + 1).padStart(2, '0')} /{' '}
          {String(items.length).padStart(2, '0')}
        </p>
      </div>
    </div>
  );
}
