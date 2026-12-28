import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { ProductCategory } from '../../data/products';
import { ResilientImage } from '../ui/ResilientImage';

interface CategoryCardProps {
  category: ProductCategory;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const { language, navigate } = useApp();

  const primaryName = category.name[language];
  const secondaryName =
    language === 'hi' ? category.name.en : category.name.hi;

  return (
    <button
      type="button"
      onClick={() => navigate('/products', { category: category.id })}
      className="group flex h-full w-full flex-col overflow-hidden rounded-lg border border-[#DFD5C5] bg-[#FFFFFF] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C99A38]/80 hover:shadow-md focus-visible:outline-2 focus-visible:outline-[#C99A38]"
    >
      <ResilientImage
        src={category.imagePath}
        alt={category.imageAlt[language]}
        fallbackLabel={primaryName}
        className="aspect-[4/3] w-full border-b border-[#DFD5C5]/70"
        imgClassName="transition-transform duration-300 group-hover:scale-[1.04]"
      />
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs text-[#5F5953]">
          {category.productCountNote[language]}
        </p>
        <h3
          className={`mt-2 text-2xl font-semibold text-[#641F2B] ${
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
          {category.description[language]}
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-[#641F2B] transition-transform duration-150 group-hover:translate-x-0.5">
          <span>
            {language === 'hi' ? 'श्रेणी देखें' : 'Browse category'}
          </span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}
