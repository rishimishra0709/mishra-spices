import { useEffect, useMemo, useState } from 'react';
import {
  ChevronRight,
  Download,
  LayoutGrid,
  List,
  Package,
  Search,
  SlidersHorizontal,
  Truck,
  X,
} from 'lucide-react';
import { PromoBanners } from '../components/home/PromoBanners';
import { CatalogueRateSheet } from '../components/products/CatalogueRateSheet';
import { ProductCard } from '../components/products/ProductCard';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { useApp } from '../context/AppContext';
import { BRAND_CONFIG } from '../data/brand';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategoryId,
} from '../data/products';
import {
  getCustomPackingWhatsAppUrl,
  getGeneralWhatsAppUrl,
} from '../utils/whatsapp';

type ViewMode = 'grid' | 'sheet';
type RateFilter = 'all' | 'priced' | 'request';
type SortOption = 'featured' | 'rate-asc' | 'rate-desc' | 'name-asc';

export function ProductsPage() {
  const { language, activeCategory, setActiveCategory, navigate } = useApp();
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [rateFilter, setRateFilter] = useState<RateFilter>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('filter') === 'priced' ? 'priced' : 'all';
  });
  const [maxRate, setMaxRate] = useState<number>(1200);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [query, setQuery] = useState('');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('filter') === 'priced') {
      setRateFilter('priced');
    }
  }, []);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (product.displayStatus === 'hidden') return false;
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (rateFilter === 'priced' && !product.hasPublishedRate) return false;
      if (rateFilter === 'request' && product.hasPublishedRate) return false;
      if (
        rateFilter === 'priced' &&
        product.pricePerKg !== null &&
        product.pricePerKg > maxRate
      ) {
        return false;
      }
      if (!q) return true;
      return (
        product.nameEn.toLowerCase().includes(q) ||
        product.nameHi.toLowerCase().includes(q) ||
        product.shortDescriptionEn.toLowerCase().includes(q) ||
        product.shortDescriptionHi.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'rate-asc') {
        return (a.pricePerKg ?? 99999) - (b.pricePerKg ?? 99999);
      }
      if (sortBy === 'rate-desc') {
        return (b.pricePerKg ?? -1) - (a.pricePerKg ?? -1);
      }
      if (sortBy === 'name-asc') {
        return a.nameEn.localeCompare(b.nameEn);
      }
      // Featured: mockups first, then published rates, then featured flag
      const score = (p: typeof a) =>
        (p.isMockupPack ? 4 : 0) +
        (p.hasPublishedRate ? 2 : 0) +
        (p.featured ? 1 : 0);
      return score(b) - score(a);
    });
  }, [activeCategory, rateFilter, maxRate, query, sortBy]);

  const resetFilters = () => {
    setActiveCategory('all');
    setRateFilter('all');
    setMaxRate(1200);
    setSortBy('featured');
    setQuery('');
  };

  const pricedCount = PRODUCTS.filter((p) => p.hasPublishedRate).length;
  const requestCount = PRODUCTS.length - pricedCount;
  const hasActiveFilters =
    activeCategory !== 'all' ||
    rateFilter !== 'all' ||
    maxRate < 1200 ||
    query.trim().length > 0;

  const filterSidebarContent = (
    <div className="space-y-5">
      {/* Categories Accordion Card */}
      <div className="rounded-2xl border border-[#E5DCD0] bg-[#FFFFFF] p-5">
        <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-[#6A1B1F]">
          {language === 'hi' ? 'सभी श्रेणियाँ' : 'All Categories'}
        </h3>
        <ul className="mt-3.5 space-y-1.5 text-sm">
          <li>
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-colors ${
                activeCategory === 'all'
                  ? 'bg-[#6A1B1F] font-semibold text-[#FFFFFF]'
                  : 'text-[#1F1B1A] hover:bg-[#FAF7F2] hover:text-[#6A1B1F]'
              }`}
            >
              <span>{language === 'hi' ? 'सभी मसाले' : 'All Spices'}</span>
              <span className="tabular-nums text-xs opacity-80">
                {PRODUCTS.length}
              </span>
            </button>
          </li>
          {PRODUCT_CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.id).length;
            const isSelected = activeCategory === cat.id;
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() =>
                    setActiveCategory(cat.id as ProductCategoryId)
                  }
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#6A1B1F] font-semibold text-[#FFFFFF]'
                      : 'text-[#1F1B1A] hover:bg-[#FAF7F2] hover:text-[#6A1B1F]'
                  }`}
                >
                  <span>{cat.name[language]}</span>
                  <span className="tabular-nums text-xs opacity-80">
                    {count}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Pricing Availability Filter */}
      <div className="rounded-2xl border border-[#E5DCD0] bg-[#FFFFFF] p-5">
        <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-[#6A1B1F]">
          {language === 'hi' ? 'दर उपलब्धता' : 'Pricing Type'}
        </h3>
        <ul className="mt-3.5 space-y-2 text-sm">
          {(
            [
              {
                id: 'all' as RateFilter,
                label: language === 'hi' ? 'सभी उत्पाद' : 'All Items',
                count: PRODUCTS.length,
              },
              {
                id: 'priced' as RateFilter,
                label:
                  language === 'hi' ? 'प्रकाशित ₹/किग्रा दरें' : 'Published Rates',
                count: pricedCount,
              },
              {
                id: 'request' as RateFilter,
                label:
                  language === 'hi' ? 'दर पूछने पर' : 'Price on Request',
                count: requestCount,
              },
            ]
          ).map((opt) => (
            <li key={opt.id}>
              <label className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-1 hover:bg-[#FAF7F2]">
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="rate-filter"
                    checked={rateFilter === opt.id}
                    onChange={() => setRateFilter(opt.id)}
                    className="h-4 w-4 accent-[#6A1B1F]"
                  />
                  <span className="text-[#1F1B1A]">{opt.label}</span>
                </span>
                <span className="tabular-nums text-xs text-[#5C524E]">
                  {opt.count}
                </span>
              </label>
            </li>
          ))}
        </ul>

        {rateFilter === 'priced' ? (
          <div className="mt-4 border-t border-[#E5DCD0] pt-4">
            <div className="flex items-center justify-between text-xs font-medium text-[#1F1B1A]">
              <span>{language === 'hi' ? 'अधिकतम दर:' : 'Max Rate:'}</span>
              <span className="font-bold tabular-nums text-[#6A1B1F]">
                ₹{maxRate}/kg
              </span>
            </div>
            <input
              type="range"
              min={260}
              max={1200}
              step={20}
              value={maxRate}
              onChange={(e) => setMaxRate(Number(e.target.value))}
              aria-label="Maximum price per kg"
              className="mt-2 w-full accent-[#6A1B1F]"
            />
          </div>
        ) : null}
      </div>

      {/* Sidebar Private Label Promo Card */}
      <div className="bg-maroon-royal rounded-2xl p-5 text-[#FFFFFF]">
        <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#E5BE5C]">
          {language === 'hi' ? 'प्राइवेट लेबल' : 'Private Label'}
        </p>
        <h3
          className={`mt-1.5 text-lg font-bold ${
            language === 'hi' ? 'font-display-hi' : 'font-display-en'
          }`}
        >
          {language === 'hi'
            ? 'कस्टम ब्रांडेड पैकिंग'
            : 'Custom Branded Packing'}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-[#FFFFFF]/82">
          {language === 'hi'
            ? 'अपने ब्रांड नाम से मसाले पैक कराने के लिए MOQ जानकारी लें।'
            : 'Pack any spice under your own label. Ask us on WhatsApp for MOQ.'}
        </p>
        <a
          href={getCustomPackingWhatsAppUrl(language)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#E5BE5C] px-4 py-2 text-xs font-bold uppercase text-[#4B0F13] transition-colors hover:bg-[#F3D993]"
        >
          <WhatsAppIcon className="h-3.5 w-3.5" />
          <span>{language === 'hi' ? 'MOQ पूछें' : 'Ask MOQ'}</span>
        </a>
      </div>
    </div>
  );

  return (
    <div className="animate-fade-settle bg-[#FAF7F2]/50">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-[#E5DCD0] bg-[#FAF7F2]"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-1.5 px-4 py-3 text-xs text-[#5C524E] sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="hover:text-[#6A1B1F]"
          >
            {language === 'hi' ? 'होम' : 'Home'}
          </button>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
          <span className="font-semibold text-[#6A1B1F]">
            {language === 'hi' ? 'उत्पाद व दर सूची' : 'Shop'}
          </span>
        </div>
      </nav>

      {/* Rich Royal Maroon Storefront Header */}
      <section className="bg-maroon-royal text-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#E5BE5C]">
                {language === 'hi'
                  ? 'आधिकारिक थोक एवं खुदरा कैटलॉग'
                  : 'Official Product & Rate Catalogue'}
              </p>
              <h1
                className={`mt-2 text-3xl font-bold sm:text-4xl ${
                  language === 'hi' ? 'font-display-hi' : 'font-display-en'
                }`}
              >
                {language === 'hi'
                  ? '30 प्रमुख मसाले। पारदर्शी दरें।'
                  : '30 Essential Spices.'}{' '}
                <span className="italic font-semibold text-[#E5BE5C]">
                  {language === 'hi' ? 'सीधा संपर्क।' : 'Direct Rates.'}
                </span>
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#FFFFFF]/88">
                <span className="inline-flex items-center gap-1.5">
                  <Package className="h-3.5 w-3.5 text-[#E5BE5C]" />
                  {BRAND_CONFIG.commercialTerms.looseBulkMoq[language]}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-[#E5BE5C]" />
                  {BRAND_CONFIG.commercialTerms.shippingOffer[language]}
                </span>
              </div>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={BRAND_CONFIG.cataloguePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#E5BE5C]/70 bg-[#4B0F13]/50 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-colors hover:bg-[#E5BE5C] hover:text-[#4B0F13]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{language === 'hi' ? 'PDF डाउनलोड' : 'Download PDF'}</span>
              </a>
              <a
                href={getGeneralWhatsAppUrl(language)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#E5BE5C] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.05em] text-[#4B0F13] transition-colors hover:bg-[#F3D993]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{language === 'hi' ? 'दर पुष्टि करें' : 'Confirm Rates'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2-Column Storefront Area */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Left Filter Sidebar */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24">{filterSidebarContent}</div>
          </aside>

          {/* Right Main Grid / Ledger */}
          <div className="lg:col-span-9">
            {/* Utility Bar: Search, Mobile Filter Button, Sort, View Switch */}
            <div className="flex flex-col gap-3 rounded-2xl border border-[#E5DCD0] bg-[#FFFFFF] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#E5DCD0] bg-[#FAF7F2] px-3.5 text-xs font-bold text-[#6A1B1F] lg:hidden"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>{language === 'hi' ? 'फ़िल्टर' : 'Filters'}</span>
                </button>

                <div className="relative flex-1 sm:max-w-xs">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6A1B1F]/70"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label={language === 'hi' ? 'मसाले खोजें' : 'Search spices'}
                    placeholder={
                      language === 'hi'
                        ? 'नाम से खोजें (हल्दी, हींग...)'
                        : 'Search (Turmeric, Hing...)'
                    }
                    className="h-10 w-full rounded-full border border-[#E5DCD0] bg-[#FAF7F2] pl-9 pr-9 text-base text-[#1F1B1A] placeholder:text-[#5C524E]/70 focus:border-[#6A1B1F] focus:bg-[#FFFFFF] sm:text-xs"
                  />
                  {query ? (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#5C524E] hover:text-[#6A1B1F]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
                <select
                  aria-label={language === 'hi' ? 'क्रम बदलें' : 'Sort products'}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-10 rounded-full border border-[#E5DCD0] bg-[#FAF7F2] px-3.5 text-xs font-semibold text-[#1F1B1A] focus:border-[#6A1B1F] focus:outline-none"
                >
                  <option value="featured">
                    {language === 'hi' ? 'प्रमुख पहले' : 'Sort: Featured'}
                  </option>
                  <option value="rate-asc">
                    {language === 'hi' ? 'दर: कम से अधिक' : 'Rate: Low to High'}
                  </option>
                  <option value="rate-desc">
                    {language === 'hi' ? 'दर: अधिक से कम' : 'Rate: High to Low'}
                  </option>
                  <option value="name-asc">
                    {language === 'hi' ? 'नाम: A–Z' : 'Name: A–Z'}
                  </option>
                </select>

                <div
                  role="group"
                  aria-label="View mode"
                  className="inline-flex items-center rounded-full border border-[#E5DCD0] bg-[#FAF7F2] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-pressed={viewMode === 'grid'}
                    className={`inline-flex h-8 items-center gap-1 rounded-full px-3 text-xs font-semibold transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-[#6A1B1F] text-[#FFFFFF]'
                        : 'text-[#5C524E] hover:text-[#6A1B1F]'
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">
                      {language === 'hi' ? 'कार्ड' : 'Grid'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('sheet')}
                    aria-pressed={viewMode === 'sheet'}
                    className={`inline-flex h-8 items-center gap-1 rounded-full px-3 text-xs font-semibold transition-colors ${
                      viewMode === 'sheet'
                        ? 'bg-[#6A1B1F] text-[#FFFFFF]'
                        : 'text-[#5C524E] hover:text-[#6A1B1F]'
                    }`}
                  >
                    <List className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">
                      {language === 'hi' ? 'दर सूची' : 'Ledger'}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Count & Reset Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C524E]">
              <p className="tabular-nums">
                {language === 'hi'
                  ? `${filteredProducts.length} उत्पाद दिखाए जा रहे हैं`
                  : `Showing ${filteredProducts.length} of ${PRODUCTS.length} products`}
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                <span>{BRAND_CONFIG.commercialTerms.indicativeDisclaimer[language]}</span>
              </p>
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-bold text-[#6A1B1F] hover:underline"
                >
                  {language === 'hi' ? 'फ़िल्टर हटाएँ' : 'Reset all filters'}
                </button>
              ) : null}
            </div>

            {/* Products Output */}
            {filteredProducts.length > 0 ? (
              viewMode === 'grid' ? (
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="mt-6">
                  <CatalogueRateSheet products={filteredProducts} />
                </div>
              )
            ) : (
              <div className="mt-8 rounded-3xl border border-[#E5DCD0] bg-[#FFFFFF] px-6 py-16 text-center">
                <h3
                  className={`text-xl font-bold text-[#6A1B1F] ${
                    language === 'hi' ? 'font-display-hi' : 'font-display-en'
                  }`}
                >
                  {language === 'hi'
                    ? 'कोई मेल खाता उत्पाद नहीं मिला'
                    : 'No matching spices found'}
                </h3>
                <p className="mt-2 text-sm text-[#5C524E]">
                  {language === 'hi'
                    ? 'दूसरा शब्द खोजें या सभी श्रेणियाँ देखने के लिए फ़िल्टर रीसेट करें।'
                    : 'Try another search term or reset filters to see all 30 catalogue spices.'}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 inline-flex min-h-[42px] items-center rounded-full bg-[#6A1B1F] px-6 py-2 text-xs font-bold uppercase text-[#FFFFFF] hover:bg-[#4B0F13]"
                >
                  {language === 'hi' ? 'सभी दिखाएँ' : 'Show all spices'}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Bottom Promotional Banners */}
      <PromoBanners />

      {/* Mobile Filters Slide-Over Drawer */}
      {mobileFiltersOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 bg-[#1F1B1A]/50"
          />
          <aside className="animate-slide-in-right relative flex h-full w-full max-w-xs flex-col bg-[#FAF7F2] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5DCD0] bg-[#6A1B1F] px-5 py-4 text-[#FFFFFF]">
              <h2 className="text-sm font-bold uppercase tracking-[0.06em]">
                {language === 'hi' ? 'फ़िल्टर' : 'Filter Spices'}
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF]/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">{filterSidebarContent}</div>
            <div className="border-t border-[#E5DCD0] bg-[#FFFFFF] p-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full rounded-full bg-[#6A1B1F] py-3 text-xs font-bold uppercase text-[#FFFFFF]"
              >
                {language === 'hi'
                  ? `${filteredProducts.length} उत्पाद देखें`
                  : `View ${filteredProducts.length} Results`}
              </button>
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
