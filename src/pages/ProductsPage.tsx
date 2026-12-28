import { useMemo, useState } from 'react';
import { MessageCircle, Search, X } from 'lucide-react';
import { ProductCard } from '../components/products/ProductCard';
import { LanguageToggle } from '../components/ui/LanguageToggle';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useApp } from '../context/AppContext';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategoryId,
} from '../data/products';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export function ProductsPage() {
  const { language, activeCategory, setActiveCategory } = useApp();
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (product.displayStatus === 'hidden') return false;
      if (activeCategory !== 'all' && product.category !== activeCategory) {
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
  }, [activeCategory, query]);

  const filterOptions: Array<{
    id: ProductCategoryId | 'all';
    label: string;
  }> = [
    { id: 'all', label: language === 'hi' ? 'सभी मसाले' : 'All Spices' },
    ...PRODUCT_CATEGORIES.map((cat) => ({
      id: cat.id,
      label: cat.name[language],
    })),
  ];

  const resetFilters = () => {
    setActiveCategory('all');
    setQuery('');
  };

  return (
    <div className="animate-fade-settle">
      <section className="border-b border-[#DFD5C5] bg-[#EDE4D4]/55">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-6">
            <LanguageToggle compact />
          </div>
          <SectionHeading
            kicker={language === 'hi' ? 'उत्पाद सूची' : 'Product Catalogue'}
            title={
              language === 'hi'
                ? 'खड़े मसाले, पिसे मसाले और ब्लेंडेड मसाले।'
                : 'Whole Spices, Powdered Spices & Blended Masalas.'
            }
            description={
              language === 'hi'
                ? 'ये उत्पाद और पैक साइज़ नमूना विवरण के रूप में दिखाए गए हैं। कोई मूल्य या झूठी रेटिंग शामिल नहीं है—ऑर्डर व उपलब्धता के लिए व्हाट्सएप पर पूछें।'
                : 'These sample listings and pack sizes are placeholders pending final confirmation. No fabricated prices or ratings are shown—enquire directly on WhatsApp.'
            }
            language={language}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Interactive Filter Bar & Search */}
        <div className="flex flex-col gap-4 border-b border-[#DFD5C5] pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#DFD5C5] bg-[#FFFFFF] p-1"
          >
            {filterOptions.map((option) => {
              const isActive = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveCategory(option.id)}
                  aria-pressed={isActive}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 sm:text-sm ${
                    isActive
                      ? 'bg-[#641F2B] text-[#FFFFFF]'
                      : 'text-[#5F5953] hover:bg-[#F6F0E5] hover:text-[#641F2B]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5F5953]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={
                language === 'hi' ? 'मसाले खोजें' : 'Search spices'
              }
              placeholder={
                language === 'hi'
                  ? 'नाम से खोजें (जैसे हल्दी, जीरा)...'
                  : 'Search (e.g. Turmeric, Cumin)...'
              }
              className="w-full rounded-md border border-[#DFD5C5] bg-[#FFFFFF] py-2.5 pl-9 pr-9 text-sm text-[#34302D] placeholder:text-[#5F5953]/70 focus:border-[#641F2B]"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#5F5953] hover:text-[#641F2B]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Result Count */}
        <div className="mt-6 flex items-center justify-between text-xs text-[#5F5953]">
          <p className="tabular-nums">
            {language === 'hi'
              ? `${filteredProducts.length} नमूना उत्पाद उपलब्ध`
              : `Showing ${filteredProducts.length} sample ${
                  filteredProducts.length === 1 ? 'product' : 'products'
                }`}
          </p>
          {(activeCategory !== 'all' || query.trim()) && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-medium text-[#641F2B] hover:underline"
            >
              {language === 'hi' ? 'फ़िल्टर हटाएँ' : 'Reset filters'}
            </button>
          )}
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-lg border border-[#DFD5C5] bg-[#FFFFFF] px-6 py-16 text-center">
            <h3
              className={`text-xl font-semibold text-[#641F2B] ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {language === 'hi'
                ? 'कोई मेल खाता उत्पाद नहीं मिला'
                : 'No matching spices found'}
            </h3>
            <p className="mt-2 text-sm text-[#5F5953]">
              {language === 'hi'
                ? 'कृपया दूसरा शब्द खोजें या सभी श्रेणियाँ देखने के लिए फ़िल्टर रीसेट करें।'
                : 'Try a different keyword or reset the category filter to browse our sample range.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex min-h-[40px] items-center rounded-md bg-[#641F2B] px-5 py-2 text-sm font-medium text-[#FFFFFF] hover:bg-[#4B151F]"
            >
              {language === 'hi' ? 'सभी उत्पाद दिखाएँ' : 'Show all products'}
            </button>
          </div>
        )}

        {/* Honest Catalogue Note */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-lg border border-[#DFD5C5] bg-[#FFFFFF] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3
              className={`text-lg font-semibold text-[#641F2B] ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {language === 'hi'
                ? 'क्या आपको किसी विशेष मसाले या थोक पैक की ज़रूरत है?'
                : 'Looking for a specific spice or bulk pack?'}
            </h3>
            <p className="mt-1 text-sm text-[#5F5953]">
              {language === 'hi'
                ? 'सीधे व्हाट्सएप पर अपनी आवश्यकता साझा करें—हमारी टीम आपको नवीनतम सूची बताएगी।'
                : 'Message us on WhatsApp and our team will share current availability and pack options.'}
            </p>
          </div>
          <a
            href={getGeneralWhatsAppUrl(language)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#641F2B] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] hover:bg-[#4B151F]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>
              {language === 'hi' ? 'व्हाट्सएप पर पूछें' : 'Ask on WhatsApp'}
            </span>
          </a>
        </div>
      </section>
    </div>
  );
}
