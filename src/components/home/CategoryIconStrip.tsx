import { Flame, Leaf, PackageCheck, Sparkles, Tag } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { ProductCategoryId } from '../../data/products';

interface QuickCategoryItem {
  id: string;
  label: { en: string; hi: string };
  icon: typeof Flame;
  action: 'all' | 'priced' | 'wholesale' | ProductCategoryId;
}

const QUICK_CATEGORIES: QuickCategoryItem[] = [
  {
    id: 'powdered',
    label: { en: 'Ground Spices', hi: 'पिसे मसाले' },
    icon: Flame,
    action: 'powdered',
  },
  {
    id: 'blended',
    label: { en: 'Blend Masalas', hi: 'ब्लेंडेड मसाले' },
    icon: Sparkles,
    action: 'blended',
  },
  {
    id: 'whole',
    label: { en: 'Whole Spices', hi: 'खड़े मसाले' },
    icon: Leaf,
    action: 'whole',
  },
  {
    id: 'priced',
    label: { en: 'Published Rates', hi: 'प्रकाशित दरें' },
    icon: Tag,
    action: 'priced',
  },
  {
    id: 'wholesale',
    label: { en: 'Custom Packing', hi: 'कस्टम पैकिंग' },
    icon: PackageCheck,
    action: 'wholesale',
  },
];

/**
 * Clean line-art category icon strip above the Best Sellers carousel,
 * matching the scannable Rakesh Masala merchandising bar.
 */
export function CategoryIconStrip() {
  const { language, navigate } = useApp();

  const handleClick = (action: QuickCategoryItem['action']) => {
    if (action === 'wholesale') {
      navigate('/wholesale');
      return;
    }
    if (action === 'priced') {
      navigate('/products', { pricedOnly: true });
      return;
    }
    if (action === 'all') {
      navigate('/products');
      return;
    }
    navigate('/products', { category: action });
  };

  return (
    <div className="no-scrollbar -mx-1 flex items-center justify-start gap-6 overflow-x-auto px-1 pb-2 sm:justify-center sm:gap-10">
      {QUICK_CATEGORIES.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleClick(item.action)}
            className="group flex shrink-0 flex-col items-center gap-2.5 text-center transition-transform duration-150 hover:-translate-y-0.5"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E5DCD0] bg-[#FAF7F2] text-[#6A1B1F] shadow-xs transition-colors group-hover:border-[#C99A38] group-hover:bg-[#6A1B1F] group-hover:text-[#E5BE5C]">
              <Icon className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
            </span>
            <span className="whitespace-nowrap text-xs font-semibold text-[#1F1B1A] transition-colors group-hover:text-[#6A1B1F]">
              {item.label[language]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
