import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BRAND_CONFIG } from '../../data/brand';
import type { AppRoute } from '../../utils/seo';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { BrandLogo } from '../ui/BrandLogo';
import { LanguageToggle } from '../ui/LanguageToggle';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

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

  const handleLinkClick = (to: AppRoute) => {
    setMenuOpen(false);
    navigate(to);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDD6C4] bg-[#F8F7F3]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:gap-6 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Official Mishra Spices Wordmark Logo */}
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
            className="h-11 w-[124px] sm:h-12 sm:w-[144px]"
          />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-7"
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
                    ? 'text-[#13402A] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#B08C45]'
                    : 'text-[#1F2420] hover:text-[#13402A]'
                }`}
              >
                {item.label[language]}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language toggle + Forest Green WhatsApp CTA + mobile/tablet menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <LanguageToggle compact />
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 whitespace-nowrap items-center gap-2 rounded-md bg-[#13402A] px-4 py-2 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#0D2D1E] lg:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{language === 'hi' ? 'व्हाट्सएप' : 'WhatsApp'}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DDD6C4] bg-[#FFFFFF] text-[#1F2420] transition-colors duration-150 hover:border-[#B08C45] hover:text-[#13402A] lg:hidden"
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
          className="border-t border-[#DDD6C4] bg-[#F8F7F3] px-4 pb-6 pt-3 sm:px-6 lg:hidden"
        >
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
                  className={`flex min-h-[44px] items-center border-b border-[#DDD6C4]/70 text-base font-medium transition-colors ${
                    isActive
                      ? 'text-[#13402A]'
                      : 'text-[#1F2420] hover:text-[#13402A]'
                  }`}
                >
                  {item.label[language]}
                </a>
              );
            })}
            <a
              href="/recipes"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/recipes');
              }}
              className={`flex min-h-[44px] items-center border-b border-[#DDD6C4]/70 text-base font-medium transition-colors ${
                route === '/recipes'
                  ? 'text-[#13402A]'
                  : 'text-[#1F2420] hover:text-[#13402A]'
              }`}
            >
              {language === 'hi' ? 'रेसिपी व उपयोग' : 'Recipes & Usage'}
            </a>
            <a
              href="/wholesale"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/wholesale');
              }}
              className={`flex min-h-[44px] items-center border-b border-[#DDD6C4]/70 text-base font-medium transition-colors ${
                route === '/wholesale'
                  ? 'text-[#13402A]'
                  : 'text-[#1F2420] hover:text-[#13402A]'
              }`}
            >
              {language === 'hi' ? 'थोक एवं व्यापारिक पूछताछ' : 'Wholesale & Bulk'}
            </a>
            <a
              href="/faq"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/faq');
              }}
              className={`flex min-h-[44px] items-center border-b border-[#DDD6C4]/70 text-base font-medium transition-colors ${
                route === '/faq'
                  ? 'text-[#13402A]'
                  : 'text-[#1F2420] hover:text-[#13402A]'
              }`}
            >
              {language === 'hi' ? 'सामान्य प्रश्न (FAQ)' : 'FAQ'}
            </a>
          </nav>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#13402A] px-5 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#0D2D1E]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>
              {language === 'hi' ? 'व्हाट्सएप पर पूछताछ करें' : 'Enquire on WhatsApp'}
            </span>
          </a>
        </div>
      ) : null}
    </header>
  );
}
