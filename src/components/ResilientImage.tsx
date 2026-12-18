'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  /** Above-the-fold image: preloaded and never lazy. Use for the LCP element only. */
  priority?: boolean;
  /** Responsive sizes hint so the browser downloads the smallest adequate file. */
  sizes?: string;
  quality?: number;
}

const DEFAULT_SIZES = '(min-width: 1280px) 400px, (min-width: 768px) 33vw, 360px';

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel = 'ISO Shipping Container',
  priority = false,
  sizes = DEFAULT_SIZES,
  quality = 72,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0A2342] via-[#17355A] to-[#2B4666] text-white/90 p-6 ${className}`}
      >
        <svg
          className="w-16 h-12 mb-3 text-[#B45309]"
          viewBox="0 0 80 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="4" y="8" width="72" height="40" rx="2" stroke="currentColor" strokeWidth="2.5" />
          <line x1="16" y1="14" x2="16" y2="42" stroke="currentColor" strokeWidth="2" />
          <line x1="28" y1="14" x2="28" y2="42" stroke="currentColor" strokeWidth="2" />
          <line x1="40" y1="14" x2="40" y2="42" stroke="currentColor" strokeWidth="2" />
          <line x1="52" y1="14" x2="52" y2="42" stroke="currentColor" strokeWidth="2" />
          <line x1="64" y1="14" x2="64" y2="42" stroke="currentColor" strokeWidth="2" />
        </svg>
        <span className="text-xs font-medium tracking-wide text-slate-200 text-center">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={900}
      sizes={sizes}
      quality={quality}
      priority={priority}
      fetchPriority={priority ? 'high' : undefined}
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
