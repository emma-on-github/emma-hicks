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
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 p-4 text-center ${className}`}
      >
        {fallbackVariant === 'badge' ? (
          <Award className="w-8 h-8 text-[#0D9488] dark:text-[#2DD4BF]" aria-hidden="true" />
        ) : (
          <ImageOff className="w-7 h-7 text-slate-400 dark:text-slate-500" aria-hidden="true" />
        )}
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300 max-w-[18ch] leading-snug">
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
