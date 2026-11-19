import { useState } from 'react';
import { Wine } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
  darkFallback?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClassName = '',
  priority = false,
  darkFallback = true,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-8 text-center ${
          darkFallback
            ? 'bg-neutral-950 text-white/70 border border-white/10'
            : 'bg-neutral-100 text-neutral-600 border border-neutral-200'
        } ${aspectClassName} ${className}`}
      >
        <Wine className="w-8 h-8 text-[#C2363C] mb-3" strokeWidth={1.25} aria-hidden="true" />
        <span className="font-serif text-lg tracking-wide">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
