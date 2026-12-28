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

  const kickerColor = theme === 'dark' ? 'text-[#DEC07D]' : 'text-[#B08C45]';
  const titleColor = theme === 'dark' ? 'text-[#FFFFFF]' : 'text-[#13402A]';
  const secondaryColor =
    theme === 'dark' ? 'text-[#F8F7F2]/80' : 'text-[#565B53]';
  const descColor = theme === 'dark' ? 'text-[#F8F7F2]/85' : 'text-[#565B53]';

  return (
    <div className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {kicker ? (
        <p className={`mb-3 text-xs font-medium tracking-[0.14em] uppercase ${kickerColor}`}>
          {kicker}
        </p>
      ) : null}
      <h2
        className={`${headingFont} text-3xl font-semibold leading-tight tracking-tight sm:text-4xl ${titleColor}`}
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
        <p className={`mt-4 text-base leading-relaxed ${descColor}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
