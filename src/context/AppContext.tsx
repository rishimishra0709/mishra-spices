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
import type { ProductCategoryId } from '../data/products';
import { applyRouteSeo, type AppRoute } from '../utils/seo';

const VALID_ROUTES: AppRoute[] = [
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

function parseInitialRoute(): AppRoute {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(path as AppRoute) ? (path as AppRoute) : '/404';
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
    // Ignore storage access errors in restricted environments
  }
  return 'en';
}

interface NavigateOptions {
  category?: ProductCategoryId | 'all';
  sectionId?: string;
}

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  route: AppRoute;
  activeCategory: ProductCategoryId | 'all';
  setActiveCategory: (category: ProductCategoryId | 'all') => void;
  navigate: (to: AppRoute, options?: NavigateOptions) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(parseInitialLanguage);
  const [route, setRoute] = useState<AppRoute>(parseInitialRoute);
  const [activeCategory, setActiveCategoryState] = useState<
    ProductCategoryId | 'all'
  >(parseInitialCategory);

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
    applyRouteSeo(route);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseInitialRoute());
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
    const nextCategory = options?.category;
    if (to === '/products' && nextCategory) {
      setActiveCategoryState(nextCategory);
    } else if (to === '/products' && !nextCategory) {
      setActiveCategoryState('all');
    }

    const search =
      to === '/products' && nextCategory && nextCategory !== 'all'
        ? `?category=${nextCategory}`
        : '';
    const nextUrl = `${to}${search}`;

    if (window.location.pathname + window.location.search !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }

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

  const value = useMemo<AppContextValue>(
    () => ({
      language,
      setLanguage,
      route,
      activeCategory,
      setActiveCategory,
      navigate,
    }),
    [language, setLanguage, route, activeCategory, setActiveCategory, navigate]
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
