'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { BUDGET_RANGES, DESIGN_STYLES, ROOM_TYPES } from '@/lib/data';
import type { BudgetRange, DesignStyle, RoomType } from '@/lib/data';
import type { ProjectFilters } from '@/lib/studio';

interface MobileFilterSheetProps {
  open: boolean;
  onClose: () => void;
  filters: ProjectFilters;
  resultCount: number;
  onToggleRoom: (room: RoomType) => void;
  onToggleStyle: (style: DesignStyle) => void;
  onToggleBudget: (budget: BudgetRange) => void;
  onClearAll: () => void;
}

export function MobileFilterSheet({
  open,
  onClose,
  filters,
  resultCount,
  onToggleRoom,
  onToggleStyle,
  onToggleBudget,
  onClearAll,
}: MobileFilterSheetProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const showLabel =
    resultCount === 1 ? 'Show 1 project' : `Show ${resultCount} projects`;

  return (
    <div
      className={`fixed inset-0 z-50 md:hidden ${
        open ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`sheet-backdrop absolute inset-0 bg-[#161C1B]/50 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filter projects"
        className={`sheet-panel absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-[6px] border-t border-[#CFD1C8] bg-[#F3F2EE] ${
          open ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[#CFD1C8] px-5 py-4">
          <h2 className="font-serif text-[22px] text-[#1F2523]">Filters</h2>
          <button
            type="button"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            aria-label="Close filters"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[#CFD1C8] text-[#1F2523] transition-colors hover:bg-[#E2E3DC]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-7">
          <fieldset className="space-y-3">
            <legend className="text-base font-semibold text-[#1F2523]">Room type</legend>
            <div className="flex flex-wrap gap-2">
              {ROOM_TYPES.map((room) => {
                const selected = filters.roomTypes.includes(room);
                return (
                  <button
                    key={room}
                    type="button"
                    tabIndex={open ? 0 : -1}
                    aria-pressed={selected}
                    onClick={() => onToggleRoom(room)}
                    className={`min-h-[44px] rounded-[6px] border px-4 text-base transition-colors ${
                      selected
                        ? 'border-[#2F4A4A] bg-[#2F4A4A] text-[#F3F2EE]'
                        : 'border-[#CFD1C8] bg-[#F3F2EE] text-[#1F2523] hover:bg-[#E2E3DC]'
                    }`}
                  >
                    {room}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="text-base font-semibold text-[#1F2523]">Style</legend>
            <div className="flex flex-wrap gap-2">
              {DESIGN_STYLES.map((style) => {
                const selected = filters.styles.includes(style);
                return (
                  <button
                    key={style}
                    type="button"
                    tabIndex={open ? 0 : -1}
                    aria-pressed={selected}
                    onClick={() => onToggleStyle(style)}
                    className={`min-h-[44px] rounded-[6px] border px-4 text-base transition-colors ${
                      selected
                        ? 'border-[#2F4A4A] bg-[#2F4A4A] text-[#F3F2EE]'
                        : 'border-[#CFD1C8] bg-[#F3F2EE] text-[#1F2523] hover:bg-[#E2E3DC]'
                    }`}
                  >
                    {style}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="text-base font-semibold text-[#1F2523]">Budget</legend>
            <div className="flex flex-wrap gap-2">
              {BUDGET_RANGES.map((budget) => {
                const selected = filters.budgets.includes(budget);
                return (
                  <button
                    key={budget}
                    type="button"
                    tabIndex={open ? 0 : -1}
                    aria-pressed={selected}
                    onClick={() => onToggleBudget(budget)}
                    className={`min-h-[44px] rounded-[6px] border px-4 text-base transition-colors ${
                      selected
                        ? 'border-[#2F4A4A] bg-[#2F4A4A] text-[#F3F2EE]'
                        : 'border-[#CFD1C8] bg-[#F3F2EE] text-[#1F2523] hover:bg-[#E2E3DC]'
                    }`}
                  >
                    {budget}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-[#CFD1C8] bg-[#F3F2EE] px-5 py-4">
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={onClearAll}
            className="min-h-[48px] rounded-[6px] border border-[#1F2523] bg-transparent px-4 text-base font-medium text-[#1F2523] transition-colors hover:bg-[#E2E3DC]"
          >
            Clear all
          </button>
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={onClose}
            className="min-h-[48px] rounded-[6px] bg-[#2F4A4A] px-4 text-base font-medium text-[#F3F2EE] transition-colors hover:bg-[#253C3C]"
          >
            {showLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
