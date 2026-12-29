import { useApp } from '../../context/AppContext';

interface LanguageToggleProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function LanguageToggle({
  tone = 'light',
  compact = false,
}: LanguageToggleProps) {
  const { language, setLanguage } = useApp();

  const wrapperClass =
    tone === 'dark'
      ? 'border-[#FFFFFF]/25 bg-[#FFFFFF]/10'
      : 'border-[#E5DCD0] bg-[#FAF7F2]';

  const activeClass =
    tone === 'dark'
      ? 'bg-[#E5BE5C] text-[#4B0F13]'
      : 'bg-[#6A1B1F] text-[#FFFFFF]';

  const inactiveClass =
    tone === 'dark'
      ? 'text-[#FFFFFF]/85 hover:text-[#FFFFFF]'
      : 'text-[#5C524E] hover:text-[#6A1B1F]';

  const sizeClass = compact
    ? 'px-2 py-1 text-[11px] sm:px-2.5 sm:text-xs'
    : 'px-3 py-1.5 text-xs';

  return (
    <div
      role="group"
      aria-label="Language selection"
      className={`inline-flex shrink-0 items-center rounded-full border p-0.5 ${wrapperClass}`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`whitespace-nowrap shrink-0 rounded-full font-semibold transition-colors duration-150 ${sizeClass} ${
          language === 'en' ? activeClass : inactiveClass
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('hi')}
        aria-pressed={language === 'hi'}
        className={`font-body-hi whitespace-nowrap shrink-0 rounded-full font-semibold transition-colors duration-150 ${sizeClass} ${
          language === 'hi' ? activeClass : inactiveClass
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
}
