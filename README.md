# The Indic Index

An interactive, editorial reference for exploring basic of Indian scriptures and philosophical thought.

![The Indic Index — Word Cloud Preview](docs/preview.jpg)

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

- **Framework:** Next.js App Router via [vinext](https://github.com/nicolo-ribaudo/vinext) & Vite 8
- **UI & Styling:** React 19, TypeScript, Tailwind CSS v4
- **Word Cloud:** `d3-cloud`
- **Content & Markdown:** `gray-matter`, `react-markdown`, `remark-gfm`, `rehype-raw`, `rehype-sanitize`

---

## Architectural Decisions

- **Runtime & Build (`vinext` + Vite 8):** Uses Next.js App Router semantics compiled by `vinext` with `prerender: { routes: "*" }` in `vite.config.ts`. All routes (`/`, `/glossary`, `/:slug`) are statically prerendered at build time.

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

---

## Production build

## Tech Stack
- vinext (Next.js-compatible framework)
- React
- TypeScript
- Tailwind CSS
- Vite
- Nitro (production deployment)

### 1. Install Dependencies

```bash
npm install
npm install nitro
```

### 2. Vite Configuration

`vite.config.ts`

```typescript
import vinext from "vinext";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    vinext({ prerender: { routes: "*" } }),
    nitro(),
  ],
});
```

### 3. package.json

Use the following scripts:

```json
{
  "scripts": {
    "dev": "vite dev --port 3027",
    "build": "vite build",
    "build:vercel": "NITRO_PRESET=vercel vite build",
    "build:node": "NITRO_PRESET=node vite build",
    "start": "vinext start",
    "start:node": "PORT=3027 node .output/server/index.mjs",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit"
  }
}
```

### 4. Local Development

Start the development server:

```bash
npm run dev
```

Open:

http://localhost:3027

Changes are reflected through the development server.

### 5. Type Checking and Linting

Run TypeScript checks:

```bash
npm run typecheck
```

Run ESLint:

```bash
npm run lint
```

### 6. Local Production Build

Create a production build for Node.js:

```bash
npm run build:node
```

This generates the Nitro production output in:

```text
.output/
```

Start the production server:

```bash
npm run start:node
```

Open:

http://localhost:3027

### 7. Deploy to Vercel

##### Vercel Project Settings

| Setting | Value |
|---|---|
| Framework Preset | Other |
| Root Directory | . |
| Install Command | npm install |
| Build Command | npm run build:vercel |
| Output Directory | .output |

### Production Build

Vercel executes:

```bash
npm install
npm run build:vercel
```

The build generates the Nitro output in `.output/`, which Vercel deploys.

## 8. Deployment Workflow

1. Develop locally using `npm run dev`.
2. Run `npm run typecheck`.
3. Run `npm run lint`.
4. Test the production build locally:

   ```bash
   npm run build:node
   npm run start:node
   ```

5. Commit and push changes to GitHub.
6. Vercel automatically builds and deploys the repository.

## Important

- Do not use `vinext start` to run the Nitro production build.
- `vinext start` expects the standard vinext build output.
- For Nitro's Node.js output, use:

  ```bash
  node .output/server/index.mjs
  ```

- Local production testing uses the `node` Nitro preset.
- Vercel deployment uses the `vercel` Nitro preset.
- The development server runs on port 3027.
- Local Nitro production server runs on port 3027.
