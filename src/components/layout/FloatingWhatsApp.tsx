import { MessageCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Compact floating WhatsApp enquiry trigger rendered on every page.
 * Height stays well under the mobile 15% sticky viewport budget.
 */
export function FloatingWhatsApp() {
  const { language } = useApp();
  const whatsappUrl = getGeneralWhatsAppUrl(language);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        language === 'hi'
          ? 'व्हाट्सएप पर मिश्रा मसाले से पूछताछ करें'
          : 'Enquire with Mishra Spices on WhatsApp'
      }
      className="fixed bottom-5 right-5 z-30 inline-flex h-12 items-center gap-2 rounded-full bg-[#343C2D] px-4 text-sm font-medium text-[#FFFFFF] shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#641F2B] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0 text-[#E3C16E]" aria-hidden="true" />
      <span className="hidden whitespace-nowrap sm:inline">
        {language === 'hi' ? 'व्हाट्सएप पूछताछ' : 'Enquire on WhatsApp'}
      </span>
    </a>
  );
}
