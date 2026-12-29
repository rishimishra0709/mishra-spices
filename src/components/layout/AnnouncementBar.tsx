import { Download, Phone, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BRAND_CONFIG } from '../../data/brand';

/**
 * Slim top utility & announcement bar in royal maroon with gold highlights,
 * inspired by Rakesh Masala's header strip.
 */
export function AnnouncementBar() {
  const { language, navigate } = useApp();

  return (
    <div className="bg-[#4B0F13] text-[#FFFFFF]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-[11px] sm:px-6 sm:text-xs lg:px-8">
        <div className="flex min-w-0 items-center gap-2">
          <Sparkles
            className="h-3.5 w-3.5 shrink-0 text-[#E5BE5C]"
            aria-hidden="true"
          />
          <p className="truncate">
            <span className="font-semibold text-[#E5BE5C]">
              {language === 'hi' ? 'सीधी थोक आपूर्ति :' : 'Direct Supply :'}
            </span>{' '}
            {language === 'hi'
              ? 'लूज़ बल्क पर कोई MOQ नहीं · ₹649 तक मुफ़्त शिपिंग · कस्टम ब्रांडेड पैकिंग उपलब्ध'
              : 'No MOQ on Loose Bulk · Free Shipping up to ₹649 · Custom Branded Packing'}
          </p>
        </div>

        <div className="hidden shrink-0 items-center gap-5 md:flex">
          <button
            type="button"
            onClick={() => navigate('/wholesale')}
            className="whitespace-nowrap text-[#FFFFFF]/85 transition-colors hover:text-[#E5BE5C]"
          >
            {language === 'hi' ? 'थोक व प्राइवेट लेबल' : 'Bulk & Private Label'}
          </button>
          <a
            href={BRAND_CONFIG.cataloguePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-[#E5BE5C] transition-colors hover:text-[#FFFFFF]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{language === 'hi' ? 'PDF दर सूची' : 'Rate Brochure PDF'}</span>
          </a>
          <a
            href={`tel:+${BRAND_CONFIG.whatsapp.phoneNumberDigits}`}
            className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold tabular-nums text-[#FFFFFF] transition-colors hover:text-[#E5BE5C]"
          >
            <Phone className="h-3 w-3 text-[#E5BE5C]" aria-hidden="true" />
            <span>{BRAND_CONFIG.whatsapp.displayNumber}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
