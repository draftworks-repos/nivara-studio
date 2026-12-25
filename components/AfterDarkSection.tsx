'use client';

import { useEffect, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { ASSETS } from '@/lib/assets';

type LightingMode = 'day' | 'night';

function LayerFrame({
  src,
  fallbackName,
  alt,
  visible,
  tone,
}: {
  src: string;
  fallbackName: string;
  alt: string;
  visible: boolean;
  tone: 'day' | 'night';
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || !img.complete || img.naturalWidth !== 0) return;
    queueMicrotask(() => {
      setFailed(true);
    });
  }, [src]);

  const fallbackClass =
    tone === 'night'
      ? 'bg-[#222B29] text-[#E4E6E1] border-[#303B38]'
      : 'bg-[#E2E3DC] text-[#4F5855] border-[#CFD1C8]';

  return (
    <div
      aria-hidden={!visible}
      className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className={`flex h-full w-full items-center justify-center border p-6 text-center text-base font-medium tracking-[0.01em] ${fallbackClass}`}
        >
          <span>{fallbackName}</span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="eager"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-center block"
        />
      )}
    </div>
  );
}

export function AfterDarkSection() {
  const [mode, setMode] = useState<LightingMode>('day');
  const isNight = mode === 'night';

  return (
    <section
      data-lighting-mode={mode}
      className={`border-t border-b transition-colors duration-700 ease-in-out ${
        isNight
          ? 'bg-[#161C1B] text-[#F3F2EE] border-[#2A3432]'
          : 'bg-[#F3F2EE] text-[#1F2523] border-[#CFD1C8]'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[640px] text-center space-y-5">
          <h2
            className={`font-serif text-[32px] sm:text-[40px] leading-[1.18] transition-colors duration-700 ${
              isNight ? 'text-[#F3F2EE]' : 'text-[#1F2523]'
            }`}
          >
            See it after dark
          </h2>
          <p
            className={`text-base leading-relaxed text-balance transition-colors duration-700 ${
              isNight ? 'text-[#C2C9C5]' : 'text-[#4F5855]'
            }`}
          >
            Compare daylight and warm evening light across the same space.
          </p>

          <div className="flex justify-center pt-1">
            <div
              role="group"
              aria-label="Lighting mode"
              className={`inline-flex rounded-[6px] border p-1 transition-colors duration-700 ${
                isNight
                  ? 'border-[#33403D] bg-[#1E2625]'
                  : 'border-[#CFD1C8] bg-[#E2E3DC]'
              }`}
            >
              <button
                type="button"
                aria-pressed={mode === 'day'}
                onClick={() => setMode('day')}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-[4px] px-5 text-base font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C6B4F] ${
                  mode === 'day'
                    ? 'bg-[#F3F2EE] text-[#1F2523] border border-[#CFD1C8]'
                    : isNight
                      ? 'text-[#C2C9C5] hover:text-[#F3F2EE] border border-transparent'
                      : 'text-[#4F5855] hover:text-[#1F2523] border border-transparent'
                }`}
              >
                <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Day</span>
              </button>
              <button
                type="button"
                aria-pressed={mode === 'night'}
                onClick={() => setMode('night')}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-[4px] px-5 text-base font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C6B4F] ${
                  mode === 'night'
                    ? 'bg-[#2F4A4A] text-[#F3F2EE] border border-[#3E5E5E]'
                    : 'text-[#4F5855] hover:text-[#1F2523] border border-transparent'
                }`}
              >
                <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Night</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-12">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] sm:aspect-[16/9]">
            <LayerFrame
              src={ASSETS.evening_day.url}
              fallbackName={ASSETS.evening_day.name}
              alt="Living space in natural daylight"
              visible={!isNight}
              tone="day"
            />
            <LayerFrame
              src={ASSETS.evening_night.url}
              fallbackName={ASSETS.evening_night.name}
              alt="Living space lit with warm evening lighting"
              visible={isNight}
              tone="night"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
