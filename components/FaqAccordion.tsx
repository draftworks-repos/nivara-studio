'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { FaqItem } from '@/lib/data';

interface FaqAccordionProps {
  items: readonly FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="mx-auto max-w-[760px] divide-y divide-[#CFD1C8] border-t border-b border-[#CFD1C8]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${item.id}-panel`;
        const triggerId = `${item.id}-trigger`;

        return (
          <div key={item.id}>
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => handleToggle(item.id)}
              className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left text-base sm:text-[17px] font-medium text-[#1F2523] transition-colors hover:text-[#2F4A4A] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2F4A4A]"
            >
              <span>{item.question}</span>
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-[#2F4A4A]">
                {isOpen ? (
                  <Minus className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Plus className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              data-open={isOpen ? 'true' : 'false'}
              className="accordion-panel"
            >
              <div className="accordion-inner">
                <p className="pb-6 pr-8 text-base leading-relaxed text-[#4F5855]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
