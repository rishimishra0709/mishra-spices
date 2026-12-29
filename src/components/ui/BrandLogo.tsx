import { BRAND_CONFIG } from '../../data/brand';

interface BrandLogoProps {
  variant: 'wordmark' | 'crest';
  className?: string;
  alt?: string;
  /** Optional framed ivory disc when placing crest on dark forest backgrounds */
  framed?: boolean;
}

/**
 * Renders the official Mishra Spices logos uploaded by the brand owner.
 * CSS crop + scale removes outer whitespace and bottom-right corner sparkle.
 * Rendered without mix-blend-multiply so off-white ivory grounds never darken
 * into a visible rectangle on matching ivory header/surface backgrounds.
 */
export function BrandLogo({
  variant,
  className = '',
  alt = 'Mishra Spices',
  framed = false,
}: BrandLogoProps) {
  if (variant === 'wordmark') {
    return (
      <span
        className={`relative inline-flex items-center justify-center overflow-hidden bg-[#FFFFFF] ${className}`}
      >
        <img
          src={BRAND_CONFIG.media.logoWordmark}
          alt={alt}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full scale-[1.82] object-cover object-center mix-blend-multiply select-none"
        />
      </span>
    );
  }

  return (
    <span
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[#FAF7F2] ${
        framed ? 'border border-[#DEC07D]/45 shadow-md' : ''
      } ${className}`}
    >
      <img
        src={BRAND_CONFIG.media.logoCrest}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="h-full w-full scale-[1.18] object-cover object-center select-none"
      />
    </span>
  );
}
