import { useApp } from '../../context/AppContext';

const ITEMS = {
  en: [
    'No MOQ for Loose Bulk Supply',
    'Custom Branded Packing Under Your Brand Name',
    'Free Shipping on Orders up to ₹649',
    '30 Authentic Whole, Powdered & Blended Spices',
    '7 Published ₹/kg Indicative Bulk Rates',
    'Call or WhatsApp: +91 9122433365',
  ],
  hi: [
    'लूज़ बल्क सप्लाई पर कोई न्यूनतम ऑर्डर (MOQ) नहीं',
    'आपके अपने ब्रांड नाम से कस्टम पैकिंग उपलब्ध',
    '₹649 तक के ऑर्डर पर मुफ़्त शिपिंग',
    '30 खड़े, पिसे और ब्लेंडेड भारतीय मसाले',
    '7 प्रकाशित ₹/किग्रा सांकेतिक थोक दरें',
    'कॉल या व्हाट्सएप: +91 9122433365',
  ],
};

/**
 * Full-width gold ticker band directly beneath the hero, inspired by Rakesh Masala's
 * eye-catching marquee strip — showcasing only real Mishra Spices supply terms.
 */
export function MarqueeTicker() {
  const { language } = useApp();
  const list = ITEMS[language];

  return (
    <div
      className="overflow-hidden border-y border-[#C99A38] bg-[#E5BE5C] py-2.5 text-[#4B0F13]"
      aria-label={language === 'hi' ? 'प्रमुख सुविधाएँ' : 'Supply highlights'}
    >
      <div className="animate-marquee items-center gap-8">
        {[...list, ...list].map((text, idx) => (
          <span
            key={`${idx}-${text}`}
            className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-xs font-bold tracking-[0.04em] uppercase"
          >
            <span
              className="inline-block h-1.5 w-1.5 rotate-45 bg-[#6A1B1F]"
              aria-hidden="true"
            />
            <span>{text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
