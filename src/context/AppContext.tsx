import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Language } from '../data/brand';
import { PRODUCTS, type ProductCategoryId } from '../data/products';
import { applyRouteSeo, type AppRoute } from '../utils/seo';

const VALID_STATIC_ROUTES: AppRoute[] = [
  '/',
  '/about',
  '/products',
  '/quality',
  '/recipes',
  '/wholesale',
  '/contact',
  '/faq',
  '/privacy',
  '/terms',
  '/disclaimer',
];

function parseLocation(): { route: AppRoute; productSlug: string | null } {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path.startsWith('/products/')) {
    const slug = decodeURIComponent(path.slice('/products/'.length));
    if (slug && PRODUCTS.some((p) => p.slug === slug)) {
      return { route: '/product', productSlug: slug };
    }
    return { route: '/404', productSlug: null };
  }
  if (VALID_STATIC_ROUTES.includes(path as AppRoute)) {
    return { route: path as AppRoute, productSlug: null };
  }
  return { route: '/404', productSlug: null };
}

function parseInitialCategory(): ProductCategoryId | 'all' {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('category');
  if (cat === 'whole' || cat === 'powdered' || cat === 'blended') {
    return cat;
  }
  return 'all';
}

function parseInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem('mishra_spices_lang');
    if (saved === 'hi' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export interface EnquiryCartItem {
  productId: string;
  packOption: string;
  quantity: number;
}

const CART_STORAGE_KEY = 'mishra_spices_enquiry_cart';

function parseInitialCart(): EnquiryCartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is EnquiryCartItem =>
        item &&
        typeof item.productId === 'string' &&
        typeof item.packOption === 'string' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

interface NavigateOptions {
  category?: ProductCategoryId | 'all';
  sectionId?: string;
  productSlug?: string;
  pricedOnly?: boolean;
}

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  route: AppRoute;
  activeProductSlug: string | null;
  activeCategory: ProductCategoryId | 'all';
  setActiveCategory: (category: ProductCategoryId | 'all') => void;
  navigate: (to: AppRoute, options?: NavigateOptions) => void;
  navigateToProduct: (slug: string) => void;
  // Multi-item WhatsApp Enquiry List ("Cart")
  cartItems: EnquiryCartItem[];
  cartCount: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (productId: string, packOption: string, quantity?: number) => void;
  updateCartQty: (productId: string, packOption: string, quantity: number) => void;
  removeFromCart: (productId: string, packOption: string) => void;
  clearCart: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const initialLoc = useMemo(() => parseLocation(), []);
  const [language, setLanguageState] = useState<Language>(parseInitialLanguage);
  const [route, setRoute] = useState<AppRoute>(initialLoc.route);
  const [activeProductSlug, setActiveProductSlug] = useState<string | null>(
    initialLoc.productSlug
  );
  const [activeCategory, setActiveCategoryState] = useState<
    ProductCategoryId | 'all'
  >(parseInitialCategory);
  const [cartItems, setCartItems] = useState<EnquiryCartItem[]>(parseInitialCart);
  const [cartOpen, setCartOpen] = useState(false);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem('mishra_spices_lang', lang);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage access errors
    }
  }, [cartItems]);

  useEffect(() => {
    if (route === '/product' && activeProductSlug) {
      const product = PRODUCTS.find((p) => p.slug === activeProductSlug);
      if (product) {
        applyRouteSeo('/product', {
          title: `${product.nameEn} (${product.nameHi}) — Mishra Spices`,
          description: product.shortDescriptionEn,
          pathname: `/products/${product.slug}`,
        });
        return;
      }
    }
    applyRouteSeo(route);
  }, [route, activeProductSlug]);

  useEffect(() => {
    const onPopState = () => {
      const loc = parseLocation();
      setRoute(loc.route);
      setActiveProductSlug(loc.productSlug);
      setActiveCategoryState(parseInitialCategory());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const setActiveCategory = useCallback(
    (category: ProductCategoryId | 'all') => {
      setActiveCategoryState(category);
      if (route === '/products') {
        const nextUrl =
          category === 'all' ? '/products' : `/products?category=${category}`;
        window.history.replaceState({}, '', nextUrl);
      }
    },
    [route]
  );

  const navigate = useCallback((to: AppRoute, options?: NavigateOptions) => {
    if (to === '/product' && options?.productSlug) {
      const nextUrl = `/products/${options.productSlug}`;
      if (window.location.pathname !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      setActiveProductSlug(options.productSlug);
      setRoute('/product');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const nextCategory = options?.category;
    if (to === '/products' && nextCategory) {
      setActiveCategoryState(nextCategory);
    } else if (to === '/products' && !nextCategory) {
      setActiveCategoryState('all');
    }

    const params = new URLSearchParams();
    if (to === '/products' && nextCategory && nextCategory !== 'all') {
      params.set('category', nextCategory);
    }
    if (to === '/products' && options?.pricedOnly) {
      params.set('filter', 'priced');
    }
    const qs = params.toString();
    const nextUrl = `${to}${qs ? `?${qs}` : ''}`;

    if (window.location.pathname + window.location.search !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }

    setActiveProductSlug(null);
    setRoute(to);

    if (options?.sectionId) {
      window.setTimeout(() => {
        const target = document.getElementById(options.sectionId!);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateToProduct = useCallback(
    (slug: string) => {
      navigate('/product', { productSlug: slug });
    },
    [navigate]
  );

  const addToCart = useCallback(
    (productId: string, packOption: string, quantity = 1) => {
      setCartItems((prev) => {
        const existingIdx = prev.findIndex(
          (i) => i.productId === productId && i.packOption === packOption
        );
        if (existingIdx >= 0) {
          const next = [...prev];
          next[existingIdx] = {
            ...next[existingIdx],
            quantity: next[existingIdx].quantity + quantity,
          };
          return next;
        }
        return [...prev, { productId, packOption, quantity }];
      });
    },
    []
  );

  const updateCartQty = useCallback(
    (productId: string, packOption: string, quantity: number) => {
      setCartItems((prev) => {
        if (quantity <= 0) {
          return prev.filter(
            (i) => !(i.productId === productId && i.packOption === packOption)
          );
        }
        return prev.map((i) =>
          i.productId === productId && i.packOption === packOption
            ? { ...i, quantity }
            : i
        );
      });
    },
    []
  );

  const removeFromCart = useCallback((productId: string, packOption: string) => {
    setCartItems((prev) =>
      prev.filter(
        (i) => !(i.productId === productId && i.packOption === packOption)
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      language,
      setLanguage,
      route,
      activeProductSlug,
      activeCategory,
      setActiveCategory,
      navigate,
      navigateToProduct,
      cartItems,
      cartCount,
      cartOpen,
      setCartOpen,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
    }),
    [
      language,
      setLanguage,
      route,
      activeProductSlug,
      activeCategory,
      setActiveCategory,
      navigate,
      navigateToProduct,
      cartItems,
      cartCount,
      cartOpen,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
