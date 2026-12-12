import React, { useState } from 'react';
import { MaterialIcon } from './MaterialIcon';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackIcon = 'featured_seasonal_and_gifts',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-blush-pink via-soft-lavender to-champagne-tint/80 text-light-primary p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <MaterialIcon name={fallbackIcon} filled className="text-headline-md text-champagne-gold" />
        <span className="font-display text-title-md text-light-primary">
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
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
