import type { Metadata } from "next";
import Link from "next/link";
import { getGlossaryEntries } from "@/lib/glossary";

export const metadata: Metadata = {
  title: "Glossary",
  description:
    "Alphabetical glossary of Indic personalities, scriptures, concepts, and Sanskrit terms.",
};

export default async function GlossaryPage() {
  const entries = await getGlossaryEntries();

  return (
    <section className="mx-auto w-full max-w-6xl py-4">
      <header className="mb-10 border-b border-[var(--border)] pb-6">
        <p className="font-mono-accent mb-2 text-xs uppercase tracking-widest text-[var(--accent)]">
          Index · {entries.length} Terms
        </p>
        <h1 className="font-display text-4xl tracking-wide text-[var(--foreground)] uppercase sm:text-5xl">
          Glossary
        </h1>
      </header>

      <div className="columns-1 gap-x-10 sm:columns-2 lg:columns-3">
        {entries.map((entry, index) => (
          <div
            key={entry.term}
            className="mb-6 flex break-inside-avoid items-start gap-3"
          >
            <span className="font-mono-accent w-7 shrink-0 pt-0.5 text-right text-xs text-[var(--muted)] tabular-nums">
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
    </section>
  );
}
