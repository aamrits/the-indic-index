"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { GlossaryEntry } from "@/lib/glossary";

interface GlossaryExplorerProps {
  entries: GlossaryEntry[];
}

function normalizeQuery(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function GlossaryExplorer({ entries }: GlossaryExplorerProps) {
  const [query, setQuery] = useState("");

  const filteredEntries = useMemo(() => {
    const q = normalizeQuery(query);
    if (!q) return entries;
    return entries.filter(
      (entry) =>
        normalizeQuery(entry.term).includes(q) ||
        normalizeQuery(entry.definition).includes(q),
    );
  }, [entries, query]);

  return (
    <>
      {/* Search bar (Glossary page only) */}
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full">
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
            placeholder="Search glossary terms…"
            aria-label="Search glossary"
            className="w-full rounded-full border border-[var(--border)] bg-[var(--surface)] py-2 pr-10 pl-10 text-base text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear glossary search"
              className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {filteredEntries.length > 0 ? (
        <div className="columns-1 gap-x-10 sm:columns-2 lg:columns-3">
          {filteredEntries.map((entry, index) => (
            <div
              key={entry.term}
              className="mb-6 flex break-inside-avoid items-start gap-3"
            >
              <span className="font-mono-accent w-7 shrink-0 pt-0.5 text-right text-sm text-[var(--muted)] tabular-nums">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-bold tracking-wide text-[var(--foreground)] uppercase">
                  {entry.href ? (
                    <Link
                      href={entry.href}
                      className="transition-colors hover:text-[var(--accent)] hover:underline hover:underline-offset-4"
                    >
                      {entry.term}
                    </Link>
                  ) : (
                    entry.term
                  )}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                  {entry.definition}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="text-sm text-[var(--muted)]">
            No glossary entries match &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="cursor-pointer rounded-full border border-[var(--border)] px-3.5 py-1 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
          >
            Clear search
          </button>
        </div>
      )}
    </>
  );
}
