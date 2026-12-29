import { useMemo, useState } from 'react';
import {
  Check,
  ChevronRight,
  Leaf,
  Minus,
  PackageCheck,
  Phone,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  ZoomIn,
  X,
} from 'lucide-react';
import { ProductCard } from '../components/products/ProductCard';
import { ResilientImage } from '../components/ui/ResilientImage';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';
import { useApp } from '../context/AppContext';
import { BRAND_CONFIG } from '../data/brand';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import {
  getCustomPackingWhatsAppUrl,
  getProductWhatsAppUrl,
} from '../utils/whatsapp';

interface PackVariant {
  id: string;
  label: { en: string; hi: string };
  kgMultiplier: number | null;
}

const PDP_VARIANTS: PackVariant[] = [
  { id: '500g', label: { en: '500 g', hi: '500 ग्राम' }, kgMultiplier: 0.5 },
  { id: '1 kg', label: { en: '1 kg', hi: '1 किग्रा' }, kgMultiplier: 1 },
  { id: '5 kg', label: { en: '5 kg', hi: '5 किग्रा' }, kgMultiplier: 5 },
  { id: '25 kg', label: { en: '25 kg Bag', hi: '25 किग्रा बोरी' }, kgMultiplier: 25 },
  {
    id: 'Loose Bulk',
    label: { en: 'Loose Bulk (No MOQ)', hi: 'लूज़ बल्क (कोई MOQ नहीं)' },
    kgMultiplier: null,
  },
  {
    id: 'Custom Branded',
    label: { en: 'Custom Branded', hi: 'कस्टम पैक' },
    kgMultiplier: null,
  },
];

type PdpTab = 'description' | 'bulk' | 'storage';

export function ProductDetailPage() {
  const {
    language,
    activeProductSlug,
    navigate,
    addToCart,
    setCartOpen,
  } = useApp();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === activeProductSlug) ?? null,
    [activeProductSlug]
  );

  const [selectedVariantId, setSelectedVariantId] = useState<string>('1 kg');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<PdpTab>('description');
  const [copied, setCopied] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-20 text-center">
        <h1 className="font-display-en text-3xl font-bold text-[#6A1B1F]">
          {language === 'hi' ? 'उत्पाद नहीं मिला' : 'Product Not Found'}
        </h1>
        <button
          type="button"
          onClick={() => navigate('/products')}
          className="mt-6 rounded-full bg-[#6A1B1F] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF]"
        >
          {language === 'hi' ? 'सभी मसाले देखें' : 'Back to Catalogue'}
        </button>
      </div>
    );
  }

  const category = PRODUCT_CATEGORIES.find((c) => c.id === product.category);
  const primaryName = language === 'hi' ? product.nameHi : product.nameEn;
  const secondaryName = language === 'hi' ? product.nameEn : product.nameHi;
  const selectedVariant =
    PDP_VARIANTS.find((v) => v.id === selectedVariantId) ?? PDP_VARIANTS[1];

  const gallery = [
    {
      src: product.imagePath,
      alt: product.imageAlt[language],
      contain: Boolean(product.isMockupPack),
    },
    ...(category
      ? [
          {
            src: category.imagePath,
            alt: category.imageAlt[language],
            contain: false,
          },
        ]
      : []),
    {
      src: BRAND_CONFIG.media.manufacturing,
      alt:
        language === 'hi'
          ? 'स्वच्छ मसाला छंटाई और पिसाई प्रक्रिया'
          : 'Careful spice sorting and grinding craft',
      contain: false,
    },
  ];

  const currentImg = gallery[activeImageIdx] ?? gallery[0];

  const computedEstimate =
    product.pricePerKg !== null && selectedVariant.kgMultiplier !== null
      ? Math.round(product.pricePerKg * selectedVariant.kgMultiplier * quantity)
      : null;

  const whatsappUrl = getProductWhatsAppUrl(
    product,
    language,
    selectedVariant.id,
    quantity
  );

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, 4);

  const handleAddToList = () => {
    addToCart(product.id, selectedVariant.id, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: primaryName, url: shareUrl });
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="animate-fade-settle bg-[#FFFFFF]">
      {/* Soft Cream Breadcrumb Bar (Rakesh Masala style) */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-[#E5DCD0] bg-[#FAF7F2]"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-4 py-3 text-xs text-[#5C524E] sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="hover:text-[#6A1B1F]"
          >
            {language === 'hi' ? 'होम' : 'Home'}
          </button>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="hover:text-[#6A1B1F]"
          >
            {language === 'hi' ? 'उत्पाद' : 'Shop'}
          </button>
          {category ? (
            <>
              <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              <button
                type="button"
                onClick={() => navigate('/products', { category: category.id })}
                className="hover:text-[#6A1B1F]"
              >
                {category.name[language]}
              </button>
            </>
          ) : null}
          <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
          <span className="font-semibold text-[#6A1B1F]">{primaryName}</span>
        </div>
      </nav>

      {/* Main 2-Column Product Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Gallery + Thumbnails */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#E5DCD0] bg-[#FAF7F2] p-4 sm:p-6">
              <div
                className={`flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl ${
                  currentImg.contain ? 'bg-[#FFFFFF] p-4' : 'bg-[#FAF7F2]'
                }`}
              >
                <ResilientImage
                  src={currentImg.src}
                  alt={currentImg.alt}
                  fallbackLabel={primaryName}
                  tone={product.spiceTone}
                  className="h-full w-full"
                  imgClassName={
                    currentImg.contain ? 'object-contain' : 'object-cover'
                  }
                />
              </div>

              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label={language === 'hi' ? 'चित्र बड़ा करें' : 'Zoom image'}
                className="absolute right-6 top-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DCD0] bg-[#FFFFFF]/95 text-[#6A1B1F] shadow-sm transition-colors hover:bg-[#6A1B1F] hover:text-[#FFFFFF]"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>

              {product.hasPublishedRate ? (
                <span className="absolute left-6 top-6 rounded-full bg-[#13402A] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.04em] text-[#FFFFFF]">
                  {language === 'hi' ? 'प्रकाशित दर' : 'Published Rate'}
                </span>
              ) : null}
            </div>

            {/* Thumbnail Strip */}
            <div className="mt-4 grid grid-cols-3 gap-3 sm:max-w-sm">
              {gallery.map((img, idx) => (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`aspect-square overflow-hidden rounded-2xl border-2 bg-[#FFFFFF] p-1.5 transition-all ${
                    idx === activeImageIdx
                      ? 'border-[#6A1B1F] shadow-sm'
                      : 'border-[#E5DCD0] opacity-80 hover:opacity-100'
                  }`}
                >
                  <ResilientImage
                    src={img.src}
                    alt=""
                    fallbackLabel={primaryName}
                    className="h-full w-full rounded-xl"
                    imgClassName={
                      img.contain ? 'object-contain' : 'object-cover rounded-xl'
                    }
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Title, Variants, Indicative Price, WhatsApp & Enquiry Bag Actions */}
          <div className="lg:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C99A38]">
                  {category?.name[language]}
                </p>
                <h1
                  className={`mt-1.5 text-3xl font-bold leading-tight text-[#6A1B1F] sm:text-4xl ${
                    language === 'hi' ? 'font-display-hi' : 'font-display-en'
                  }`}
                >
                  {primaryName}
                </h1>
                <p
                  className={`mt-1 text-base text-[#5C524E] ${
                    language === 'hi' ? 'font-body-en' : 'font-body-hi'
                  }`}
                >
                  {secondaryName}
                </p>
              </div>

              <button
                type="button"
                onClick={handleShare}
                aria-label={language === 'hi' ? 'लिंक शेयर करें' : 'Share product'}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5DCD0] bg-[#FAF7F2] text-[#6A1B1F] transition-colors hover:border-[#6A1B1F] hover:bg-[#6A1B1F] hover:text-[#FFFFFF]"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[#13402A]" />
                ) : (
                  <Share2 className="h-4 w-4" />
                )}
              </button>
            </div>

            <p className="mt-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#13402A]">
              {language === 'hi'
                ? 'शुद्ध • प्राकृतिक • असली स्वाद'
                : 'Pure • Honest • Authentic'}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#5C524E] sm:text-base">
              {language === 'hi'
                ? product.shortDescriptionHi
                : product.shortDescriptionEn}
            </p>

            {/* Indicative Price Box */}
            <div className="mt-6 rounded-2xl border border-[#E5DCD0] bg-[#FAF7F2] p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="text-3xl font-bold tabular-nums text-[#1F1B1A]">
                    {computedEstimate !== null
                      ? `~₹${computedEstimate.toLocaleString('en-IN')}`
                      : product.priceLabel[language]}
                  </span>
                  {product.hasPublishedRate ? (
                    <span className="ml-2 text-xs font-medium text-[#5C524E]">
                      ({product.priceLabel[language]} ·{' '}
                      {language === 'hi' ? 'सांकेतिक दर' : 'indicative'})
                    </span>
                  ) : null}
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#13402A]/10 px-2.5 py-1 text-[11px] font-bold text-[#13402A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#13402A]" />
                  {language === 'hi' ? 'थोक व खुदरा उपलब्ध' : 'Bulk & Retail Ready'}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[#5C524E]">
                {BRAND_CONFIG.commercialTerms.indicativeDisclaimer[language]}
              </p>
            </div>

            {/* Pill Variant Selector */}
            <div className="mt-6">
              <p className="text-xs font-bold tracking-[0.08em] uppercase text-[#1F1B1A]">
                {language === 'hi'
                  ? 'पैक / सप्लाई विकल्प चुनें:'
                  : 'Select Pack / Supply Option:'}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PDP_VARIANTS.map((variant) => {
                  const isActive = variant.id === selectedVariantId;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                        isActive
                          ? 'border-[#6A1B1F] bg-[#6A1B1F] text-[#FFFFFF] shadow-xs'
                          : 'border-[#E5DCD0] bg-[#FFFFFF] text-[#1F1B1A] hover:border-[#C99A38] hover:text-[#6A1B1F]'
                      }`}
                    >
                      {variant.label[language]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper + Dual Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-full border border-[#E5DCD0] bg-[#FAF7F2] px-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[#1F1B1A] transition-colors hover:bg-[#FFFFFF] hover:text-[#6A1B1F]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[34px] text-center text-sm font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[#1F1B1A] transition-colors hover:bg-[#FFFFFF] hover:text-[#6A1B1F]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToList}
                className={`inline-flex h-12 flex-1 min-w-[180px] items-center justify-center gap-2 rounded-full border-2 px-5 text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                  addedFeedback
                    ? 'border-[#13402A] bg-[#13402A] text-[#FFFFFF]'
                    : 'border-[#6A1B1F] bg-[#FAF7F2] text-[#6A1B1F] hover:bg-[#6A1B1F] hover:text-[#FFFFFF]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>
                      {language === 'hi' ? 'सूची में जुड़ गया' : 'Added to List'}
                    </span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    <span>
                      {language === 'hi'
                        ? 'पूछताछ सूची में जोड़ें'
                        : 'Add to Enquiry List'}
                    </span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#4B0F13] px-6 text-xs font-bold uppercase tracking-[0.06em] text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#6A1B1F]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                <span>
                  {language === 'hi'
                    ? 'व्हाट्सएप पर तुरंत पूछें'
                    : 'Enquire on WhatsApp Now'}
                </span>
              </a>

              <a
                href={`tel:+${BRAND_CONFIG.whatsapp.phoneNumberDigits}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#E5DCD0] bg-[#FFFFFF] px-5 text-xs font-bold tabular-nums text-[#1F1B1A] transition-colors hover:border-[#6A1B1F] hover:text-[#6A1B1F]"
              >
                <Phone className="h-4 w-4 text-[#C99A38]" />
                <span>{BRAND_CONFIG.whatsapp.displayNumber}</span>
              </a>
            </div>

            {addedFeedback ? (
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="mt-2.5 text-xs font-semibold text-[#13402A] underline underline-offset-4 hover:text-[#6A1B1F]"
              >
                {language === 'hi'
                  ? 'पूछताछ सूची खोलें और व्हाट्सएप भेजें →'
                  : 'Open Enquiry List & send on WhatsApp →'}
              </button>
            ) : null}

            {/* Inline Delivery & Bulk Callouts */}
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-[#E5DCD0] pt-5 text-xs font-medium text-[#1F1B1A]">
              <span className="inline-flex items-center gap-1.5 text-[#13402A]">
                <Truck className="h-4 w-4 text-[#C99A38]" />
                {BRAND_CONFIG.commercialTerms.shippingOffer[language]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <PackageCheck className="h-4 w-4 text-[#C99A38]" />
                {BRAND_CONFIG.commercialTerms.looseBulkMoq[language]}
              </span>
            </div>
          </div>
        </div>

        {/* Tabbed Product Information */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-[#E5DCD0] bg-[#FFFFFF]">
          <div
            role="tablist"
            className="flex flex-wrap gap-1 border-b border-[#E5DCD0] bg-[#FAF7F2] px-4 pt-3 sm:px-6"
          >
            {(
              [
                {
                  id: 'description',
                  label: { en: 'Description', hi: 'विवरण' },
                },
                {
                  id: 'bulk',
                  label: {
                    en: 'Bulk & Custom Packing',
                    hi: 'थोक व कस्टम पैकिंग',
                  },
                },
                {
                  id: 'storage',
                  label: {
                    en: 'Storage & Care',
                    hi: 'भंडारण व देखभाल',
                  },
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-t-xl px-5 py-3 text-xs font-bold uppercase tracking-[0.06em] transition-colors sm:text-sm ${
                  activeTab === tab.id
                    ? 'border border-b-0 border-[#E5DCD0] bg-[#FFFFFF] text-[#6A1B1F]'
                    : 'text-[#5C524E] hover:text-[#6A1B1F]'
                }`}
              >
                {tab.label[language]}
              </button>
            ))}
          </div>

          <div className="p-6 text-sm leading-relaxed text-[#5C524E] sm:p-8 sm:text-base">
            {activeTab === 'description' ? (
              <div className="max-w-3xl space-y-3">
                <p className="text-[#1F1B1A]">
                  {language === 'hi'
                    ? product.shortDescriptionHi
                    : product.shortDescriptionEn}
                </p>
                <p>
                  {language === 'hi'
                    ? `श्रेणी: ${category?.name.hi}। आपूर्ति स्वरूप: ${product.supplyNote.hi}। ऑर्डर से पहले वर्तमान बैच की उपलब्धता और अंतिम दर सीधे व्हाट्सएप पर पुष्टि की जाती है।`
                    : `Category: ${category?.name.en}. Supply modes: ${product.supplyNote.en}. Current batch availability and final indicative pricing are confirmed directly on WhatsApp or call prior to dispatch.`}
                </p>
              </div>
            ) : activeTab === 'bulk' ? (
              <div className="max-w-3xl space-y-4">
                <p className="font-semibold text-[#13402A]">
                  {BRAND_CONFIG.commercialTerms.looseBulkMoq[language]}
                </p>
                <p>
                  {BRAND_CONFIG.commercialTerms.customPackingSummary[language]}
                </p>
                <p className="text-xs sm:text-sm">
                  <strong className="text-[#1F1B1A]">
                    {language === 'hi' ? 'उपयुक्त खरीदार: ' : 'Suitable for: '}
                  </strong>
                  {BRAND_CONFIG.commercialTerms.suitableFor[language]}
                </p>
                <a
                  href={getCustomPackingWhatsAppUrl(language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#6A1B1F] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.05em] text-[#FFFFFF] hover:bg-[#4B0F13]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>
                    {language === 'hi'
                      ? 'कस्टम पैकिंग MOQ पूछें'
                      : 'Ask Custom Packing MOQ'}
                  </span>
                </a>
              </div>
            ) : (
              <ul className="max-w-3xl space-y-2.5 list-disc pl-5">
                <li>
                  {language === 'hi'
                    ? 'मसालों को हमेशा सूखे व एयरटाइट कांच या स्टील के डिब्बे में रखें।'
                    : 'Transfer opened packs into clean, dry, airtight glass or stainless-steel containers.'}
                </li>
                <li>
                  {language === 'hi'
                    ? 'नमी से बचाने के लिए हमेशा पूरी तरह सूखे चम्मच का प्रयोग करें।'
                    : 'Always scoop with a completely dry spoon to protect aroma and prevent clumping.'}
                </li>
                <li>
                  {language === 'hi'
                    ? 'सीधी धूप और गैस चूल्हे की गर्मी से दूर ठंडी जगह पर स्टोर करें।'
                    : 'Store in a cool, dark pantry away from direct sunlight and stovetop heat.'}
                </li>
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Mishra Spices Cream Strip (6 Authentic Icons) */}
      <section className="border-y border-[#E5DCD0] bg-[#FAF7F2] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            className={`text-center text-2xl font-bold text-[#6A1B1F] sm:text-3xl ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi'
              ? 'मिश्रा मसाले क्यों चुनें?'
              : 'Why Choose Mishra Spices'}
          </h2>
          <div className="mt-9 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {[
              {
                icon: Leaf,
                label: { en: 'Careful Selection', hi: 'सावधानीपूर्ण चयन' },
              },
              {
                icon: Sparkles,
                label: { en: 'Rich Natural Aroma', hi: 'प्राकृतिक सुगंध' },
              },
              {
                icon: ShieldCheck,
                label: { en: 'Hygienic Handling', hi: 'स्वच्छ रखरखाव' },
              },
              {
                icon: PackageCheck,
                label: { en: 'No MOQ Loose Bulk', hi: 'कोई MOQ नहीं' },
              },
              {
                icon: Truck,
                label: { en: 'Pan-India Dispatch', hi: 'संपूर्ण भारत आपूर्ति' },
              },
              {
                icon: Phone,
                label: { en: 'Direct WhatsApp Desk', hi: 'सीधा संपर्क' },
              },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label.en}
                className="flex flex-col items-center rounded-2xl border border-[#E5DCD0] bg-[#FFFFFF] p-4 text-center"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF7F2] text-[#6A1B1F] ring-1 ring-[#E5DCD0]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-xs font-bold leading-snug text-[#1F1B1A]">
                  {label[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products Carousel */}
      {relatedProducts.length > 0 ? (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <h2
            className={`text-center text-2xl font-bold text-[#6A1B1F] sm:text-3xl ${
              language === 'hi' ? 'font-display-hi' : 'font-display-en'
            }`}
          >
            {language === 'hi' ? 'यह भी देखें' : 'You May Also Like'}
          </h2>
          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Fullscreen Image Zoom Modal */}
      {zoomOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1B1A]/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom preview"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF] text-[#6A1B1F]"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={currentImg.src}
            alt={currentImg.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[86vh] max-w-full rounded-2xl bg-[#FFFFFF] object-contain p-3 shadow-2xl"
          />
        </div>
      ) : null}
    </div>
  );
}
