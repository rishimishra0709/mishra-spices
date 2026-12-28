import { useApp } from '../../context/AppContext';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

/**
 * Floating WhatsApp enquiry button rendered on every page.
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
      className="group fixed bottom-4 right-4 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-sm font-medium text-[#FFFFFF] shadow-lg transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1FB858] sm:bottom-6 sm:right-6 sm:w-auto sm:gap-2.5 sm:border sm:border-[#DDD6C4] sm:bg-[#FFFFFF] sm:pl-1.5 sm:pr-4 sm:text-[#1F2420] sm:hover:border-[#25D366] sm:hover:bg-[#FFFFFF]"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-[#FFFFFF] transition-colors duration-150 group-hover:bg-[#1FB858]">
        <WhatsAppIcon className="h-5 w-5" />
      </span>
      <span className="hidden whitespace-nowrap font-medium sm:inline">
        {language === 'hi' ? 'व्हाट्सएप पूछताछ' : 'Enquire on WhatsApp'}
      </span>
    </a>
  );
}
