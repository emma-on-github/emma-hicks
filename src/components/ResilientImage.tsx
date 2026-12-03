import {useState} from 'react';
import {Award, ImageOff} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackVariant?: 'photo' | 'badge' | 'logo';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackVariant = 'photo',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (fallbackVariant === 'logo') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-5 py-6 text-center ${className}`}
        >
          <span className="text-sm font-bold tracking-tight text-[#0F172A]">
            {fallbackTitle || alt}
          </span>
          <span className="text-xs text-slate-500">
            Logo file pending upload
          </span>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-slate-100 text-slate-500 p-4 text-center ${className}`}
      >
        {fallbackVariant === 'badge' ? (
          <Award className="w-8 h-8 text-[#0D9488]" aria-hidden="true" />
        ) : (
          <ImageOff className="w-7 h-7 text-slate-400" aria-hidden="true" />
        )}
        <span className="text-xs font-medium text-slate-600 max-w-[18ch] leading-snug">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
