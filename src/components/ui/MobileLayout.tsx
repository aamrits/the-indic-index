"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { TermCategory } from "@/data/terms";
import type { EnrichedTerm } from "@/components/ui/HomeExplorer";
import { CategoryFilter, type FilterOption } from "@/components/ui/CategoryFilter";
import { getTermColor } from "@/lib/cloud-palette";

interface MobileLayoutProps {
  terms: EnrichedTerm[];
  filter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
}

const CATEGORY_ORDER: ReadonlyArray<{ key: TermCategory; heading: string }> = [
  { key: "sage", heading: "Sages" },
  { key: "king", heading: "Kings" },
  { key: "character", heading: "Characters" },
  { key: "scripture", heading: "Scriptures" },
  { key: "concept", heading: "Concepts" },
];

function normalizeForSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function MobileLayout({
  terms,
  filter,
  onFilterChange,
}: MobileLayoutProps) {
  const [query, setQuery] = useState("");

  const groupedSections = useMemo(() => {
    const normalizedQuery = normalizeForSearch(query);

    const matching = terms.filter((term) => {
      if (filter !== "all" && term.category !== filter) return false;
      if (!normalizedQuery) return true;
      return (
        normalizeForSearch(term.label).includes(normalizedQuery) ||
        term.id.toLowerCase().includes(normalizedQuery)
      );
    });

    return CATEGORY_ORDER.map(({ key, heading }) => {
      const items = matching
        .filter((term) => term.category === key)
        .sort((a, b) =>
          a.label.localeCompare(b.label, "en", { sensitivity: "base" }),
        );
      return { key, heading, items };
    }).filter((section) => section.items.length > 0);
  }, [terms, filter, query]);

  return (
    <section
      aria-label="Explore Indic Index"
      className="flex w-full flex-col gap-4 pb-8"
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
          className="w-full rounded-full border border-[var(--border)] bg-[var(--surface)] py-2 pr-10 pl-10 text-base text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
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

      {/* Single horizontally scrolling filter row */}
      <CategoryFilter active={filter} onChange={onFilterChange} scrollable />

      {/* Category-grouped, alphabetically sorted 2-column card grid */}
      {groupedSections.length > 0 ? (
        <div className="flex flex-col gap-6 pt-1">
          {groupedSections.map((section) => (
            <div key={section.key} className="flex flex-col gap-2.5">
              <h2 className="font-mono-accent border-b border-[var(--border)] pb-1.5 text-xs uppercase tracking-widest text-[var(--foreground)]">
                {section.heading}{" "}
                <span className="text-[var(--muted)]">
                  · {section.items.length}
                </span>
              </h2>

              <div className="grid grid-cols-2 gap-2.5">
                {section.items.map((term) => (
                  <Link
                    key={term.id}
                    href={`/${term.id}`}
                    className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 transition-transform duration-150 active:scale-[0.98]"
                  >
                    <span
                      style={{ color: getTermColor(term.label) }}
                      className="font-serif-editorial text-lg font-semibold leading-snug"
                    >
                      {term.label}
                    </span>
                    {term.description && (
                      <p className="mt-1 line-clamp-2 text-xs leading-snug text-[var(--muted)]">
                        {term.description}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            </div>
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
    </section>
  );
}
