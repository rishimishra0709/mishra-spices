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
      ? 'border-[#F6F0E5]/25 bg-[#F6F0E5]/10'
      : 'border-[#DFD5C5] bg-[#FFFFFF]';

  const activeClass =
    tone === 'dark'
      ? 'bg-[#C99A38] text-[#1F1C19]'
      : 'bg-[#641F2B] text-[#FFFFFF]';

  const inactiveClass =
    tone === 'dark'
      ? 'text-[#F6F0E5]/85 hover:text-[#FFFFFF]'
      : 'text-[#5F5953] hover:text-[#641F2B]';

  const sizeClass = compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs';

  return (
    <div
      role="group"
      aria-label="Language selection"
      className={`inline-flex items-center rounded-md border p-0.5 ${wrapperClass}`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`whitespace-nowrap shrink-0 rounded font-medium transition-colors duration-150 ${sizeClass} ${
          language === 'en' ? activeClass : inactiveClass
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('hi')}
        aria-pressed={language === 'hi'}
        className={`font-body-hi whitespace-nowrap shrink-0 rounded font-medium transition-colors duration-150 ${sizeClass} ${
          language === 'hi' ? activeClass : inactiveClass
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
}
