import { BRAND_CONFIG, type Language } from '../data/brand';
import type { ProductItem } from '../data/products';

/**
 * Builds an encoded WhatsApp click-to-chat URL using the official brand number.
 */
export function buildWhatsAppUrl(message: string): string {
  const digits = BRAND_CONFIG.whatsapp.phoneNumberDigits.replace(/\D/g, '');
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${digits}?text=${encoded}`;
}

/**
 * Pre-filled general enquiry message respecting the selected language.
 */
export function getGeneralWhatsAppUrl(language: Language): string {
  const message =
    language === 'hi'
      ? 'नमस्ते मिश्रा मसाले टीम, मुझे थोक/लूज़ बल्क मसालों और वर्तमान दरों के बारे में जानकारी चाहिए।'
      : 'Hello Mishra Spices team, I would like to enquire about your spices, bulk supply rates, and availability.';
  return buildWhatsAppUrl(message);
}

/**
 * Pre-filled product-specific WhatsApp enquiry link using the real PDF rate.
 */
export function getProductWhatsAppUrl(
  product: Pick<ProductItem, 'nameEn' | 'nameHi' | 'priceLabel' | 'hasPublishedRate'>,
  language: Language,
  packOption?: string,
  quantity?: number
): string {
  const rateText = product.priceLabel[language];
  const qtyText = quantity && quantity > 1 ? ` × ${quantity}` : '';
  const packLineHi = packOption ? ` · पैक/मात्रा: ${packOption}${qtyText}` : '';
  const packLineEn = packOption ? ` · Pack/Supply: ${packOption}${qtyText}` : '';
  const message =
    language === 'hi'
      ? `नमस्ते मिश्रा मसाले टीम, मुझे "${product.nameHi} (${product.nameEn})" के बारे में जानकारी चाहिए। ${
          product.hasPublishedRate ? `सांकेतिक दर: ${rateText}` : 'दर: पूछने पर'
        }${packLineHi}। कृपया वर्तमान उपलब्धता और ऑर्डर विवरण साझा करें।`
      : `Hello Mishra Spices team, I would like to enquire about ${product.nameEn} (${product.nameHi}). ${
          product.hasPublishedRate
            ? `Indicative rate listed: ${rateText}`
            : 'Listed as: Price on Request'
        }${packLineEn}. No MOQ for loose bulk supply — please confirm availability and current rate.`;
  return buildWhatsAppUrl(message);
}

export interface CartWhatsAppItem {
  productNameEn: string;
  productNameHi: string;
  packOption: string;
  quantity: number;
  pricePerKg: number | null;
  priceLabel: string;
}

/**
 * Builds a single consolidated WhatsApp enquiry message for multiple selected spices.
 */
export function getEnquiryCartWhatsAppUrl(
  items: CartWhatsAppItem[],
  language: Language,
  note?: string
): string {
  if (items.length === 0) {
    return getGeneralWhatsAppUrl(language);
  }

  const lines =
    language === 'hi'
      ? [
          'नमस्ते मिश्रा मसाले टीम, मुझे निम्नलिखित मसालों की दरें और उपलब्धता चाहिए:',
          '',
          ...items.map(
            (item, idx) =>
              `${idx + 1}. ${item.productNameHi} (${item.productNameEn}) — पैक: ${item.packOption} × ${item.quantity} (${item.priceLabel})`
          ),
        ]
      : [
          'Hello Mishra Spices team, I would like current rates & availability for this enquiry list:',
          '',
          ...items.map(
            (item, idx) =>
              `${idx + 1}. ${item.productNameEn} (${item.productNameHi}) — Pack: ${item.packOption} × ${item.quantity} (${item.priceLabel})`
          ),
        ];

  if (note?.trim()) {
    lines.push(
      '',
      language === 'hi' ? `नोट/शहर: ${note.trim()}` : `Note / City: ${note.trim()}`
    );
  }

  lines.push(
    '',
    language === 'hi'
      ? 'कृपया अंतिम दर, पैकिंग और डिस्पैच समय साझा करें।'
      : 'Please confirm final rates, packing options, and dispatch timeline.'
  );

  return buildWhatsAppUrl(lines.join('\n'));
}

/**
 * Pre-filled custom branded / private-label packing enquiry link.
 */
export function getCustomPackingWhatsAppUrl(language: Language): string {
  const message =
    language === 'hi'
      ? 'नमस्ते मिश्रा मसाले टीम, मुझे अपने ब्रांड नाम से कस्टम ब्रांडेड पैकिंग के MOQ और प्रक्रिया की जानकारी चाहिए।'
      : 'Hello Mishra Spices team, I am interested in custom branded packing under my own brand name. Please share applicable MOQ and details.';
  return buildWhatsAppUrl(message);
}

/**
 * Pre-filled WhatsApp message formatted from validated Contact Form fields.
 */
export function buildContactFormMessage(
  fields: { name: string; phone: string; email?: string; message: string },
  language: Language
): string {
  if (language === 'hi') {
    const lines = [
      'नमस्ते मिश्रा मसाले टीम, मुझे एक पूछताछ भेजनी है:',
      `नाम: ${fields.name.trim()}`,
      `फ़ोन: ${fields.phone.trim()}`,
    ];
    if (fields.email?.trim()) {
      lines.push(`ईमेल: ${fields.email.trim()}`);
    }
    lines.push(`संदेश: ${fields.message.trim()}`);
    return lines.join('\n');
  }

  const lines = [
    'Hello Mishra Spices team, I have an enquiry:',
    `Name: ${fields.name.trim()}`,
    `Phone: ${fields.phone.trim()}`,
  ];
  if (fields.email?.trim()) {
    lines.push(`Email: ${fields.email.trim()}`);
  }
  lines.push(`Message: ${fields.message.trim()}`);
  return lines.join('\n');
}

export function buildMailtoUrl(fields: {
  name: string;
  phone: string;
  email?: string;
  message: string;
}): string {
  const subject = encodeURIComponent(`Website Enquiry — ${fields.name.trim()}`);
  const bodyLines = [
    `Name: ${fields.name.trim()}`,
    `Phone: ${fields.phone.trim()}`,
  ];
  if (fields.email?.trim()) {
    bodyLines.push(`Email: ${fields.email.trim()}`);
  }
  bodyLines.push('', fields.message.trim());
  return `mailto:${BRAND_CONFIG.contact.email}?subject=${subject}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}
