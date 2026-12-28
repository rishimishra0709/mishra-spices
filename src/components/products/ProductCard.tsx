import { MessageCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PRODUCT_CATEGORIES, type ProductItem } from '../../data/products';
import { getProductWhatsAppUrl } from '../../utils/whatsapp';
import { ResilientImage } from '../ui/ResilientImage';

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const { language } = useApp();
  const category = PRODUCT_CATEGORIES.find((c) => c.id === product.category);
  const whatsappUrl = getProductWhatsAppUrl(product, language);

  const primaryName = language === 'hi' ? product.nameHi : product.nameEn;
  const secondaryName = language === 'hi' ? product.nameEn : product.nameHi;
  const description =
    language === 'hi' ? product.shortDescriptionHi : product.shortDescriptionEn;
  const categoryLabel = category ? category.name[language] : '';

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#DFD5C5] bg-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C99A38]/70 hover:shadow-md">
      <ResilientImage
        src={product.imagePath}
        alt={product.imageAlt[language]}
        fallbackLabel={primaryName}
        tone={product.spiceTone}
        className="aspect-[4/3] w-full border-b border-[#DFD5C5]/70"
        imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
      />

      <div className="flex flex-1 flex-col p-6">
        {/* Quiet unboxed metadata line — no pills */}
        <p className="flex flex-wrap items-center gap-x-2 text-xs text-[#5F5953]">
          <span
            className="font-medium text-[#641F2B]"
            style={{ color: '#641F2B' }}
          >
            {categoryLabel}
          </span>
          {product.isPlaceholder ? (
            <>
              <span aria-hidden="true">·</span>
              <span>
                {language === 'hi' ? 'नमूना विवरण' : 'Sample listing'}
              </span>
            </>
          ) : null}
        </p>

        <h3
          className={`mt-2 text-xl font-semibold leading-snug text-[#34302D] ${
            language === 'hi' ? 'font-display-hi' : 'font-display-en'
          }`}
        >
          {primaryName}
        </h3>
        <p
          className={`mt-0.5 text-sm text-[#5F5953] ${
            language === 'hi' ? 'font-body-en' : 'font-body-hi'
          }`}
        >
          {secondaryName}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#5F5953]">
          {description}
        </p>

        {product.ingredients ? (
          <p className="mt-3 text-xs leading-relaxed text-[#5F5953]/90">
            <span className="font-medium text-[#34302D]">
              {language === 'hi' ? 'सामग्री: ' : 'Ingredients: '}
            </span>
            {product.ingredients[language]}
          </p>
        ) : null}

        <div className="mt-auto pt-5">
          <div className="border-t border-[#DFD5C5]/80 pt-4">
            <p className="text-xs text-[#5F5953]">
              <span className="font-medium text-[#34302D]">
                {language === 'hi' ? 'पैक साइज़: ' : 'Pack sizes: '}
              </span>
              <span className="tabular-nums">
                {product.packSizes.join(' · ')}
              </span>
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md border border-[#641F2B] bg-transparent px-4 py-2 text-sm font-medium text-[#641F2B] transition-colors duration-150 hover:bg-[#641F2B] hover:text-[#FFFFFF]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">
              {language === 'hi'
                ? 'व्हाट्सएप पर पूछें'
                : 'Enquire on WhatsApp'}
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}
