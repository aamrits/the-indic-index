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
}

export function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <nav
      aria-label="Category filter"
      className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1"
    >
      {FILTERS.map((filter) => {
        const isActive = active === filter.value;
        return (
          <button
            key={filter.value}
            type="button"
            onClick={() => onChange(filter.value)}
            aria-pressed={isActive}
            className={`cursor-pointer rounded-full px-4 py-1 text-sm font-medium tracking-wide transition-all duration-200 ${
              isActive
                ? "bg-[var(--foreground)] text-[var(--background)] shadow-xs"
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
