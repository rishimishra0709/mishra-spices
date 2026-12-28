import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BRAND_CONFIG } from '../../data/brand';
import type { AppRoute } from '../../utils/seo';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { LanguageToggle } from '../ui/LanguageToggle';

interface FooterLink {
  route: AppRoute;
  label: { en: string; hi: string };
}

const SITE_LINKS: FooterLink[] = [
  { route: '/', label: { en: 'Home', hi: 'होम' } },
  { route: '/about', label: { en: 'About Us', hi: 'हमारे बारे में' } },
  { route: '/products', label: { en: 'Products', hi: 'उत्पाद सूची' } },
  { route: '/quality', label: { en: 'Quality & Manufacturing', hi: 'गुणवत्ता और निर्माण' } },
];

const SUPPORT_LINKS: FooterLink[] = [
  { route: '/contact', label: { en: 'Contact Us', hi: 'संपर्क करें' } },
  { route: '/faq', label: { en: 'FAQ', hi: 'सामान्य प्रश्न' } },
  { route: '/privacy', label: { en: 'Privacy Policy', hi: 'गोपनीयता नीति' } },
  { route: '/terms', label: { en: 'Terms & Conditions', hi: 'नियम एवं शर्तें' } },
];

export function Footer() {
  const { language, navigate } = useApp();
  const whatsappUrl = getGeneralWhatsAppUrl(language);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#343C2D] text-[#F6F0E5]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-[#F6F0E5]/15 pb-12 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className={`inline-block text-2xl font-semibold tracking-tight text-[#FFFFFF] ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {BRAND_CONFIG.name[language]}
            </a>
            <p className="mt-2 font-display-en text-base text-[#E3C16E]">
              {BRAND_CONFIG.tagline.en}
            </p>
            <p className="mt-1 font-display-hi text-sm text-[#F6F0E5]/85">
              {BRAND_CONFIG.tagline.hi}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F6F0E5]/75">
              {language === 'hi'
                ? 'खड़े मसाले, पिसे मसाले और ब्लेंडेड मसालों का समर्पित भारतीय ब्रांड परिचय। ऑनलाइन चेकआउट अभी उपलब्ध नहीं है।'
                : 'Brand showcase for Indian whole spices, powdered spices, and blended masalas. Online checkout is not active in Stage 1.'}
            </p>
            <div className="mt-6">
              <LanguageToggle tone="dark" compact />
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E3C16E]">
              {language === 'hi' ? 'एक्सप्लोर करें' : 'Explore'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(link.route);
                    }}
                    className="text-[#F6F0E5]/80 transition-colors hover:text-[#FFFFFF]"
                  >
                    {link.label[language]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E3C16E]">
              {language === 'hi' ? 'जानकारी' : 'Information'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(link.route);
                    }}
                    className="text-[#F6F0E5]/80 transition-colors hover:text-[#FFFFFF]"
                  >
                    {link.label[language]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E3C16E]">
              {language === 'hi' ? 'संपर्क विवरण' : 'Enquiry Desk'}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F6F0E5]/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E3C16E]" aria-hidden="true" />
                <span>
                  {BRAND_CONFIG.contact.phoneDisplay}
                  <span className="block text-xs text-[#F6F0E5]/60">
                    {language === 'hi' ? '(प्लेसहोल्डर नंबर)' : '(Placeholder number)'}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E3C16E]" aria-hidden="true" />
                <span className="break-all">{BRAND_CONFIG.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E3C16E]" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.location[language]}</span>
              </li>
            </ul>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-md border border-[#E3C16E]/50 px-3.5 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#E3C16E] hover:text-[#1F1C19]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {language === 'hi' ? 'व्हाट्सएप पूछताछ' : 'WhatsApp Enquiry'}
              </span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#F6F0E5]/65 sm:flex-row sm:items-center">
          <p>
            © {year} {BRAND_CONFIG.name.en}.{' '}
            {language === 'hi'
              ? 'सर्वाधिकार सुरक्षित।'
              : 'All rights reserved.'}
          </p>
          <p>
            {language === 'hi'
              ? 'संपूर्ण भारत · अंग्रेज़ी एवं हिंदी'
              : 'Pan India · English & Hindi'}
          </p>
        </div>
      </div>
    </footer>
  );
}
