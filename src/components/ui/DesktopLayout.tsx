"use client";

import type { CuratedTerm } from "@/data/terms";
import { CategoryFilter, type FilterOption } from "@/components/ui/CategoryFilter";
import { WordCloud } from "@/components/ui/WordCloud";

interface DesktopLayoutProps {
  terms: CuratedTerm[];
  filter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
  ready?: boolean;
}

export function DesktopLayout({
  terms,
  filter,
  onFilterChange,
  ready = true,
}: DesktopLayoutProps) {
  return (
    <section className="flex min-h-0 max-h-[calc(100dvh-7rem)] w-full flex-1 flex-col items-center justify-between gap-3 overflow-hidden">
      <div className="flex shrink-0 flex-col items-center text-center">
        <CategoryFilter active={filter} onChange={onFilterChange} />
      </div>

      <WordCloud terms={terms} ready={ready} />
    </section>
  );
}
