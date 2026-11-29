"use client";

import type { TermCategory } from "@/data/terms";

export type FilterOption = "all" | TermCategory;

const FILTERS: ReadonlyArray<{ value: FilterOption; label: string }> = [
  { value: "all", label: "All" },
  { value: "king", label: "Kings" },
  { value: "character", label: "Characters" },
  { value: "sage", label: "Sages" },
  { value: "concept", label: "Concepts" },
  { value: "scripture", label: "Scriptures" },
];

interface CategoryFilterProps {
  active: FilterOption;
  onChange: (filter: FilterOption) => void;
  scrollable?: boolean;
}

export function CategoryFilter({
  active,
  onChange,
  scrollable = false,
}: CategoryFilterProps) {
  return (
    <nav
      aria-label="Category filter"
      className={
        scrollable
          ? "no-scrollbar flex w-full flex-nowrap items-center gap-1.5 overflow-x-auto py-0.5"
          : "inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1"
      }
    >
      {FILTERS.map((filter) => {
        const isActive = active === filter.value;
        return (
          <button
            key={filter.value}
            type="button"
            onClick={() => onChange(filter.value)}
            aria-pressed={isActive}
            className={`shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium tracking-wide transition-all duration-200 ${
              isActive
                ? "bg-[var(--foreground)] text-[var(--background)] shadow-xs"
                : scrollable
                  ? "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--foreground)]"
                  : "text-[var(--muted)] hover:text-[var(--foreground)]"
            }`}
          >
            {filter.label}
          </button>
        );
      })}
    </nav>
  );
}
