import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function NotFoundPage() {
  const { language, navigate } = useApp();

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-5 py-24 text-center sm:px-6">
      <p className="font-display-en text-sm font-medium tracking-[0.14em] uppercase text-[#B08C45]">
        404
      </p>
      <h1
        className={`mt-3 text-3xl font-semibold text-[#13402A] sm:text-4xl ${
          language === 'hi' ? 'font-display-hi' : 'font-display-en'
        }`}
      >
        {language === 'hi' ? 'यह पेज उपलब्ध नहीं है।' : 'Page Not Found.'}
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#565B53] sm:text-base">
        {language === 'hi'
          ? 'हो सकता है आप जिस पते पर आए हैं वह बदल गया हो या मौजूद न हो। नीचे दिए विकल्पों से वापस होम या उत्पाद सूची पर जाएँ।'
          : 'The link you followed may have moved or no longer exists. Return home or browse our spice categories below.'}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#13402A] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#0D2D1E]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{language === 'hi' ? 'होम पर वापस जाएँ' : 'Back to Home'}</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('/products')}
          className="inline-flex min-h-[44px] items-center rounded-md border border-[#DDD6C4] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#1F2420] transition-colors hover:border-[#B08C45] hover:text-[#13402A]"
        >
          {language === 'hi' ? 'उत्पाद देखें' : 'Browse Products'}
        </button>
      </div>
    </section>
  );
}
