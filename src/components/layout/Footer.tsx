import { useState } from 'react';
import {
  ArrowUp,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BRAND_CONFIG } from '../../data/brand';
import type { AppRoute } from '../../utils/seo';
import { buildWhatsAppUrl, getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { BrandLogo } from '../ui/BrandLogo';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

interface FooterLink {
  route: AppRoute;
  label: { en: string; hi: string };
}

const COMPANY_LINKS: FooterLink[] = [
  { route: '/', label: { en: 'Home', hi: 'होम' } },
  { route: '/about', label: { en: 'About Us', hi: 'हमारे बारे में' } },
  {
    route: '/quality',
    label: { en: 'Quality & Process', hi: 'गुणवत्ता व प्रक्रिया' },
  },
  {
    route: '/wholesale',
    label: { en: 'Wholesale & Bulk', hi: 'थोक एवं बल्क सप्लाई' },
  },
];

const PRODUCT_LINKS: Array<{
  label: { en: string; hi: string };
  category?: 'powdered' | 'whole' | 'blended';
  pdf?: boolean;
}> = [
  {
    label: { en: 'Powdered Spices', hi: 'पिसे मसाले' },
    category: 'powdered',
  },
  {
    label: { en: 'Whole Spices', hi: 'खड़े मसाले' },
    category: 'whole',
  },
  {
    label: { en: 'Blended Masalas', hi: 'ब्लेंडेड मसाले' },
    category: 'blended',
  },
  {
    label: { en: 'Rate Sheet PDF', hi: 'PDF दर सूची' },
    pdf: true,
  },
];

const CARE_LINKS: FooterLink[] = [
  { route: '/recipes', label: { en: 'Zaika Zone Recipes', hi: 'ज़ायका ज़ोन रेसिपी' } },
  { route: '/contact', label: { en: 'Contact Us', hi: 'संपर्क करें' } },
  { route: '/faq', label: { en: 'FAQ', hi: 'सामान्य प्रश्न' } },
  { route: '/privacy', label: { en: 'Privacy Policy', hi: 'गोपनीयता नीति' } },
  { route: '/terms', label: { en: 'Terms & Conditions', hi: 'नियम एवं शर्तें' } },
  { route: '/disclaimer', label: { en: 'Disclaimer', hi: 'अस्वीकरण' } },
];

export function Footer() {
  const { language, navigate } = useApp();
  const [quickQuery, setQuickQuery] = useState('');
  const whatsappUrl = getGeneralWhatsAppUrl(language);
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickMessage = quickQuery.trim()
    ? language === 'hi'
      ? `नमस्ते मिश्रा मसाले टीम, मुझे इस बारे में दर सूची व जानकारी चाहिए: ${quickQuery.trim()}`
      : `Hello Mishra Spices team, please share your rate list and details for: ${quickQuery.trim()}`
    : language === 'hi'
    ? 'नमस्ते मिश्रा मसाले टीम, कृपया नवीनतम दर सूची (Rate Sheet) साझा करें।'
    : 'Hello Mishra Spices team, please share your latest spice rate sheet.';
  const quickWhatsAppUrl = buildWhatsAppUrl(quickMessage);

  return (
    <footer className="relative mt-16 text-[#F8F7F2]">
      {/* Centered Heritage Crest Sitting Gracefully Above the Curved Dome */}
      <div className="relative z-10 flex justify-center -mb-14 sm:-mb-16">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          aria-label={BRAND_CONFIG.name[language]}
          className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#F8F7F2] bg-[#FAF7F2] shadow-md transition-transform duration-200 hover:scale-105 sm:h-28 sm:w-28"
        >
          <BrandLogo
            variant="crest"
            alt="Mishra Spices official heritage crest"
            className="h-full w-full"
          />
        </a>
      </div>

      {/* Smooth Convex Curved Arch Top (Rakesh Masala Footer Silhouette) */}
      <div className="w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="block h-14 w-full sm:h-20 lg:h-24"
        >
          <path
            d="M0,100 L0,78 C360,-10 1080,-10 1440,78 L1440,100 Z"
            fill="#13402A"
          />
        </svg>
      </div>

      {/* Main Deep Heritage Forest Green Dome Body */}
      <div className="bg-[#13402A]">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-8 sm:px-6 lg:px-8 lg:pt-10">
          <div className="grid grid-cols-1 gap-10 border-b border-[#F8F7F2]/15 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand Column */}
            <div className="sm:col-span-2 lg:col-span-3">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                className={`inline-block text-2xl font-bold tracking-tight text-[#FFFFFF] ${
                  language === 'hi' ? 'font-display-hi' : 'font-display-en'
                }`}
              >
                {BRAND_CONFIG.name[language]}
              </a>
              <p className="mt-2 text-sm leading-relaxed text-[#F8F7F2]/85">
                {language === 'hi'
                  ? 'असली भारतीय मसालों की खुशबू — '
                  : 'Delight your taste buds with the authentic flavors of '}
                <span className="font-semibold text-[#DEC07D]">
                  {BRAND_CONFIG.name[language]}
                </span>
              </p>

              <ul className="mt-6 space-y-3 text-sm text-[#F8F7F2]/80">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#DEC07D]"
                    aria-hidden="true"
                  />
                  <span>{BRAND_CONFIG.contact.location[language]}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#DEC07D]"
                    aria-hidden="true"
                  />
                  <span className="break-all text-xs sm:text-sm">
                    {BRAND_CONFIG.contact.email}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#DEC07D]"
                    aria-hidden="true"
                  />
                  <a
                    href="tel:+919122433365"
                    className="font-semibold tabular-nums text-[#FFFFFF] transition-colors hover:text-[#DEC07D] hover:underline"
                  >
                    {BRAND_CONFIG.contact.phoneDisplay}
                  </a>
                </li>
              </ul>
            </div>

            {/* Our Company */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold text-[#DEC07D]">
                {language === 'hi' ? 'हमारी कंपनी' : 'Our Company'}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.route}>
                    <a
                      href={link.route}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(link.route);
                      }}
                      className="text-[#F8F7F2]/80 transition-colors hover:text-[#FFFFFF]"
                    >
                      {link.label[language]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Products */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold text-[#DEC07D]">
                {language === 'hi' ? 'हमारे मसाले' : 'Our Products'}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {PRODUCT_LINKS.map((item) => (
                  <li key={item.label.en}>
                    {item.pdf ? (
                      <a
                        href={BRAND_CONFIG.cataloguePdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="text-[#F8F7F2]/80 transition-colors hover:text-[#FFFFFF]"
                      >
                        {item.label[language]}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          navigate('/products', { category: item.category })
                        }
                        className="text-left text-[#F8F7F2]/80 transition-colors hover:text-[#FFFFFF]"
                      >
                        {item.label[language]}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Care & Help */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold text-[#DEC07D]">
                {language === 'hi' ? 'सहायता एवं नीतियाँ' : 'Get to know us'}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CARE_LINKS.map((link) => (
                  <li key={link.route}>
                    <a
                      href={link.route}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(link.route);
                      }}
                      className="text-[#F8F7F2]/80 transition-colors hover:text-[#FFFFFF]"
                    >
                      {link.label[language]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right CTA Column: Quick WhatsApp Rate Sheet Request + Hotline */}
            <div className="sm:col-span-2 lg:col-span-3">
              <h3 className="text-base font-bold text-[#FFFFFF]">
                {language === 'hi'
                  ? 'नवीनतम दर सूची चाहिए?'
                  : 'Need Our Latest Rate List?'}
              </h3>
              <p className="mt-1.5 text-xs text-[#F8F7F2]/80">
                {language === 'hi'
                  ? 'मसाले का नाम लिखें और सीधे व्हाट्सएप पर पूछें!'
                  : 'Type a spice or requirement to enquire on WhatsApp!'}
              </p>

              <div className="mt-3.5 flex items-center overflow-hidden rounded-full bg-[#FFFFFF] p-1 shadow-sm">
                <input
                  type="text"
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  aria-label={
                    language === 'hi'
                      ? 'मसाला या आवश्यकता लिखें'
                      : 'Spice or enquiry text'
                  }
                  placeholder={
                    language === 'hi' ? 'जैसे: हल्दी, थोक दर...' : 'e.g. Turmeric, bulk rate'
                  }
                  className="min-w-0 flex-1 bg-transparent px-3.5 py-2 text-base text-[#1F2420] placeholder:text-[#565B53]/70 focus:outline-none sm:text-xs"
                />
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 whitespace-nowrap rounded-full bg-[#D9B150] px-4 py-2 text-[11px] font-bold tracking-[0.04em] uppercase text-[#0D2D1E] transition-colors hover:bg-[#DEC07D]"
                >
                  {language === 'hi' ? 'भेजें' : 'Ask Now'}
                </a>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DEC07D]/50 text-[#DEC07D]">
                  <HelpCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-[#F8F7F2]/80">
                    {language === 'hi'
                      ? 'कोई सवाल है? कॉल या व्हाट्सएप करें'
                      : 'Got Questions? Call or WhatsApp'}
                  </p>
                  <a
                    href="tel:+919122433365"
                    className="mt-0.5 block text-lg font-bold tabular-nums tracking-tight text-[#DEC07D] hover:underline"
                  >
                    +91 9122433365
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#25D366] px-5 py-2 text-xs font-bold text-[#0F2417] shadow-sm transition-colors hover:bg-[#38e075]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>
                    {language === 'hi' ? 'मैसेज करें' : 'Message Us'}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Back-to-Top Row */}
          <div className="flex flex-col items-start justify-between gap-4 pt-7 text-xs text-[#F8F7F2]/75 sm:flex-row sm:items-center">
            <div>
              <p>
                © {year} {BRAND_CONFIG.name.en} ({BRAND_CONFIG.name.hi}).{' '}
                {language === 'hi' ? 'सर्वाधिकार सुरक्षित।' : 'All rights reserved.'}
              </p>
              <p className="mt-1 text-[#F8F7F2]/55">
                {BRAND_CONFIG.commercialTerms.indicativeDisclaimer[language]}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={scrollToTop}
                aria-label={language === 'hi' ? 'ऊपर जाएँ' : 'Back to top'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#D9B150] text-[#0D2D1E] shadow-sm transition-colors hover:bg-[#DEC07D]"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
