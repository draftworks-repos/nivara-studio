'use client';

import { useEffect, useRef, useState } from 'react';
import { ASSETS, type AssetKey } from '@/lib/assets';

interface AssetImageProps {
  asset: AssetKey;
  alt: string;
  aspectClassName: string;
  className?: string;
  priority?: boolean;
  tone?: 'light' | 'dark';
  rounded?: boolean;
}

export function AssetImage({
  asset,
  alt,
  aspectClassName,
  className = '',
  priority = false,
  tone = 'light',
  rounded = true,
}: AssetImageProps) {
  const entry = ASSETS[asset];
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const failed = failedUrl === entry.url;

  useEffect(() => {
    const img = imgRef.current;
    if (!img || !img.complete || img.naturalWidth !== 0) return;
    const url = entry.url;
    queueMicrotask(() => {
      setFailedUrl(url);
    });
  }, [entry.url]);

  const fallbackClasses =
    tone === 'dark'
      ? 'bg-[#232C2A] text-[#D7DBD6] border border-[#2E3835]'
      : 'bg-[#E2E3DC] text-[#4F5855] border border-[#CFD1C8]';

  return (
    <div
      className={`relative w-full overflow-hidden ${aspectClassName} ${
        rounded ? 'rounded-[6px]' : ''
      } ${tone === 'dark' ? 'bg-[#232C2A]' : 'bg-[#E2E3DC]'} ${className}`}
    >
      {failed ? (
        <div
          role="img"
          aria-label={alt || entry.name}
          className={`flex h-full w-full items-center justify-center p-4 text-center text-base font-medium tracking-[0.01em] ${fallbackClasses}`}
        >
          <span>{entry.name}</span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={entry.url}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setFailedUrl(entry.url)}
          className="h-full w-full object-cover object-center block"
        />
      )}
    </div>
  );
}
