import { BRAND_CONFIG, type Language } from '../data/brand';
import type { ProductItem } from '../data/products';

/**
 * Builds an encoded WhatsApp click-to-chat URL using the central brand number.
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
      ? 'नमस्ते मिश्रा मसाले टीम, मुझे आपके मसालों और उपलब्ध पैक साइज़ के बारे में जानकारी चाहिए।'
      : 'Hello Mishra Spices team, I would like to enquire about your spices and available pack sizes.';
  return buildWhatsAppUrl(message);
}

/**
 * Pre-filled product-specific WhatsApp enquiry link.
 */
export function getProductWhatsAppUrl(
  product: Pick<ProductItem, 'nameEn' | 'nameHi' | 'packSizes'>,
  language: Language
): string {
  const sizes = product.packSizes.join(', ');
  const message =
    language === 'hi'
      ? `नमस्ते मिश्रा मसाले टीम, मुझे "${product.nameHi} (${product.nameEn})" के बारे में जानकारी चाहिए। उपलब्ध पैक साइज़: ${sizes}। कृपया विवरण साझा करें।`
      : `Hello Mishra Spices team, I would like to enquire about ${product.nameEn} (${product.nameHi}). Listed pack sizes: ${sizes}. Please share availability and details.`;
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
