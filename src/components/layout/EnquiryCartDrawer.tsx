import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PRODUCTS } from '../../data/products';
import { getEnquiryCartWhatsAppUrl } from '../../utils/whatsapp';
import { ResilientImage } from '../ui/ResilientImage';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

function parseWeightMultiplier(packOption: string): number | null {
  const lower = packOption.toLowerCase();
  if (lower.includes('500g')) return 0.5;
  if (lower.includes('250g')) return 0.25;
  if (lower.includes('100g')) return 0.1;
  if (lower.includes('5 kg') || lower.includes('5kg')) return 5;
  if (lower.includes('10 kg') || lower.includes('10kg')) return 10;
  if (lower.includes('25 kg') || lower.includes('25kg')) return 25;
  if (lower.includes('1 kg') || lower.includes('1kg')) return 1;
  return null;
}

/**
 * Slide-over multi-item WhatsApp Enquiry List ("Cart").
 * Lets buyers assemble multiple spices & pack sizes and send one clean order enquiry on WhatsApp.
 */
export function EnquiryCartDrawer() {
  const {
    language,
    cartItems,
    cartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    clearCart,
    navigate,
    navigateToProduct,
  } = useApp();
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!cartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) return null;

  const enrichedItems = cartItems
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.productId);
      if (!product) return null;
      const multiplier = parseWeightMultiplier(entry.packOption);
      const estimatedTotal =
        product.pricePerKg !== null && multiplier !== null
          ? Math.round(product.pricePerKg * multiplier * entry.quantity)
          : null;
      return { ...entry, product, estimatedTotal };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const indicativeSubtotal = enrichedItems.reduce(
    (sum, item) => sum + (item.estimatedTotal ?? 0),
    0
  );
  const hasUnpricedItems = enrichedItems.some((i) => i.estimatedTotal === null);

  const whatsappUrl = getEnquiryCartWhatsAppUrl(
    enrichedItems.map((item) => ({
      productNameEn: item.product.nameEn,
      productNameHi: item.product.nameHi,
      packOption: item.packOption,
      quantity: item.quantity,
      pricePerKg: item.product.pricePerKg,
      priceLabel: item.product.priceLabel[language],
    })),
    language,
    note
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={
        language === 'hi' ? 'व्हाट्सएप पूछताछ सूची' : 'WhatsApp Enquiry List'
      }
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={language === 'hi' ? 'बंद करें' : 'Close drawer'}
        onClick={() => setCartOpen(false)}
        className="absolute inset-0 bg-[#1F1B1A]/50 backdrop-blur-[2px] transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="animate-slide-in-right relative flex h-full w-full max-w-md flex-col bg-[#FFFFFF] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5DCD0] bg-[#6A1B1F] px-5 py-4 text-[#FFFFFF]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#E5BE5C]" aria-hidden="true" />
            <div>
              <h2
                className={`text-base font-bold ${
                  language === 'hi' ? 'font-display-hi' : 'font-display-en'
                }`}
              >
                {language === 'hi' ? 'पूछताछ सूची (Enquiry Bag)' : 'Enquiry List'}
              </h2>
              <p className="text-[11px] text-[#FFFFFF]/80">
                {language === 'hi'
                  ? 'एक क्लिक में पूरा ऑर्डर व्हाट्सएप पर भेजें'
                  : 'Send your full spice list on WhatsApp'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label={language === 'hi' ? 'बंद करें' : 'Close enquiry list'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFFFF]/15 text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF]/25"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {enrichedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FAF7F2] text-[#6A1B1F] ring-1 ring-[#E5DCD0]">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3
                className={`mt-4 text-lg font-semibold text-[#1F1B1A] ${
                  language === 'hi' ? 'font-display-hi' : 'font-display-en'
                }`}
              >
                {language === 'hi'
                  ? 'आपकी पूछताछ सूची खाली है'
                  : 'Your enquiry list is empty'}
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#5C524E]">
                {language === 'hi'
                  ? 'किसी भी मसाले को "सूची में जोड़ें" पर क्लिक करें और एक साथ दरें पूछें।'
                  : 'Add spices from the catalogue to ask for consolidated rates & bulk dispatch on WhatsApp.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  navigate('/products');
                }}
                className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-[#6A1B1F] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-[#FFFFFF] transition-colors hover:bg-[#4B0F13]"
              >
                {language === 'hi' ? 'मसाले देखें' : 'Browse Spices'}
              </button>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-[#E5DCD0]">
                {enrichedItems.map((item) => {
                  const primaryName =
                    language === 'hi'
                      ? item.product.nameHi
                      : item.product.nameEn;
                  return (
                    <li
                      key={`${item.productId}-${item.packOption}`}
                      className="flex gap-3.5 py-4"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setCartOpen(false);
                          navigateToProduct(item.product.slug);
                        }}
                        className="h-18 w-18 shrink-0 overflow-hidden rounded-xl border border-[#E5DCD0] bg-[#FAF7F2] p-1"
                      >
                        <ResilientImage
                          src={item.product.imagePath}
                          alt={primaryName}
                          fallbackLabel={primaryName}
                          tone={item.product.spiceTone}
                          className="h-full w-full"
                          imgClassName={
                            item.product.isMockupPack
                              ? 'object-contain'
                              : 'object-cover rounded-lg'
                          }
                        />
                      </button>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() => {
                                setCartOpen(false);
                                navigateToProduct(item.product.slug);
                              }}
                              className="truncate text-left text-sm font-semibold text-[#6A1B1F] hover:underline"
                            >
                              {primaryName}
                            </button>
                            <p className="text-[11px] text-[#5C524E]">
                              {item.packOption} · {item.product.priceLabel[language]}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.productId, item.packOption)
                            }
                            aria-label={`Remove ${primaryName}`}
                            className="rounded p-1 text-[#5C524E] transition-colors hover:bg-[#FAF7F2] hover:text-[#6A1B1F]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[#E5DCD0] bg-[#FAF7F2]">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQty(
                                  item.productId,
                                  item.packOption,
                                  item.quantity - 1
                                )
                              }
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center text-[#1F1B1A] hover:text-[#6A1B1F]"
                            >
                              <Minus className="h-3 w-3" aria-hidden="true" />
                            </button>
                            <span className="min-w-[24px] text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQty(
                                  item.productId,
                                  item.packOption,
                                  item.quantity + 1
                                )
                              }
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center text-[#1F1B1A] hover:text-[#6A1B1F]"
                            >
                              <Plus className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="text-xs font-bold tabular-nums text-[#1F1B1A]">
                            {item.estimatedTotal !== null
                              ? `~₹${item.estimatedTotal.toLocaleString('en-IN')}`
                              : language === 'hi'
                              ? 'दर पूछने पर'
                              : 'On Request'}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4">
                <label
                  htmlFor="enquiry-note"
                  className="block text-xs font-medium text-[#1F1B1A]"
                >
                  {language === 'hi'
                    ? 'आपका शहर / विशेष नोट (वैकल्पिक)'
                    : 'Your City / Delivery Note (Optional)'}
                </label>
                <input
                  id="enquiry-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={
                    language === 'hi'
                      ? 'जैसे: पटना, कस्टम पैकिंग चाहिए'
                      : 'e.g. Patna, need custom branded packing'
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#E5DCD0] bg-[#FAF7F2] px-3 py-2 text-base text-[#1F1B1A] placeholder:text-[#5C524E]/60 focus:border-[#6A1B1F] sm:text-xs"
                />
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {enrichedItems.length > 0 ? (
          <div className="border-t border-[#E5DCD0] bg-[#FAF7F2] p-5">
            {indicativeSubtotal > 0 ? (
              <div className="mb-3 flex items-baseline justify-between">
                <span className="text-xs font-medium text-[#5C524E]">
                  {language === 'hi'
                    ? 'अनुमानित सांकेतिक योग'
                    : 'Indicative Estimate'}
                  {hasUnpricedItems
                    ? language === 'hi'
                      ? ' (+ अन्य दरें)'
                      : ' (+ unpriced items)'
                    : ''}
                </span>
                <span className="text-lg font-bold tabular-nums text-[#6A1B1F]">
                  ~₹{indicativeSubtotal.toLocaleString('en-IN')}
                </span>
              </div>
            ) : null}

            <p className="mb-3 text-[11px] leading-snug text-[#5C524E]">
              {language === 'hi'
                ? 'अंतिम मूल्य और शिपिंग सीधे व्हाट्सएप पर पुष्टि के बाद तय होते हैं। कोई ऑनलाइन भुगतान नहीं लिया जाता।'
                : 'No online payment is charged. Final rate & shipping are confirmed directly on WhatsApp.'}
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#13402A] px-5 py-3 text-xs font-bold uppercase tracking-[0.06em] text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#0D2D1E]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>
                {language === 'hi'
                  ? 'व्हाट्सएप पर ऑर्डर भेजें'
                  : 'Send List on WhatsApp'}
              </span>
            </a>

            <button
              type="button"
              onClick={clearCart}
              className="mt-2.5 w-full py-1.5 text-center text-xs font-medium text-[#5C524E] transition-colors hover:text-[#6A1B1F]"
            >
              {language === 'hi' ? 'सूची खाली करें' : 'Clear list'}
            </button>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
