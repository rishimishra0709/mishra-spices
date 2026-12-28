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
      ? 'border-[#F8F7F2]/25 bg-[#F8F7F2]/10'
      : 'border-[#DDD6C4] bg-[#FFFFFF]';

  const activeClass =
    tone === 'dark'
      ? 'bg-[#B08C45] text-[#1F2420]'
      : 'bg-[#13402A] text-[#FFFFFF]';

  const inactiveClass =
    tone === 'dark'
      ? 'text-[#F8F7F2]/85 hover:text-[#FFFFFF]'
      : 'text-[#565B53] hover:text-[#13402A]';

  const sizeClass = compact
    ? 'px-2 py-1 text-[11px] sm:px-2.5 sm:text-xs'
    : 'px-3 py-1.5 text-xs';

  return (
    <div
      role="group"
      aria-label="Language selection"
      className={`inline-flex shrink-0 items-center rounded-md border p-0.5 ${wrapperClass}`}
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
