import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { ProductItem } from '../../data/products';
import { getProductWhatsAppUrl } from '../../utils/whatsapp';
import { ResilientImage } from '../ui/ResilientImage';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

interface ProductCardProps {
  product: ProductItem;
}

const PACK_OPTIONS = [
  { value: '1 kg', label: { en: '1 kg', hi: '1 किग्रा' } },
  { value: '5 kg', label: { en: '5 kg', hi: '5 किग्रा' } },
  { value: 'Loose Bulk', label: { en: 'Loose Bulk', hi: 'लूज़ बल्क' } },
  { value: 'Custom Branded', label: { en: 'Custom Pack', hi: 'कस्टम पैक' } },
];

export function ProductCard({ product }: ProductCardProps) {
  const { language } = useApp();
  const [selectedPack, setSelectedPack] = useState(PACK_OPTIONS[0].value);
  const whatsappUrl = getProductWhatsAppUrl(product, language, selectedPack);

  const primaryName = language === 'hi' ? product.nameHi : product.nameEn;
  const secondaryName = language === 'hi' ? product.nameEn : product.nameHi;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DDD6C4] bg-[#FFFFFF] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B08C45] hover:shadow-md sm:p-5">
      {/* Studio Packaging Mockup / Spice Photo Stage */}
      <div
        className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl ${
          product.isMockupPack ? 'bg-[#FFFFFF] px-2 py-2' : 'bg-[#F8F7F2]'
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
              ? 'object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]'
              : 'object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]'
          }
        />
      </div>

      {/* Clean Title + Price Split Row (Rakesh Masala style, zero fake star ratings) */}
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2.5">
          <div className="min-w-0">
            <h3
              className={`text-base font-semibold leading-snug text-[#6A1B1F] transition-colors group-hover:text-[#13402A] sm:text-[17px] ${
                language === 'hi' ? 'font-display-hi' : 'font-display-en'
              }`}
            >
              {primaryName}
            </h3>
            <p
              className={`mt-0.5 truncate text-xs text-[#565B53] ${
                language === 'hi' ? 'font-body-en' : 'font-body-hi'
              }`}
            >
              {secondaryName}
            </p>
          </div>

          <span
            className={`shrink-0 text-right tabular-nums ${
              product.hasPublishedRate
                ? 'text-base font-bold text-[#1F2420]'
                : 'pt-0.5 text-xs font-medium text-[#565B53]'
            }`}
          >
            {product.priceLabel[language]}
          </span>
        </div>

        <p className="mt-2 text-[11px] font-medium text-[#13402A]">
          {language === 'hi' ? 'लूज़ बल्क पर कोई MOQ नहीं' : 'No MOQ · Loose bulk supply'}
          {product.hasPublishedRate
            ? language === 'hi'
              ? ' · सांकेतिक दर'
              : ' · Indicative'
            : ''}
        </p>

        {/* Bottom Selector + Golden WhatsApp Action Button */}
        <div className="mt-auto flex items-center gap-2 pt-4">
          <div className="relative w-[108px] shrink-0 sm:w-[114px]">
            <select
              aria-label={language === 'hi' ? 'पैक चुनें' : 'Select pack option'}
              value={selectedPack}
              onChange={(e) => setSelectedPack(e.target.value)}
              className="h-10 w-full appearance-none rounded-lg border border-[#DDD6C4] bg-[#FFFFFF] pl-2.5 pr-7 text-xs font-medium text-[#1F2420] transition-colors hover:border-[#B08C45] focus:border-[#13402A] focus:outline-none"
            >
              {PACK_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label[language]}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#565B53]"
              aria-hidden="true"
            />
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#D9B150] px-2.5 text-[11px] font-bold tracking-[0.04em] uppercase text-[#1F2420] transition-colors duration-150 hover:bg-[#C69C3A] sm:text-xs"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
            <span>{language === 'hi' ? 'पूछें' : 'Enquire'}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
