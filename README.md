# The Indic Index

An interactive, editorial reference for exploring basic of Indian scriptures and philosophical thought.

![The Indic Index — Word Cloud Preview](docs/preview.jpg)

**Website Link:** [The Indic Index](https://the-indic-index.vercel.app/)

---

## Why It Exists

Classical Indian literature spans thousands of years across the Vedas, Upanishads, Itihasas (Ramayana and Mahabharata), Puranas, and philosophical darshanas. Names, Sanskrit terms, and cross-references can be daunting for newcomers and scattered across disparate sources. **The Indic Index** brings 100+ foundational figures, texts, and concepts together in a calm, distraction-free reading experience with clear summaries, lineages, Sanskrit/IAST verses, and an exhaustive alphabetical glossary.

---

## What It Does

- **Desktop Word Cloud:** Displays all 100 curated terms in an interactive, deterministically arranged SVG word cloud (`d3-cloud`) with jewel-tone manuscript inks, category filters, and hover inspection.
- **Mobile Explorer:** Provides a dedicated touch-friendly homepage with diacritic-insensitive search, a single-row horizontally scrolling category filter bar, and a 2-column grid of equal-sized cards grouped by category and sorted alphabetically.
- **Editorial Article Pages (`/:slug`):** Renders each entry from Markdown with structured metadata (Name, Pronunciation, Meaning), color-coded scriptural tags, tables, Devanagari + IAST blockquotes, highlighted terms, and footnotes.
- **Alphabetical Glossary (`/glossary`):** Aggregates over 840 Indic terms from articles, footnotes, and italicized body references into a numbered, plain-English A–Z 3-column glossary (with mobile search).
- **Light & Dark Manuscript Themes:** Warm parchment and deep slate themes with `localStorage` persistence and zero-flash initialization.

---

## Technologies Used

- **Framework:** Next.js (App Router)
- **UI & Styling:** React 19, TypeScript, Tailwind CSS v4
- **Word Cloud:** `d3-cloud`
- **Content & Markdown:** `gray-matter`, `react-markdown`, `remark-gfm`, `rehype-raw`, `rehype-sanitize`

---

## Architectural Decisions

- **Runtime & Build (Next.js App Router):** Uses standard Next.js App Router (`next build --webpack` / `next start`) for native Vercel deployment. All routes (`/`, `/_not-found`, `/glossary`, and 100 `/:slug` pages via `generateStaticParams`) are statically generated at build time.

- **`src/` Directory Layout:** All application source lives under `src/` (`src/app`, `src/components`, `src/lib`, `src/data`) with `@/*` mapped to `./src/*` in `tsconfig.json`. `content/` and `public/` remain at the repository root.

- **Content as Single Source of Truth:**
  - Every entry is a Markdown file in `content/<category-plural>/<slug>.md` with YAML frontmatter (`title`, `slug`, `category`, `description`, `name`, `pronunciation`, `meaning`, `subtitle`, `tags`).
  - `src/data/terms.ts` defines the 100 curated homepage entries grouped in strict category order: `sage` → `king` → `character` → `scripture` → `concept`.
  - `src/app/page.tsx` enriches `CURATED_TERMS` with `description` from `getAllArticles()` at build/server time.

- **Separate Homepage Views (`MobileLayout` vs. `DesktopLayout`):**
  - `HomeExplorer.tsx` switches at `768px` (`md:hidden` / `hidden md:flex`) so desktop and mobile can evolve independently without affecting article pages.
  - `WordCloud.tsx` uses `useSyncExternalStore` on `matchMedia("(min-width: 768px)")` to skip `d3-cloud` computation on mobile viewports.

- **Theme Initialization:** `src/app/layout.tsx` uses `next/script` with `strategy="beforeInteractive"` (id `theme-init`) to set `data-theme` on `<html>` before hydration, avoiding React 19 client-navigation `<script>` warnings.

- **Glossary Aggregation (`src/lib/glossary.ts`):**
  - Combines main article descriptions, `## Footnotes` definitions, and curated italicized body terms from `src/data/glossary-definitions.ts`.
  - Normalizes IAST diacritics to plain English (`toPlainEnglish`) and deduplicates aliases (e.g., `rita` → `rta`, `shankaracharya` → `sankaracarya`) before sorting alphabetically.

---

## Getting Started

### Prerequisites

- Node.js 20+ (tested on Node 24)
- `npm` or `pnpm`

### Install Dependencies

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3027](http://localhost:3027) in your browser.

### Build & Production Start

```bash
npm run build
npm run start
```

`npm run build` statically prerenders all 103 routes (`/`, `/glossary`, and all 100 `/:slug` article pages, plus `/404`).

### Quality Checks

```bash
npm run typecheck
npm run lint
```

### Deploy to Vercel

Deploy directly with Vercel's default **Next.js** framework preset (`npm install` / `npm run build`).
