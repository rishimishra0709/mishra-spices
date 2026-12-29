import { useState } from 'react';
import { Check, ChevronDown, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { ProductItem } from '../../data/products';
import { getProductWhatsAppUrl } from '../../utils/whatsapp';
import { ResilientImage } from '../ui/ResilientImage';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

interface ProductCardProps {
  product: ProductItem;
}

export const PACK_OPTIONS = [
  { value: '1 kg', label: { en: '1 kg', hi: '1 किग्रा' } },
  { value: '5 kg', label: { en: '5 kg', hi: '5 किग्रा' } },
  { value: '500g', label: { en: '500 g', hi: '500 ग्राम' } },
  { value: 'Loose Bulk', label: { en: 'Loose Bulk', hi: 'लूज़ बल्क' } },
  { value: 'Custom Branded', label: { en: 'Custom Pack', hi: 'कस्टम पैक' } },
];

export function ProductCard({ product }: ProductCardProps) {
  const { language, navigateToProduct, addToCart } = useApp();
  const [selectedPack, setSelectedPack] = useState(PACK_OPTIONS[0].value);
  const [justAdded, setJustAdded] = useState(false);

  const whatsappUrl = getProductWhatsAppUrl(product, language, selectedPack);
  const primaryName = language === 'hi' ? product.nameHi : product.nameEn;
  const secondaryName = language === 'hi' ? product.nameEn : product.nameHi;

  const handleAdd = () => {
    addToCart(product.id, selectedPack, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5DCD0] bg-[#FFFFFF] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C99A38] hover:shadow-[0_14px_30px_-16px_rgba(75,15,19,0.22)] sm:p-5">
      {/* Studio Packaging Mockup / Spice Photo Stage — clicks through to PDP */}
      <button
        type="button"
        onClick={() => navigateToProduct(product.slug)}
        className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl text-left ${
          product.isMockupPack ? 'bg-[#FFFFFF] px-2 py-2' : 'bg-[#FAF7F2]'
        }`}
      >
        <ResilientImage
          src={product.imagePath}
          alt={product.imageAlt[language]}
          fallbackLabel={primaryName}
          tone={product.spiceTone}
          className="h-full w-full"
          imgClassName={
            product.isMockupPack
              ? 'object-contain transition-transform duration-300 ease-out group-hover:scale-[1.05]'
              : 'object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]'
          }
        />

        {product.hasPublishedRate ? (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-[#13402A] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.04em] uppercase text-[#FFFFFF]">
            {language === 'hi' ? 'दर प्रकाशित' : 'Rate Listed'}
          </span>
        ) : null}
      </button>

      {/* Clean Title + Price Split Row (Zero fake star ratings) */}
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2.5">
          <div className="min-w-0">
            <button
              type="button"
              onClick={() => navigateToProduct(product.slug)}
              className={`block text-left text-base font-bold leading-snug text-[#6A1B1F] transition-colors hover:text-[#13402A] sm:text-[17px] ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {primaryName}
            </button>
            <p
              className={`mt-0.5 truncate text-xs text-[#5C524E] ${
                language === 'hi' ? 'font-body-en' : 'font-body-hi'
              }`}
            >
              {secondaryName}
            </p>
          </div>

          <span
            className={`shrink-0 text-right tabular-nums ${
              product.hasPublishedRate
                ? 'text-base font-bold text-[#1F1B1A]'
                : 'pt-0.5 text-[11px] font-semibold text-[#5C524E]'
            }`}
          >
            {product.priceLabel[language]}
          </span>
        </div>

        <p className="mt-2 text-[11px] font-medium text-[#13402A]">
          {language === 'hi'
            ? 'लूज़ बल्क · कोई MOQ नहीं'
            : 'No MOQ · Loose bulk supply'}
        </p>

        {/* Bottom Selector + Add-to-List + Direct WhatsApp Action */}
        <div className="mt-auto space-y-2 pt-4">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <select
                aria-label={
                  language === 'hi' ? 'पैक चुनें' : 'Select pack option'
                }
                value={selectedPack}
                onChange={(e) => setSelectedPack(e.target.value)}
                className="h-9 w-full appearance-none rounded-lg border border-[#E5DCD0] bg-[#FAF7F2] pl-2.5 pr-7 text-xs font-semibold text-[#1F1B1A] transition-colors hover:border-[#C99A38] focus:border-[#6A1B1F] focus:outline-none"
              >
                {PACK_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label[language]}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5C524E]"
                aria-hidden="true"
              />
            </div>

            <button
              type="button"
              onClick={handleAdd}
              aria-label={
                language === 'hi'
                  ? `${primaryName} को पूछताछ सूची में जोड़ें`
                  : `Add ${primaryName} to enquiry list`
              }
              className={`inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-lg border px-2.5 text-[11px] font-bold transition-colors ${
                justAdded
                  ? 'border-[#13402A] bg-[#13402A] text-[#FFFFFF]'
                  : 'border-[#6A1B1F]/25 bg-[#FFFFFF] text-[#6A1B1F] hover:border-[#6A1B1F] hover:bg-[#6A1B1F] hover:text-[#FFFFFF]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{language === 'hi' ? 'जुड़ा' : 'Added'}</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{language === 'hi' ? 'सूची' : 'Add'}</span>
                </>
              )}
            </button>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#E5BE5C] px-3 text-[11px] font-bold tracking-[0.05em] uppercase text-[#4B0F13] transition-colors duration-150 hover:bg-[#C99A38] hover:text-[#FFFFFF] sm:text-xs"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
            <span>
              {language === 'hi' ? 'व्हाट्सएप पर पूछें' : 'Enquire on WhatsApp'}
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}
