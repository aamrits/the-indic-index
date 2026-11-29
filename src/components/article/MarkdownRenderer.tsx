"use client";

import type { ComponentPropsWithoutRef } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import remarkGfm from "remark-gfm";

interface MarkdownRendererProps {
  content: string;
}

/**
 * Strict HTML sanitization schema:
 * Permits standard Markdown output plus Indic-specific inline spans
 * (`lang="sa"`, `lang="iast"`, `pill="tag"`) and `<mark>` highlights.
 */
const sanitizeSchema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames ?? []), "mark", "span"],
  attributes: {
    ...defaultSchema.attributes,
    span: ["lang", "pill"],
    code: [...(defaultSchema.attributes?.code ?? []), "className"],
  },
};

/**
 * Converts `==highlighted phrase==` syntax into `<mark>` outside of fenced
 * or inline code spans, keeping `*em*` strictly for semantic emphasis.
 */
function preprocessHighlights(markdown: string): string {
  return markdown.replace(
    /(```[\s\S]*?```|`[^`]*`)|==([^=\n]+)==/g,
    (match, codeSpan: string | undefined, highlighted: string | undefined) => {
      if (codeSpan) return codeSpan;
      return `<mark>${highlighted}</mark>`;
    },
  );
}

const markdownComponents: Components = {
  span({
    lang,
    children,
    ...props
  }: ComponentPropsWithoutRef<"span"> & { pill?: string }) {
    const pill = props.pill;
    if (pill === "tag") {
      return (
        <span
          data-pill="tag"
          className="mr-2 mb-2 inline-block rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-0.5 text-sm font-medium tracking-wide text-[var(--foreground)]"
        >
          {children}
        </span>
      );
    }

    if (lang === "sa") {
      return (
        <span
          lang="sa"
          className="font-devanagari inline-block rounded bg-[var(--sa-bg)] px-1.5 py-0.5 text-[0.95em] text-[var(--sa-fg)]"
        >
          {children}
        </span>
      );
    }

    if (lang === "iast") {
      return (
        <span
          lang="iast"
          className="font-serif-editorial inline-block rounded bg-[var(--iast-bg)] px-1.5 py-0.5 text-[1.02em] italic text-[var(--iast-fg)]"
        >
          {children}
        </span>
      );
    }

    return (
      <span lang={lang} {...props}>
        {children}
      </span>
    );
  },

  mark({ children }: ComponentPropsWithoutRef<"mark">) {
    return (
      <mark className="rounded-xs bg-[var(--highlight-bg)] px-1 py-0.5 text-[var(--foreground)]">
        {children}
      </mark>
    );
  },

  a({ href, children, ...props }: ComponentPropsWithoutRef<"a">) {
    const isExternal =
      typeof href === "string" &&
      (href.startsWith("http://") || href.startsWith("https://"));
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="underline decoration-[var(--accent)] underline-offset-4 transition-opacity hover:opacity-75"
        {...props}
      >
        {children}
      </a>
    );
  },

  table({ children }: ComponentPropsWithoutRef<"table">) {
    return (
      <div className="my-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-base">
          {children}
        </table>
      </div>
    );
  },
};

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const processed = preprocessHighlights(content);

  return (
    <div className="article-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, [rehypeSanitize, sanitizeSchema]]}
        components={markdownComponents}
      >
        {processed}
      </ReactMarkdown>
    </div>
  );
}
