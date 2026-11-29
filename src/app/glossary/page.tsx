import type { Metadata } from "next";
import { GlossaryExplorer } from "@/components/glossary/GlossaryExplorer";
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
      <header className="mb-8 border-b border-[var(--border)] pb-6">
        <p className="font-mono-accent mb-2 text-xs uppercase tracking-widest text-[var(--accent)]">
          Index · {entries.length} Terms
        </p>
        <h1 className="font-display text-4xl tracking-wide text-[var(--foreground)] uppercase sm:text-5xl">
          Glossary
        </h1>
      </header>

      <GlossaryExplorer entries={entries} />
    </section>
  );
}
