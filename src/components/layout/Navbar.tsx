import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Download,
  Menu,
  Package,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BRAND_CONFIG } from '../../data/brand';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../../data/products';
import type { AppRoute } from '../../utils/seo';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { BrandLogo } from '../ui/BrandLogo';
import { LanguageToggle } from '../ui/LanguageToggle';
import { ResilientImage } from '../ui/ResilientImage';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

type DropdownKey = 'shop' | 'company' | null;

export function Navbar() {
  const {
    language,
    route,
    navigate,
    navigateToProduct,
    cartCount,
    setCartOpen,
  } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setOpenDropdown(null);
        setSearchFocused(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setSearchFocused(false);
      }
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return PRODUCTS.filter((p) => p.isMockupPack).slice(0, 5);
    }
    return PRODUCTS.filter(
      (p) =>
        p.nameEn.toLowerCase().includes(q) ||
        p.nameHi.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  const handleLinkClick = (to: AppRoute) => {
    setMenuOpen(false);
    setOpenDropdown(null);
    navigate(to);
  };

  const whatsappUrl = getGeneralWhatsAppUrl(language);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-[#FFFFFF]/98 backdrop-blur-sm transition-shadow duration-200 ${
        scrolled
          ? 'border-[#E5DCD0] shadow-[0_6px_24px_-12px_rgba(75,15,19,0.18)]'
          : 'border-[#E5DCD0]'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-3 px-4 sm:h-[76px] sm:gap-5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          aria-label={BRAND_CONFIG.name[language]}
          className="shrink-0 transition-opacity duration-150 hover:opacity-90"
        >
          <BrandLogo
            variant="wordmark"
            alt={BRAND_CONFIG.name[language]}
            className="h-11 w-[124px] bg-[#FFFFFF] sm:h-12 sm:w-[144px]"
          />
        </a>

        {/* Zone 2: Desktop Navigation with Mega-Menu */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            aria-current={route === '/' ? 'page' : undefined}
            className={`relative whitespace-nowrap py-2 text-sm font-semibold transition-colors ${
              route === '/'
                ? 'text-[#6A1B1F] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#C99A38]'
                : 'text-[#1F1B1A] hover:text-[#6A1B1F]'
            }`}
          >
            {language === 'hi' ? 'होम' : 'Home'}
          </a>

          {/* Shop / Products Mega-Menu */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('shop')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'shop'}
              onClick={() => handleLinkClick('/products')}
              className={`relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-sm font-semibold transition-colors ${
                route === '/products' || route === '/product'
                  ? 'text-[#6A1B1F] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#C99A38]'
                  : 'text-[#1F1B1A] hover:text-[#6A1B1F]'
              }`}
            >
              <span>{language === 'hi' ? 'उत्पाद' : 'Shop'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openDropdown === 'shop' ? 'rotate-180 text-[#6A1B1F]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'shop' ? (
              <div className="absolute left-0 top-full w-[540px] pt-2">
                <div className="animate-fade-settle grid grid-cols-12 overflow-hidden rounded-2xl border border-[#E5DCD0] bg-[#FFFFFF] shadow-xl">
                  <div className="col-span-7 p-5">
                    <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#C99A38]">
                      • {language === 'hi' ? 'मसाला श्रेणियाँ' : 'SPICE CATEGORIES'}
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <li key={cat.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdown(null);
                              navigate('/products', { category: cat.id });
                            }}
                            className="group flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-[#FAF7F2]"
                          >
                            <img
                              src={cat.imagePath}
                              alt=""
                              className="h-10 w-10 shrink-0 rounded-lg border border-[#E5DCD0] object-cover"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#1F1B1A] group-hover:text-[#6A1B1F]">
                                {cat.name[language]}
                              </p>
                              <p className="truncate text-[11px] text-[#5C524E]">
                                {cat.productCountNote[language]}
                              </p>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="col-span-5 flex flex-col justify-between bg-[#FAF7F2] p-5 border-l border-[#E5DCD0]">
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#13402A]">
                        • {language === 'hi' ? 'त्वरित लिंक' : 'QUICK ACCESS'}
                      </p>
                      <ul className="mt-3 space-y-2 text-sm">
                        <li>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdown(null);
                              navigate('/products', { pricedOnly: true });
                            }}
                            className="inline-flex items-center gap-1.5 font-medium text-[#6A1B1F] hover:underline"
                          >
                            <Sparkles className="h-3.5 w-3.5 text-[#C99A38]" />
                            <span>
                              {language === 'hi'
                                ? 'प्रकाशित दरें (7)'
                                : 'Published Rates (7)'}
                            </span>
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => handleLinkClick('/wholesale')}
                            className="inline-flex items-center gap-1.5 font-medium text-[#1F1B1A] hover:text-[#6A1B1F]"
                          >
                            <Package className="h-3.5 w-3.5 text-[#13402A]" />
                            <span>
                              {language === 'hi'
                                ? 'कस्टम ब्रांडेड पैकिंग'
                                : 'Custom Branded Packing'}
                            </span>
                          </button>
                        </li>
                        <li>
                          <a
                            href={BRAND_CONFIG.cataloguePdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                            className="inline-flex items-center gap-1.5 font-medium text-[#1F1B1A] hover:text-[#6A1B1F]"
                          >
                            <Download className="h-3.5 w-3.5 text-[#6A1B1F]" />
                            <span>
                              {language === 'hi'
                                ? 'PDF दर सूची'
                                : 'Rate Sheet PDF'}
                            </span>
                          </a>
                        </li>
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleLinkClick('/products')}
                      className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#6A1B1F] px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-colors hover:bg-[#4B0F13]"
                    >
                      <span>
                        {language === 'hi'
                          ? 'सभी 30 मसाले'
                          : 'View All 30'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          {/* Company Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('company')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'company'}
              onClick={() => handleLinkClick('/about')}
              className={`relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-sm font-semibold transition-colors ${
                route === '/about' ||
                route === '/quality' ||
                route === '/wholesale'
                  ? 'text-[#6A1B1F] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#C99A38]'
                  : 'text-[#1F1B1A] hover:text-[#6A1B1F]'
              }`}
            >
              <span>{language === 'hi' ? 'परिचय' : 'About'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openDropdown === 'company' ? 'rotate-180 text-[#6A1B1F]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'company' ? (
              <div className="absolute left-0 top-full w-60 pt-2">
                <div className="animate-fade-settle rounded-2xl border border-[#E5DCD0] bg-[#FFFFFF] p-2 shadow-xl">
                  {[
                    {
                      to: '/about' as AppRoute,
                      label: { en: 'Our Story', hi: 'हमारी कहानी' },
                    },
                    {
                      to: '/quality' as AppRoute,
                      label: {
                        en: 'Quality & 5-Step Process',
                        hi: 'गुणवत्ता व निर्माण प्रक्रिया',
                      },
                    },
                    {
                      to: '/wholesale' as AppRoute,
                      label: {
                        en: 'Wholesale & Private Label',
                        hi: 'थोक व कस्टम पैकिंग',
                      },
                    },
                  ].map((item) => (
                    <button
                      key={item.to}
                      type="button"
                      onClick={() => handleLinkClick(item.to)}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#1F1B1A] transition-colors hover:bg-[#FAF7F2] hover:text-[#6A1B1F]"
                    >
                      <span>{item.label[language]}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#C99A38]" />
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <a
            href="/recipes"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/recipes');
            }}
            aria-current={route === '/recipes' ? 'page' : undefined}
            className={`relative whitespace-nowrap py-2 text-sm font-semibold transition-colors ${
              route === '/recipes'
                ? 'text-[#6A1B1F] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#C99A38]'
                : 'text-[#1F1B1A] hover:text-[#6A1B1F]'
            }`}
          >
            {language === 'hi' ? 'रेसिपी' : 'Recipes'}
          </a>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            aria-current={route === '/contact' ? 'page' : undefined}
            className={`relative whitespace-nowrap py-2 text-sm font-semibold transition-colors ${
              route === '/contact'
                ? 'text-[#6A1B1F] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#C99A38]'
                : 'text-[#1F1B1A] hover:text-[#6A1B1F]'
            }`}
          >
            {language === 'hi' ? 'संपर्क' : 'Contact'}
          </a>
        </nav>

        {/* Zone 3: Pill Search Bar + Lang Toggle + Enquiry Bag + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Desktop Instant Search Pill (Rakesh Masala style) */}
          <div
            ref={searchContainerRef}
            className="relative hidden xl:block"
          >
            <div className="flex h-10 w-56 items-center rounded-full border border-[#E5DCD0] bg-[#FAF7F2] px-3.5 transition-colors focus-within:border-[#6A1B1F] focus-within:bg-[#FFFFFF]">
              <Search
                className="h-4 w-4 shrink-0 text-[#6A1B1F]/70"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                aria-label={
                  language === 'hi' ? 'मसाले खोजें' : 'Search products'
                }
                placeholder={
                  language === 'hi' ? 'मसाले खोजें...' : 'Search spices...'
                }
                className="w-full bg-transparent px-2 text-xs text-[#1F1B1A] placeholder:text-[#5C524E]/75 focus:outline-none"
              />
            </div>

            {searchFocused ? (
              <div className="animate-fade-settle absolute right-0 top-full mt-2 w-80 overflow-hidden rounded-2xl border border-[#E5DCD0] bg-[#FFFFFF] shadow-xl">
                <p className="border-b border-[#E5DCD0] bg-[#FAF7F2] px-4 py-2 text-[10px] font-bold tracking-[0.12em] uppercase text-[#5C524E]">
                  {searchQuery.trim()
                    ? language === 'hi'
                      ? 'खोज परिणाम'
                      : 'Matching Spices'
                    : language === 'hi'
                    ? 'लोकप्रिय मसाले'
                    : 'Popular Spices'}
                </p>
                {searchResults.length > 0 ? (
                  <ul className="max-h-80 divide-y divide-[#E5DCD0]/60 overflow-y-auto">
                    {searchResults.map((p) => (
                      <li key={p.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchFocused(false);
                            setSearchQuery('');
                            navigateToProduct(p.slug);
                          }}
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[#FAF7F2]"
                        >
                          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#E5DCD0] bg-[#FFFFFF] p-0.5">
                            <ResilientImage
                              src={p.imagePath}
                              alt={p.nameEn}
                              fallbackLabel={p.nameEn}
                              tone={p.spiceTone}
                              className="h-full w-full"
                              imgClassName={
                                p.isMockupPack
                                  ? 'object-contain'
                                  : 'object-cover rounded'
                              }
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold text-[#6A1B1F]">
                              {language === 'hi' ? p.nameHi : p.nameEn}
                            </p>
                            <p className="truncate text-[11px] text-[#5C524E]">
                              {language === 'hi' ? p.nameEn : p.nameHi}
                            </p>
                          </div>
                          <span className="shrink-0 text-xs font-bold tabular-nums text-[#1F1B1A]">
                            {p.hasPublishedRate
                              ? p.priceLabel[language]
                              : language === 'hi'
                              ? 'दर पूछें'
                              : 'Ask'}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-4 py-5 text-center text-xs text-[#5C524E]">
                    {language === 'hi'
                      ? 'कोई मसाला नहीं मिला'
                      : 'No matching spices found'}
                  </p>
                )}
              </div>
            ) : null}
          </div>

          <LanguageToggle compact />

          {/* WhatsApp Enquiry Bag Trigger */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={
              language === 'hi'
                ? `पूछताछ सूची (${cartCount} आइटम)`
                : `Open Enquiry List (${cartCount} items)`
            }
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DCD0] bg-[#FAF7F2] text-[#6A1B1F] transition-colors hover:border-[#6A1B1F] hover:bg-[#6A1B1F] hover:text-[#FFFFFF]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            {cartCount > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#13402A] px-1 text-[10px] font-bold tabular-nums text-[#FFFFFF] ring-2 ring-[#FFFFFF]">
                {cartCount}
              </span>
            ) : null}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#13402A] px-4 py-2 text-xs font-bold uppercase tracking-[0.04em] text-[#FFFFFF] transition-colors hover:bg-[#0D2D1E] lg:inline-flex"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
            <span>{language === 'hi' ? 'व्हाट्सएप' : 'WhatsApp'}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DCD0] bg-[#FAF7F2] text-[#1F1B1A] transition-colors hover:border-[#6A1B1F] hover:text-[#6A1B1F] lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {menuOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#E5DCD0] bg-[#FFFFFF] px-4 pb-6 pt-3 shadow-xl sm:px-6 lg:hidden"
        >
          <div className="mb-3 flex h-11 items-center rounded-full border border-[#E5DCD0] bg-[#FAF7F2] px-4">
            <Search className="h-4 w-4 text-[#6A1B1F]" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'hi' ? 'मसाले खोजें...' : 'Search 30 spices...'
              }
              className="w-full bg-transparent px-2.5 text-base text-[#1F1B1A] focus:outline-none"
            />
          </div>

          {searchQuery.trim() ? (
            <ul className="mb-4 max-h-48 divide-y divide-[#E5DCD0] overflow-y-auto rounded-xl border border-[#E5DCD0] bg-[#FAF7F2]">
              {searchResults.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      setSearchQuery('');
                      navigateToProduct(p.slug);
                    }}
                    className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm"
                  >
                    <span className="font-semibold text-[#6A1B1F]">
                      {language === 'hi' ? p.nameHi : p.nameEn}
                    </span>
                    <span className="text-xs font-medium text-[#1F1B1A]">
                      {p.priceLabel[language]}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}

          <nav aria-label="Mobile navigation" className="flex flex-col">
            {[
              { to: '/' as AppRoute, label: { en: 'Home', hi: 'होम' } },
              {
                to: '/products' as AppRoute,
                label: { en: 'Shop All 30 Spices', hi: 'सभी 30 मसाले' },
              },
              {
                to: '/about' as AppRoute,
                label: { en: 'About Us', hi: 'हमारे बारे में' },
              },
              {
                to: '/quality' as AppRoute,
                label: { en: 'Quality & Process', hi: 'गुणवत्ता व प्रक्रिया' },
              },
              {
                to: '/wholesale' as AppRoute,
                label: {
                  en: 'Wholesale & Custom Packing',
                  hi: 'थोक व कस्टम पैकिंग',
                },
              },
              {
                to: '/recipes' as AppRoute,
                label: { en: 'Zaika Zone Recipes', hi: 'ज़ायका ज़ोन रेसिपी' },
              },
              {
                to: '/contact' as AppRoute,
                label: { en: 'Contact Us', hi: 'संपर्क करें' },
              },
              {
                to: '/faq' as AppRoute,
                label: { en: 'FAQ', hi: 'सामान्य प्रश्न' },
              },
            ].map((item) => (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.to);
                }}
                className={`flex min-h-[44px] items-center justify-between border-b border-[#E5DCD0]/70 text-sm font-semibold ${
                  route === item.to ? 'text-[#6A1B1F]' : 'text-[#1F1B1A]'
                }`}
              >
                <span>{item.label[language]}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C99A38]" />
              </a>
            ))}
          </nav>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#13402A] px-5 py-3 text-sm font-bold text-[#FFFFFF]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>
              {language === 'hi'
                ? 'व्हाट्सएप पर पूछताछ करें'
                : 'Enquire on WhatsApp'}
            </span>
          </a>
        </div>
      ) : null}
    </header>
  );
}
