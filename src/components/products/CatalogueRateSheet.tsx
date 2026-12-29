import { Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BRAND_CONFIG } from '../../data/brand';
import { PRODUCT_CATEGORIES, type ProductItem } from '../../data/products';
import { getProductWhatsAppUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

interface CatalogueRateSheetProps {
  products: ProductItem[];
  heading?: string;
  compact?: boolean;
}

/**
 * Editorial trade ledger displaying products, indicative ₹/kg prices,
 * MOQ status, and one-click WhatsApp enquiry triggers directly from the PDF catalogue.
 * Renders stacked rate cards on mobile (<768px) and a structured ledger table on tablet/desktop (md+).
 */
export function CatalogueRateSheet({
  products,
  heading,
  compact = false,
}: CatalogueRateSheetProps) {
  const { language } = useApp();

  return (
    <div className="overflow-hidden rounded-lg border border-[#DDD6C4] bg-[#FFFFFF] shadow-sm">
      {/* Ledger Header Bar */}
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[#E5DCD0] bg-[#6A1B1F] px-4 py-4 text-[#FFFFFF] sm:flex-row sm:items-center sm:px-6">
        <div className="min-w-0">
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#E5BE5C]">
            {language === 'hi'
              ? 'आधिकारिक थोक दर सूची'
              : 'Indicative Rate Catalogue'}
          </p>
          <h3
            className={`mt-0.5 text-lg font-semibold sm:text-xl ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {heading ??
              (language === 'hi'
                ? 'उत्पाद एवं सांकेतिक दरें (प्रति किग्रा)'
                : 'Products & Indicative Rates (per kg)')}
          </h3>
        </div>
        <a
          href={BRAND_CONFIG.cataloguePdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          download
          className="inline-flex min-h-[40px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#E5BE5C]/70 bg-[#4B0F13]/70 px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#E5BE5C] hover:text-[#4B0F13] sm:w-auto"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {language === 'hi' ? 'PDF कैटलॉग डाउनलोड करें' : 'Download PDF Catalogue'}
          </span>
        </a>
      </div>

      {/* Mobile Stacked Rate List (zero horizontal scroll!) */}
      <ul className="divide-y divide-[#DDD6C4]/80 md:hidden">
        {products.map((product, index) => {
          const cat = PRODUCT_CATEGORIES.find((c) => c.id === product.category);
          const primaryName =
            language === 'hi' ? product.nameHi : product.nameEn;
          const secondaryName =
            language === 'hi' ? product.nameEn : product.nameHi;
          const whatsappUrl = getProductWhatsAppUrl(product, language);

          return (
            <li
              key={product.id}
              className={`px-4 py-4 ${
                index % 2 === 1 ? 'bg-[#F8F7F2]/35' : 'bg-[#FFFFFF]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-2.5">
                  <span
                    className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border border-[#1F2420]/15"
                    style={{ backgroundColor: product.spiceTone }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[#1F2420]">
                      {primaryName}
                    </p>
                    <p
                      className={`text-xs text-[#565B53] ${
                        language === 'hi' ? 'font-body-en' : 'font-body-hi'
                      }`}
                    >
                      {secondaryName}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right tabular-nums">
                  {product.hasPublishedRate ? (
                    <span className="text-sm font-semibold text-[#6A1B1F]">
                      {product.priceLabel[language]}
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-[#565B53]">
                      {product.priceLabel[language]}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pl-5">
                <p className="text-[11px] text-[#565B53]">
                  <span>{cat ? cat.name[language] : ''}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span className="text-[#13402A]">
                    {language === 'hi' ? 'कोई MOQ नहीं' : 'No MOQ (bulk)'}
                  </span>
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-md border border-[#DDD6C4] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#13402A] transition-colors hover:border-[#13402A] hover:bg-[#13402A] hover:text-[#FFFFFF]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>{language === 'hi' ? 'पूछें' : 'WhatsApp'}</span>
                </a>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Tablet & Desktop Ledger Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#DDD6C4] bg-[#F8F7F2]/80 text-xs font-semibold tracking-[0.06em] uppercase text-[#565B53]">
              <th className="px-6 py-3.5">
                {language === 'hi' ? 'उत्पाद' : 'Product'}
              </th>
              <th className="px-4 py-3.5">
                {language === 'hi' ? 'श्रेणी' : 'Category'}
              </th>
              <th className="px-4 py-3.5 text-right">
                {language === 'hi' ? 'दर' : 'Rate'}
              </th>
              {!compact ? (
                <th className="px-4 py-3.5">
                  {language === 'hi' ? 'न्यूनतम ऑर्डर (MOQ)' : 'MOQ'}
                </th>
              ) : null}
              <th className="px-6 py-3.5 text-right">
                {language === 'hi' ? 'पूछताछ' : 'Enquire'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DDD6C4]/75">
            {products.map((product, index) => {
              const cat = PRODUCT_CATEGORIES.find(
                (c) => c.id === product.category
              );
              const primaryName =
                language === 'hi' ? product.nameHi : product.nameEn;
              const secondaryName =
                language === 'hi' ? product.nameEn : product.nameHi;
              const whatsappUrl = getProductWhatsAppUrl(product, language);

              return (
                <tr
                  key={product.id}
                  className={`transition-colors duration-150 hover:bg-[#F8F7F2]/90 ${
                    index % 2 === 1 ? 'bg-[#F8F7F2]/35' : 'bg-[#FFFFFF]'
                  }`}
                >
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full border border-[#1F2420]/15"
                        style={{ backgroundColor: product.spiceTone }}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium text-[#1F2420]">
                          {primaryName}
                        </p>
                        <p
                          className={`text-xs text-[#565B53] ${
                            language === 'hi' ? 'font-body-en' : 'font-body-hi'
                          }`}
                        >
                          {secondaryName}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3.5 text-xs text-[#565B53]">
                    {cat ? cat.name[language] : ''}
                  </td>

                  <td className="px-4 py-3.5 text-right tabular-nums">
                    {product.hasPublishedRate ? (
                      <span className="font-semibold text-[#6A1B1F]">
                        {product.priceLabel[language]}
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-[#565B53]">
                        {product.priceLabel[language]}
                      </span>
                    )}
                  </td>

                  {!compact ? (
                    <td className="px-4 py-3.5 text-xs text-[#13402A]">
                      {product.moq[language]}
                    </td>
                  ) : null}

                  <td className="px-6 py-3.5 text-right">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#DDD6C4] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#13402A] transition-colors hover:border-[#13402A] hover:bg-[#13402A] hover:text-[#FFFFFF]"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>{language === 'hi' ? 'पूछें' : 'WhatsApp'}</span>
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Ledger Footer Disclaimer */}
      <div className="flex flex-col items-start justify-between gap-2 border-t border-[#DDD6C4] bg-[#F8F7F2]/60 px-4 py-3.5 text-xs text-[#565B53] sm:flex-row sm:items-center sm:px-6">
        <p>{BRAND_CONFIG.commercialTerms.indicativeDisclaimer[language]}</p>
        <p className="shrink-0 font-medium text-[#13402A]">
          {BRAND_CONFIG.commercialTerms.shippingOffer[language]}
        </p>
      </div>
    </div>
  );
}
