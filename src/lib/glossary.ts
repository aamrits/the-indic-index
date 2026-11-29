import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { GLOSSARY_DEFINITIONS } from "@/data/glossary-definitions";

export interface GlossaryEntry {
  term: string;
  definition: string;
  href?: string;
}

const CONTENT_DIR = path.join(process.cwd(), "content");

const ALIAS_MAP: Record<string, string> = {
  shankaracharya: "sankaracarya",
  shankara: "sankaracarya",
  dwaraka: "dvaraka",
  hastinapur: "hastinapura",
  saraswati: "sarasvati",
  duhsala: "duhshala",
  ugrasrava: "ugrashravas",
  koushika: "kaushika",
  droupadi: "draupadi",
  marichi: "marici",
  apaddharma: "apad dharma",
  atharvangirasah: "atharvangirasa",
  "lord shiva": "shiva",
  "lord vishnu": "vishnu",
  "lord parashurama": "parashurama",
  "king janamejaya": "janamejaya",
  "sage richika": "richika",
  gita: "bhagavad gita",
  veda: "vedas",
  purana: "puranas",
  rgveda: "rg veda",
  "rig veda": "rg veda",
  rita: "rta",
};

export function toPlainEnglish(value: string): string {
  return value
    .replace(/[\u2018\u2019']s$/i, "")
    .replace(/[\u2018\u2019']$/i, "")
    .replace(/ṛ/g, "ri")
    .replace(/Ṛ/g, "Ri")
    .replace(/ṝ/g, "ri")
    .replace(/Ṝ/g, "Ri")
    .replace(/ḷ/g, "li")
    .replace(/Ḷ/g, "Li")
    .replace(/ś/g, "sh")
    .replace(/Ś/g, "Sh")
    .replace(/ṣ/g, "sh")
    .replace(/Ṣ/g, "Sh")
    .replace(/ñ/g, "n")
    .replace(/Ñ/g, "N")
    .replace(/ṅ/g, "n")
    .replace(/Ṅ/g, "N")
    .replace(/ṇ/g, "n")
    .replace(/Ṇ/g, "N")
    .replace(/ṃ/g, "m")
    .replace(/Ṃ/g, "M")
    .replace(/ḥ/g, "h")
    .replace(/Ḥ/g, "H")
    .replace(/ṭ/g, "t")
    .replace(/Ṭ/g, "T")
    .replace(/ḍ/g, "d")
    .replace(/Ḍ/g, "D")
    .replace(/ā/g, "a")
    .replace(/Ā/g, "A")
    .replace(/ī/g, "i")
    .replace(/Ī/g, "I")
    .replace(/ū/g, "u")
    .replace(/Ū/g, "U")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function canonicalKey(plainTerm: string): string {
  const lower = plainTerm.toLowerCase();
  return ALIAS_MAP[lower] ?? lower;
}

export async function getGlossaryEntries(): Promise<GlossaryEntry[]> {
  let relativeFiles: string[];
  try {
    relativeFiles = (await fs.readdir(CONTENT_DIR, { recursive: true }))
      .filter((f) => f.endsWith(".md"))
      .sort();
  } catch {
    return [];
  }

  const entries = new Map<string, GlossaryEntry>();
  const articleLinks = new Map<string, string>();

  // First pass: register all main articles and their descriptions
  for (const rel of relativeFiles) {
    const raw = await fs.readFile(path.join(CONTENT_DIR, rel), "utf8");
    const { data, content } = matter(raw);

    const slug = typeof data.slug === "string" ? data.slug : path.basename(rel, ".md");
    const title = typeof data.title === "string" ? data.title : slug;
    const plainTitle =
      toPlainEnglish(title).toLowerCase() === "rita" ? "Rta" : toPlainEnglish(title);
    const titleKey = canonicalKey(plainTitle);
    const href = `/${slug}`;

    articleLinks.set(titleKey, href);
    if (typeof data.name === "string") {
      articleLinks.set(canonicalKey(toPlainEnglish(data.name)), href);
    }

    const description =
      typeof data.description === "string" ? data.description.trim() : "";
    const meaning =
      typeof data.meaning === "string" ? data.meaning.trim() : "";

    const fullDef =
      description && meaning && !description.toLowerCase().includes(meaning.toLowerCase())
        ? `${description} (Meaning: ${meaning}).`
        : description || meaning;

    if (fullDef && !entries.has(titleKey)) {
      entries.set(titleKey, {
        term: plainTitle,
        definition: fullDef,
        href,
      });
    }

    // Extract ## Footnotes definitions
    const fnIdx = content.indexOf("## Footnotes");
    if (fnIdx !== -1) {
      const fnBody = content.slice(fnIdx);
      for (const match of fnBody.matchAll(/^- \*([^*\n]+)\*:\s*(.+)$/gm)) {
        const plain = toPlainEnglish(match[1]);
        const key = canonicalKey(plain);
        const def = match[2].trim();
        const existing = entries.get(key);

        if (!existing) {
          entries.set(key, {
            term: plain,
            definition: def,
            href: articleLinks.get(key),
          });
        } else if (def.length > existing.definition.length) {
          // Prefer the fuller footnote definition while keeping any article link
          entries.set(key, {
            term: existing.term,
            definition: def,
            href: existing.href ?? articleLinks.get(key),
          });
        }
      }
    }
  }

  // Second pass: add curated definitions for remaining italicized body terms
  for (const [key, item] of Object.entries(GLOSSARY_DEFINITIONS)) {
    const canon = canonicalKey(key);
    if (!entries.has(canon)) {
      entries.set(canon, {
        term: item.term,
        definition: item.definition,
        href: articleLinks.get(canon),
      });
    }
  }

  // Ensure all entries with matching main articles keep their href
  for (const [key, entry] of entries) {
    if (!entry.href && articleLinks.has(key)) {
      entry.href = articleLinks.get(key);
    }
  }

  return [...entries.values()].sort((a, b) =>
    a.term.localeCompare(b.term, "en", { sensitivity: "base" }),
  );
}
