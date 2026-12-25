'use client';

import { useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import {
  BUDGET_RANGES,
  DESIGN_STYLES,
  PROJECTS,
  ROOM_TYPES,
  type BudgetRange,
  type DesignStyle,
  type RoomType,
} from '@/lib/data';
import {
  EMPTY_FILTERS,
  countActiveFilters,
  filterProjects,
  formatResultCount,
  toggleFilterValue,
  type ProjectFilters,
} from '@/lib/studio';
import { ContactBand } from '../ContactBand';
import { MobileFilterSheet } from '../MobileFilterSheet';
import { ProjectCard } from '../ProjectCard';

export function ProjectsPage() {
  const [filters, setFilters] = useState<ProjectFilters>(EMPTY_FILTERS);
  const [sheetOpen, setSheetOpen] = useState(false);

  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, filters),
    [filters],
  );

  const activeCount = countActiveFilters(filters);
  const resultLabel = formatResultCount(
    filteredProjects.length,
    PROJECTS.length,
    activeCount,
  );

  const handleToggleRoom = (room: RoomType) => {
    setFilters((prev) => ({
      ...prev,
      roomTypes: toggleFilterValue(prev.roomTypes, room),
    }));
  };

  const handleToggleStyle = (style: DesignStyle) => {
    setFilters((prev) => ({
      ...prev,
      styles: toggleFilterValue(prev.styles, style),
    }));
  };

  const handleToggleBudget = (budget: BudgetRange) => {
    setFilters((prev) => ({
      ...prev,
      budgets: toggleFilterValue(prev.budgets, budget),
    }));
  };

  const handleClearAll = () => {
    setFilters(EMPTY_FILTERS);
  };

  return (
    <>
      <section className="bg-[#F3F2EE]">
        <div className="mx-auto max-w-[1240px] px-5 pt-14 pb-20 sm:px-8 sm:pt-20 lg:px-10 lg:pb-28">
          <div className="max-w-[740px] space-y-3 pb-10">
            <h1 className="font-serif text-[38px] sm:text-[48px] leading-[1.1] text-[#1F2523]">
              Projects
            </h1>
            <p className="text-base sm:text-[18px] leading-relaxed text-[#4F5855]">
              Browse recent rooms by room type, design style and budget range.
            </p>
          </div>

          {/* Desktop filters: labelled rows that wrap */}
          <div className="hidden md:block space-y-5 border-t border-b border-[#CFD1C8] py-7">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="w-[104px] shrink-0 text-base font-semibold text-[#1F2523]">
                Room type
              </span>
              <div className="flex flex-1 flex-wrap gap-2">
                {ROOM_TYPES.map((room) => {
                  const selected = filters.roomTypes.includes(room);
                  return (
                    <button
                      key={room}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleToggleRoom(room)}
                      className={`min-h-[44px] rounded-[6px] border px-4 text-base whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A] ${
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
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="w-[104px] shrink-0 text-base font-semibold text-[#1F2523]">
                Style
              </span>
              <div className="flex flex-1 flex-wrap gap-2">
                {DESIGN_STYLES.map((style) => {
                  const selected = filters.styles.includes(style);
                  return (
                    <button
                      key={style}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleToggleStyle(style)}
                      className={`min-h-[44px] rounded-[6px] border px-4 text-base whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A] ${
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
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="w-[104px] shrink-0 text-base font-semibold text-[#1F2523]">
                Budget
              </span>
              <div className="flex flex-1 flex-wrap gap-2">
                {BUDGET_RANGES.map((budget) => {
                  const selected = filters.budgets.includes(budget);
                  return (
                    <button
                      key={budget}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleToggleBudget(budget)}
                      className={`min-h-[44px] rounded-[6px] border px-4 text-base whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A] ${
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
            </div>
          </div>

          {/* Mobile filters trigger: single button opening bottom sheet */}
          <div className="md:hidden border-t border-b border-[#CFD1C8] py-4">
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[6px] border border-[#1F2523] bg-[#F3F2EE] px-5 text-base font-medium text-[#1F2523] transition-colors hover:bg-[#E2E3DC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A]"
            >
              <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Filters ({activeCount})</span>
            </button>
          </div>

          {/* Result count row */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-6">
            <p className="text-base text-[#4F5855] tabular-nums" aria-live="polite">
              {resultLabel}
            </p>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="min-h-[44px] text-base font-medium text-[#2F4A4A] border-b border-[#2F4A4A] hover:text-[#1F2523] hover:border-[#1F2523] transition-colors"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* Equal grid or empty state */}
          {filteredProjects.length === 0 ? (
            <div className="rounded-[6px] border border-[#CFD1C8] bg-[#E2E3DC] px-6 py-16 text-center space-y-4">
              <h2 className="font-serif text-[28px] text-[#1F2523]">
                No results found
              </h2>
              <p className="mx-auto max-w-[46ch] text-base leading-relaxed text-[#4F5855]">
                No projects match the selected room type, style and budget combination. Clear filters to see all 6 projects.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[6px] bg-[#2F4A4A] px-6 text-base font-medium text-[#F3F2EE] transition-colors hover:bg-[#253C3C]"
                >
                  Clear filters
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>

      <MobileFilterSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        filters={filters}
        resultCount={filteredProjects.length}
        onToggleRoom={handleToggleRoom}
        onToggleStyle={handleToggleStyle}
        onToggleBudget={handleToggleBudget}
        onClearAll={handleClearAll}
      />

      <ContactBand />
    </>
  );
}
