"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { CuratedTerm } from "@/data/terms";
import { CategoryFilter, type FilterOption } from "@/components/ui/CategoryFilter";
import { getTermColor } from "@/lib/cloud-palette";

interface MobileLayoutProps {
  terms: CuratedTerm[];
  filter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
}

function normalizeForSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function getPillTypographyClass(weight: number): string {
  if (weight >= 80) return "text-lg font-semibold";
  if (weight >= 50) return "text-base font-medium";
  return "text-sm font-medium";
}

export function MobileLayout({
  terms,
  filter,
  onFilterChange,
}: MobileLayoutProps) {
  const [query, setQuery] = useState("");

  const visibleTerms = useMemo(() => {
    const byCategory =
      filter === "all"
        ? terms
        : terms.filter((term) => term.category === filter);

    const normalizedQuery = normalizeForSearch(query);
    if (!normalizedQuery) return byCategory;

    return byCategory.filter((term) => {
      const labelMatch = normalizeForSearch(term.label).includes(normalizedQuery);
      const idMatch = term.id.toLowerCase().includes(normalizedQuery);
      return labelMatch || idMatch;
    });
  }, [terms, filter, query]);

  return (
    <section
      aria-label="Explore Indic Index"
      className="flex w-full flex-col gap-5 pb-6"
    >
      {/* Search bar */}
      <div className="relative">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
        >
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="M13 13l4 4" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search terms, sages, scriptures…"
          aria-label="Search terms"
          className="w-full rounded-full border border-[var(--border)] bg-[var(--surface)] py-2.5 pr-10 pl-10 text-base text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
          >
            ✕
          </button>
        )}
      </div>

      {/* Category filter */}
      <div className="flex flex-col gap-2">
        <p className="font-mono-accent text-xs uppercase tracking-widest text-[var(--muted)]">
          Filter by
        </p>
        <div className="flex">
          <CategoryFilter active={filter} onChange={onFilterChange} />
        </div>
      </div>

      {/* Weighted pill cloud */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-baseline justify-between">
          <p className="font-mono-accent text-xs uppercase tracking-widest text-[var(--muted)]">
            Entries
          </p>
          <span className="font-mono-accent text-xs text-[var(--muted)]">
            {visibleTerms.length}
          </span>
        </div>

        {visibleTerms.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {visibleTerms.map((term) => (
              <Link
                key={term.id}
                href={`/${term.id}`}
                style={{ color: getTermColor(term.label) }}
                className={`font-serif-editorial inline-flex min-h-10 items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 leading-none transition-transform duration-150 active:scale-[0.97] ${getPillTypographyClass(term.weight)}`}
              >
                {term.label}
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <p className="text-sm text-[var(--muted)]">
              No entries match &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                onFilterChange("all");
              }}
              className="cursor-pointer rounded-full border border-[var(--border)] px-3.5 py-1 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
