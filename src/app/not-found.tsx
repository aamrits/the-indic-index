import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-col items-start gap-4 py-12">
      <p className="font-mono-accent text-sm uppercase tracking-widest text-[var(--muted)]">
        404
      </p>
      <h1 className="font-display text-3xl sm:text-4xl">Page not found</h1>
      <p className="max-w-md text-base text-[var(--muted)]">
        The requested entry could not be found.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium transition-opacity hover:opacity-80"
      >
        ← Back to The Indic Index
      </Link>
    </section>
  );
}
