import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownRenderer } from "@/components/article/MarkdownRenderer";
import { getTermColor } from "@/lib/cloud-palette";
import { getAllArticles, getArticleBySlug } from "@/lib/content";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = await getAllArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Not Found",
    };
  }

  return {
    title: article.metadata.title,
    description: article.metadata.description,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const { metadata, content } = article;

  return (
    <article className="mx-auto w-full max-w-[68ch] py-2">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium tracking-wider text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
        >
          ← Back to Indic Index
        </Link>
      </div>

      <header className="mb-10">
        <p className="font-mono-accent mb-2.5 text-sm uppercase tracking-widest text-[var(--accent)]">
          {metadata.category}
        </p>
        <h1 className="font-serif-editorial text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
          {metadata.title}
        </h1>
        {metadata.subtitle && (
          <p className="font-serif-editorial mt-2.5 text-xl leading-relaxed text-[var(--muted)]">
            {metadata.subtitle}
          </p>
        )}

        {(metadata.name || metadata.pronunciation || metadata.meaning) && (
          <dl className="mt-6 grid gap-4 border-y border-[var(--border)] py-4 text-base sm:grid-cols-3">
            {metadata.name && (
              <div>
                <dt className="font-mono-accent text-sm uppercase tracking-widest text-[var(--muted)]">
                  Name
                </dt>
                <dd className="font-serif-editorial mt-0.5 text-xl font-medium text-[var(--foreground)]">
                  {metadata.name}
                </dd>
              </div>
            )}
            {metadata.pronunciation && (
              <div>
                <dt className="font-mono-accent text-sm uppercase tracking-widest text-[var(--muted)]">
                  Pronunciation
                </dt>
                <dd className="mt-0.5 text-[var(--foreground)]">
                  {metadata.pronunciation}
                </dd>
              </div>
            )}
            {metadata.meaning && (
              <div>
                <dt className="font-mono-accent text-sm uppercase tracking-widest text-[var(--muted)]">
                  Meaning
                </dt>
                <dd className="mt-0.5 text-[var(--foreground)]">
                  {metadata.meaning}
                </dd>
              </div>
            )}
          </dl>
        )}

        {metadata.tags && metadata.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {metadata.tags.map((tag) => {
              const ink = getTermColor(tag);
              return (
                <span
                  key={tag}
                  style={{
                    color: ink,
                    backgroundColor: `color-mix(in srgb, ${ink} 12%, transparent)`,
                    borderColor: `color-mix(in srgb, ${ink} 28%, transparent)`,
                  }}
                  className="rounded-full border px-3 py-0.5 text-sm font-medium tracking-wide"
                >
                  {tag}
                </span>
              );
            })}
          </div>
        )}
      </header>

      <MarkdownRenderer content={content} />

      <div className="mt-14 border-t border-[var(--border)] pt-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium tracking-wider text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
        >
          ← Back to Indic Index
        </Link>
      </div>
    </article>
  );
}
