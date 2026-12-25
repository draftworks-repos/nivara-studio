'use client';

import { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '@/lib/config';
import { formatCounterValue } from '@/lib/studio';

interface CountersProps {
  className?: string;
}

export function Counters({ className = '' }: CountersProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(1);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAnimatedRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      hasAnimatedRef.current = true;
      return;
    }

    let rafId = 0;

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const duration = 900;
      const startTime = performance.now();

      const step = (now: number) => {
        const next = Math.min(1, (now - startTime) / duration);
        setProgress(next);
        if (next < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      startAnimation();
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className={`grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#CFD1C8] ${className}`}
    >
      {SITE_CONFIG.stats.map((stat, index) => (
        <div
          key={stat.id}
          className={`flex flex-col justify-between gap-3 py-8 sm:py-10 px-4 sm:px-6 ${
            index % 2 === 1 ? 'border-l border-[#CFD1C8]' : ''
          } ${index >= 2 ? 'border-t border-[#CFD1C8] lg:border-t-0 lg:border-l' : ''}`}
        >
          <p className="font-serif text-[36px] sm:text-[44px] leading-none tracking-[-0.01em] text-[#1F2523] tabular-nums">
            {formatCounterValue(stat.value, progress, stat.suffix)}
          </p>
          <div className="space-y-1.5">
            <h3 className="text-base font-semibold text-[#1F2523]">{stat.label}</h3>
            <p className="text-base leading-relaxed text-[#4F5855]">{stat.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
