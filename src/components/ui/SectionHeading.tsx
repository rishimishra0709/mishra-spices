import type { Language } from '../../data/brand';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  secondaryTitle?: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  language: Language;
}

export function SectionHeading({
  kicker,
  title,
  secondaryTitle,
  description,
  align = 'left',
  theme = 'light',
  language,
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const headingFont =
    language === 'hi' ? 'font-display-hi' : 'font-display-en';
  const secondaryFont =
    language === 'hi' ? 'font-display-en' : 'font-display-hi';

  const kickerColor = theme === 'dark' ? 'text-[#E5BE5C]' : 'text-[#C99A38]';
  const titleColor = theme === 'dark' ? 'text-[#FFFFFF]' : 'text-[#6A1B1F]';
  const secondaryColor =
    theme === 'dark' ? 'text-[#FFFFFF]/80' : 'text-[#13402A]';
  const descColor = theme === 'dark' ? 'text-[#FFFFFF]/85' : 'text-[#5C524E]';

  return (
    <div className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {kicker ? (
        <p className={`mb-2.5 text-xs font-bold tracking-[0.16em] uppercase ${kickerColor}`}>
          {kicker}
        </p>
      ) : null}
      <h2
        className={`${headingFont} text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${titleColor}`}
      >
        {title}
      </h2>
      {secondaryTitle ? (
        <p
          className={`${secondaryFont} mt-2 text-lg leading-snug sm:text-xl ${secondaryColor}`}
        >
          {secondaryTitle}
        </p>
      ) : null}
      {description ? (
        <p className={`mt-3 text-sm leading-relaxed sm:text-base ${descColor}`}>
          {description}
        </p>
      ) : null}
      {isCenter ? (
        <span
          aria-hidden="true"
          className={`mx-auto mt-4 block h-1 w-12 rounded-full ${
            theme === 'dark' ? 'bg-[#E5BE5C]' : 'bg-[#C99A38]'
          }`}
        />
      ) : null}
    </div>
  );
}
