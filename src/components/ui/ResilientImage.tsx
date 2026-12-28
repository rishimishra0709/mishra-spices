import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
  tone?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fallbackLabel,
  tone = '#13402A',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-[#EFECE2] text-[#1F2420] ${className}`}
      >
        <span
          className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#DDD6C4] bg-[#F8F7F2]"
          style={{ color: tone }}
        >
          <Leaf className="h-5 w-5" aria-hidden="true" />
        </span>
        {fallbackLabel ? (
          <span className="px-4 text-center text-sm font-medium text-[#565B53]">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFECE2] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
