import { useMemo, useState } from 'react';
import {
  Download,
  LayoutGrid,
  List,
  Package,
  Search,
  Truck,
  X,
} from 'lucide-react';
import { CatalogueRateSheet } from '../components/products/CatalogueRateSheet';
import { ProductCard } from '../components/products/ProductCard';
import { SectionHeading } from '../components/ui/SectionHeading';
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
type FilterMode = ProductCategoryId | 'all' | 'priced';

export function ProductsPage() {
  const { language, activeCategory, setActiveCategory } = useApp();
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [pricedOnly, setPricedOnly] = useState(false);
  const [query, setQuery] = useState('');

  const activeFilter: FilterMode = pricedOnly ? 'priced' : activeCategory;

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (product.displayStatus === 'hidden') return false;
      if (pricedOnly && !product.hasPublishedRate) return false;
      if (!pricedOnly && activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        product.nameEn.toLowerCase().includes(normalizedQuery) ||
        product.nameHi.toLowerCase().includes(normalizedQuery) ||
        product.shortDescriptionEn.toLowerCase().includes(normalizedQuery) ||
        product.shortDescriptionHi.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [activeCategory, pricedOnly, query]);

  const handleSelectFilter = (next: FilterMode) => {
    if (next === 'priced') {
      setPricedOnly(true);
      setActiveCategory('all');
    } else {
      setPricedOnly(false);
      setActiveCategory(next);
    }
  };

  const resetFilters = () => {
    setPricedOnly(false);
    setActiveCategory('all');
    setQuery('');
  };

  const pricedCount = PRODUCTS.filter((p) => p.hasPublishedRate).length;

  const filterOptions: Array<{ id: FilterMode; label: string }> = [
    {
      id: 'all',
      label:
        language === 'hi'
          ? `सभी (${PRODUCTS.length})`
          : `All (${PRODUCTS.length})`,
    },
    {
      id: 'priced',
      label:
        language === 'hi'
          ? `प्रकाशित दरें (${pricedCount})`
          : `Published Rates (${pricedCount})`,
    },
    ...PRODUCT_CATEGORIES.map((cat) => {
      const count = PRODUCTS.filter((p) => p.category === cat.id).length;
      return {
        id: cat.id,
        label: `${cat.name[language]} (${count})`,
      };
    }),
  ];

  return (
    <div className="animate-fade-settle">
      {/* Editorial Catalogue Hero Band */}
      <section className="border-b border-[#DDD6C4] bg-[#EFECE2]/65">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              kicker={
                language === 'hi'
                  ? 'आधिकारिक थोक एवं खुदरा कैटलॉग'
                  : 'Official Product & Rate Catalogue'
              }
              title={
                language === 'hi'
                  ? '30 प्रमुख मसाले। पारदर्शी दर सूची।'
                  : '30 Essential Spices. Transparent Bulk Rates.'
              }
              description={
                language === 'hi'
                  ? 'लूज़ बल्क सप्लाई पर कोई न्यूनतम ऑर्डर (MOQ) नहीं। प्रकाशित दरें सांकेतिक हैं और ऑर्डर के समय पुष्टि की जाती हैं।'
                  : 'No MOQ for loose bulk supply. Custom branded packing is also available under your own brand name.'
              }
              language={language}
            />

            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <a
                href={BRAND_CONFIG.cataloguePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#13402A] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#13402A] transition-colors hover:bg-[#13402A] hover:text-[#FFFFFF] sm:w-auto"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>
                  {language === 'hi' ? 'PDF डाउनलोड करें' : 'Download PDF'}
                </span>
              </a>
              <a
                href={getGeneralWhatsAppUrl(language)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#13402A] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#0D2D1E] sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>
                  {language === 'hi' ? 'दर की पुष्टि करें' : 'Confirm Rates'}
                </span>
              </a>
            </div>
          </div>

          {/* Commercial Highlights Strip from Official PDF */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#DDD6C4] pt-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <Package className="mt-0.5 h-4 w-4 shrink-0 text-[#13402A]" aria-hidden="true" />
              <div className="text-sm">
                <p className="font-semibold text-[#1F2420]">
                  {BRAND_CONFIG.commercialTerms.looseBulkMoq[language]}
                </p>
                <p className="text-xs text-[#565B53]">
                  {language === 'hi'
                    ? 'खुले बाज़ार व व्यापारियों के लिए'
                    : 'Open-market & retail buyers welcome'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#13402A]" aria-hidden="true" />
              <div className="text-sm">
                <p className="font-semibold text-[#1F2420]">
                  {BRAND_CONFIG.commercialTerms.shippingOffer[language]}
                </p>
                <p className="text-xs text-[#565B53]">
                  {language === 'hi'
                    ? 'आधिकारिक कैटलॉग के अनुसार'
                    : 'As listed in the official catalogue'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#1E8E4B]" />
              <div className="text-sm">
                <p className="font-semibold tabular-nums text-[#1F2420]">
                  {BRAND_CONFIG.whatsapp.displayNumber}
                </p>
                <p className="text-xs text-[#565B53]">
                  {language === 'hi'
                    ? 'कस्टम ब्रांडेड पैकिंग MOQ कॉल पर उपलब्ध'
                    : 'Call / WhatsApp for custom branded packing MOQ'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Interactive Filter Bar, Search & Grid/Sheet View Switch */}
        <div className="flex flex-col gap-4 border-b border-[#DDD6C4] pb-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter products by category"
              className="no-scrollbar flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-lg border border-[#DDD6C4] bg-[#FFFFFF] p-1 md:flex-wrap md:overflow-visible"
            >
              {filterOptions.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectFilter(option.id)}
                    aria-pressed={isActive}
                    className={`min-h-[36px] whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium tabular-nums transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#13402A] text-[#FFFFFF]'
                        : 'text-[#565B53] hover:bg-[#F8F7F2] hover:text-[#13402A]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#565B53]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label={language === 'hi' ? 'मसाले खोजें' : 'Search spices'}
                  placeholder={
                    language === 'hi'
                      ? 'नाम से खोजें (जैसे हल्दी, हींग)...'
                      : 'Search (e.g. Turmeric, Hing)...'
                  }
                  className="w-full rounded-md border border-[#DDD6C4] bg-[#FFFFFF] py-2 pl-9 pr-9 text-base sm:text-sm text-[#1F2420] placeholder:text-[#565B53]/70 focus:border-[#13402A]"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#565B53] hover:text-[#13402A]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>

              {/* Cards vs Rate Sheet Toggle */}
              <div
                role="group"
                aria-label="Catalogue display mode"
                className="inline-flex shrink-0 items-center rounded-md border border-[#DDD6C4] bg-[#FFFFFF] p-0.5 self-start sm:self-auto"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-[#13402A] text-[#FFFFFF]'
                      : 'text-[#565B53] hover:text-[#1F2420]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{language === 'hi' ? 'कार्ड' : 'Cards'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('sheet')}
                  aria-pressed={viewMode === 'sheet'}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                    viewMode === 'sheet'
                      ? 'bg-[#13402A] text-[#FFFFFF]'
                      : 'text-[#565B53] hover:text-[#1F2420]'
                  }`}
                >
                  <List className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{language === 'hi' ? 'दर सूची' : 'Rate Sheet'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Result Count & Disclaimer Line */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[#565B53]">
          <p className="tabular-nums">
            {language === 'hi'
              ? `${filteredProducts.length} उत्पाद दिखाए जा रहे हैं`
              : `Showing ${filteredProducts.length} of ${PRODUCTS.length} catalogue items`}
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>{BRAND_CONFIG.commercialTerms.indicativeDisclaimer[language]}</span>
          </p>
          {(activeFilter !== 'all' || query.trim()) && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-medium text-[#13402A] hover:underline"
            >
              {language === 'hi' ? 'फ़िल्टर हटाएँ' : 'Reset filters'}
            </button>
          )}
        </div>

        {/* Active View: Grid or Editorial Rate Sheet */}
        {filteredProducts.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-8">
              <CatalogueRateSheet products={filteredProducts} />
            </div>
          )
        ) : (
          <div className="mt-10 rounded-lg border border-[#DDD6C4] bg-[#FFFFFF] px-6 py-16 text-center">
            <h3
              className={`text-xl font-semibold text-[#13402A] ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {language === 'hi'
                ? 'कोई मेल खाता उत्पाद नहीं मिला'
                : 'No matching spices found'}
            </h3>
            <p className="mt-2 text-sm text-[#565B53]">
              {language === 'hi'
                ? 'कृपया दूसरा शब्द खोजें या सभी श्रेणियाँ देखने के लिए फ़िल्टर रीसेट करें।'
                : 'Try a different keyword or reset filters to view all 30 catalogue items.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex min-h-[40px] items-center rounded-md bg-[#13402A] px-5 py-2 text-sm font-medium text-[#FFFFFF] hover:bg-[#0D2D1E]"
            >
              {language === 'hi' ? 'सभी उत्पाद दिखाएँ' : 'Show all products'}
            </button>
          </div>
        )}

        {/* Custom Branded Packing Banner from Official PDF Page 2 */}
        <div className="mt-16 overflow-hidden rounded-lg border border-[#DDD6C4] bg-[#13402A] p-7 text-[#F8F7F2] sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#DEC07D]">
                {language === 'hi'
                  ? 'प्राइवेट लेबल / कस्टम पैकिंग'
                  : 'Custom Branded Packing Available'}
              </p>
              <h3
                className={`mt-2 text-2xl font-semibold text-[#FFFFFF] sm:text-3xl ${
                  language === 'hi' ? 'font-display-hi' : 'font-display-en'
                }`}
              >
                {language === 'hi'
                  ? 'अपने ब्रांड नाम से मसाले पैक कराना चाहते हैं?'
                  : 'Want to Sell Spices Under Your Own Brand?'}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F8F7F2]/85 sm:text-base">
                {BRAND_CONFIG.commercialTerms.customPackingSummary[language]}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={getCustomPackingWhatsAppUrl(language)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-md bg-[#B08C45] px-6 py-3 text-sm font-semibold text-[#0D2D1E] transition-colors hover:bg-[#DEC07D]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>
                  {language === 'hi'
                    ? 'कस्टम पैकिंग पूछें'
                    : 'Discuss Custom Packing'}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
