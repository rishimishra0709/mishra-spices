import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BRAND_CONFIG } from '../../data/brand';
import type { AppRoute } from '../../utils/seo';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { LanguageToggle } from '../ui/LanguageToggle';

interface NavLinkItem {
  route: AppRoute;
  label: { en: string; hi: string };
}

const PRIMARY_NAV: NavLinkItem[] = [
  { route: '/', label: { en: 'Home', hi: 'होम' } },
  { route: '/products', label: { en: 'Products', hi: 'उत्पाद' } },
  { route: '/about', label: { en: 'About', hi: 'परिचय' } },
  { route: '/quality', label: { en: 'Quality', hi: 'गुणवत्ता' } },
  { route: '/contact', label: { en: 'Contact', hi: 'संपर्क' } },
];

export function Navbar() {
  const { language, route, navigate } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const whatsappUrl = getGeneralWhatsAppUrl(language);
  const brandHeadingClass =
    language === 'hi' ? 'font-display-hi' : 'font-display-en';

  const handleLinkClick = (to: AppRoute) => {
    setMenuOpen(false);
    navigate(to);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFD5C5] bg-[#F6F0E5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className={`${brandHeadingClass} shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight text-[#641F2B] transition-opacity duration-150 hover:opacity-85 sm:text-2xl`}
        >
          {BRAND_CONFIG.name[language]}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {PRIMARY_NAV.map((item) => {
            const isActive = route === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-[#641F2B] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-[#C99A38]'
                    : 'text-[#34302D] hover:text-[#641F2B]'
                }`}
              >
                {item.label[language]}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary WhatsApp action (desktop) + mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 whitespace-nowrap items-center gap-2 rounded-md bg-[#641F2B] px-4 py-2 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#4B151F] md:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{language === 'hi' ? 'व्हाट्सएप' : 'WhatsApp'}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#DFD5C5] bg-[#FFFFFF] text-[#34302D] transition-colors duration-150 hover:border-[#C99A38] hover:text-[#641F2B] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#DFD5C5] bg-[#F6F0E5] px-5 pb-6 pt-4 md:hidden"
        >
          <div className="mb-4 flex items-center justify-between border-b border-[#DFD5C5] pb-4">
            <span className="text-xs font-medium text-[#5F5953]">
              {language === 'hi' ? 'भाषा चुनें' : 'Select language'}
            </span>
            <LanguageToggle compact />
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col">
            {PRIMARY_NAV.map((item) => {
              const isActive = route === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center border-b border-[#DFD5C5]/70 text-base font-medium transition-colors ${
                    isActive
                      ? 'text-[#641F2B]'
                      : 'text-[#34302D] hover:text-[#641F2B]'
                  }`}
                >
                  {item.label[language]}
                </a>
              );
            })}
            <a
              href="/faq"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/faq');
              }}
              className={`flex min-h-[44px] items-center border-b border-[#DFD5C5]/70 text-base font-medium transition-colors ${
                route === '/faq'
                  ? 'text-[#641F2B]'
                  : 'text-[#34302D] hover:text-[#641F2B]'
              }`}
            >
              {language === 'hi' ? 'सामान्य प्रश्न (FAQ)' : 'FAQ'}
            </a>
          </nav>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#641F2B] px-5 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#4B151F]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>
              {language === 'hi' ? 'व्हाट्सएप पर पूछताछ करें' : 'Enquire on WhatsApp'}
            </span>
          </a>
        </div>
      ) : null}
    </header>
  );
}
