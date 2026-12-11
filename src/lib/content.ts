import fs from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import type { TermCategory } from "@/data/terms";

export interface ArticleMetadata {
  title: string;
  slug: string;
  category: TermCategory;
  description: string;
  name?: string;
  pronunciation?: string;
  meaning?: string;
  subtitle?: string;
  tags?: string[];
}

export interface Article {
  metadata: ArticleMetadata;
  content: string;
}

const CONTENT_DIR = path.join(process.cwd(), "content");
const VALID_SLUG = /^[a-z0-9-]+$/;
const VALID_CATEGORIES = new Set<TermCategory>([
  "sage",
  "king",
  "character",
  "scripture",
  "concept",
]);

const FOLDER_TO_CATEGORY: Record<string, TermCategory> = {
  sages: "sage",
  kings: "king",
  characters: "character",
  scriptures: "scripture",
  concepts: "concept",
};

function inferCategoryFromPath(relativeName: string): TermCategory | undefined {
  const firstSegment = relativeName.split(path.sep)[0];
  return firstSegment ? FOLDER_TO_CATEGORY[firstSegment] : undefined;
}

function parseLegacyHeader(
  rawBody: string,
  relativeName: string,
): { metadata: ArticleMetadata; content: string } {
  const filenameSlug = path.basename(relativeName, ".md");
  const lines = rawBody.split(/\r?\n/);

  let title = filenameSlug;
  let name: string | undefined;
  let pronunciation: string | undefined;
  let meaning: string | undefined;
  let subtitle: string | undefined;
  let bodyStartIdx = 0;

  for (let i = 0; i < Math.min(lines.length, 10); i++) {
    const line = lines[i].trim();
    if (line.startsWith("# ")) {
      title = line.slice(2).trim();
      bodyStartIdx = i + 1;
    } else if (/^Name:\s*/i.test(line)) {
      name = line.replace(/^Name:\s*/i, "").replace(/^\*|\*$/g, "").trim();
      bodyStartIdx = i + 1;
    } else if (/^Pronunciation:\s*/i.test(line)) {
      pronunciation = line
        .replace(/^Pronunciation:\s*/i, "")
        .replace(/^\*|\*$/g, "")
        .trim();
      bodyStartIdx = i + 1;
    } else if (/^Meaning:\s*/i.test(line)) {
      meaning = line
        .replace(/^Meaning:\s*/i, "")
        .replace(/^\*|\*$/g, "")
        .trim();
      bodyStartIdx = i + 1;
    } else if (/^Title:\s*/i.test(line)) {
      subtitle = line
        .replace(/^Title:\s*/i, "")
        .replace(/^\*|\*$/g, "")
        .trim();
      bodyStartIdx = i + 1;
    } else if (line === "" && i === bodyStartIdx) {
      bodyStartIdx = i + 1;
    } else if (line !== "") {
      break;
    }
  }

  const category = inferCategoryFromPath(relativeName);
  if (!category || !VALID_SLUG.test(filenameSlug)) {
    throw new Error(`Invalid or missing frontmatter in ${relativeName}`);
  }

  const body = lines
    .slice(bodyStartIdx)
    .join("\n")
    .replace(/\u2028/g, "")
    .replace(/\s*<br\s*\/?>\s*\n/gi, "  \n")
    .trim();

  return {
    metadata: {
      title,
      slug: filenameSlug,
      category,
      description: subtitle ?? `${title} — ${category} in Indic wisdom.`,
      name,
      pronunciation,
      meaning,
      subtitle,
    },
    content: body,
  };
}

function validateMetadata(
  raw: Record<string, unknown>,
  filename: string,
): ArticleMetadata {
  const title = raw.title;
  const slug = raw.slug;
  const category = raw.category;
  const description = raw.description;

  if (typeof title !== "string" || title.trim().length === 0) {
    throw new Error(`Invalid or missing "title" in ${filename}`);
  }
  if (typeof slug !== "string" || !VALID_SLUG.test(slug)) {
    throw new Error(`Invalid or missing "slug" in ${filename}`);
  }
  if (
    typeof category !== "string" ||
    !VALID_CATEGORIES.has(category as TermCategory)
  ) {
    throw new Error(`Invalid or missing "category" in ${filename}`);
  }
  if (typeof description !== "string" || description.trim().length === 0) {
    throw new Error(`Invalid or missing "description" in ${filename}`);
  }

  const tags = Array.isArray(raw.tags)
    ? raw.tags.filter((t): t is string => typeof t === "string")
    : undefined;

  return {
    title: title.trim(),
    slug: slug.trim(),
    category: category as TermCategory,
    description: description.trim(),
    name: typeof raw.name === "string" ? raw.name.trim() : undefined,
    pronunciation:
      typeof raw.pronunciation === "string"
        ? raw.pronunciation.trim()
        : undefined,
    meaning: typeof raw.meaning === "string" ? raw.meaning.trim() : undefined,
    subtitle: typeof raw.subtitle === "string" ? raw.subtitle.trim() : undefined,
    tags,
  };
}

function parseArticleFile(rawFile: string, relativeName: string): Article {
  const parsed = matter(rawFile);
  const hasFrontmatter = Object.keys(parsed.data).length > 0;

  if (!hasFrontmatter) {
    return parseLegacyHeader(rawFile, relativeName);
  }

  return {
    metadata: validateMetadata(parsed.data, relativeName),
    content: parsed.content.replace(/[\u2028\u2029]/g, "").trim(),
  };
}

async function listMarkdownFiles(): Promise<string[]> {
  let entries: string[];
  try {
    entries = await fs.readdir(CONTENT_DIR, { recursive: true });
  } catch {
    return [];
  }

  return entries
    .filter((entry) => entry.endsWith(".md"))
    .sort()
    .map((entry) => path.join(CONTENT_DIR, entry));
}

export const getAllArticles = cache(async (): Promise<ArticleMetadata[]> => {
  const files = await listMarkdownFiles();
  const seenSlugs = new Set<string>();
  const articles: ArticleMetadata[] = [];

  for (const filePath of files) {
    const rawFile = await fs.readFile(filePath, "utf8");
    const relativeName = path.relative(CONTENT_DIR, filePath);
    const { metadata } = parseArticleFile(rawFile, relativeName);

    if (seenSlugs.has(metadata.slug)) {
      throw new Error(
        `Duplicate slug "${metadata.slug}" detected in ${relativeName}`,
      );
    }
    seenSlugs.add(metadata.slug);
    articles.push(metadata);
  }

  return articles;
});

export const getArticleBySlug = cache(
  async (slug: string): Promise<Article | null> => {
    if (!VALID_SLUG.test(slug)) {
      return null;
    }

    const files = await listMarkdownFiles();
    const matchedPath = files.find(
      (filePath) => path.basename(filePath, ".md") === slug,
    );

    if (!matchedPath) {
      return null;
    }

    const rawFile = await fs.readFile(matchedPath, "utf8");
    const relativeName = path.relative(CONTENT_DIR, matchedPath);
    return parseArticleFile(rawFile, relativeName);
  },
);
