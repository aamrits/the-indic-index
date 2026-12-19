"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import CloudLayout, { type PlacedSprite } from "d3-cloud";
import type { CuratedTerm, TermCategory } from "@/data/terms";
import {
  getTermColor,
  scaleFontSize,
  scaleFontWeight,
} from "@/lib/cloud-palette";

interface WordCloudProps {
  terms: CuratedTerm[];
  ready?: boolean;
}

interface TermDatum {
  term: CuratedTerm;
  fontWeight: number;
}

const CANVAS_WIDTH = 1100;
const CANVAS_HEIGHT = 560;
const CLOUD_FONT_CSS = 'var(--font-cormorant), Georgia, serif';

function resolveCloudFont(): string {
  if (typeof document === "undefined") return "Georgia, serif";
  const resolved = getComputedStyle(document.documentElement)
    .getPropertyValue("--font-cormorant")
    .trim();
  return resolved ? `${resolved}, Georgia, serif` : "Georgia, serif";
}

const CATEGORY_LABEL: Record<TermCategory, string> = {
  sage: "Sage",
  king: "King",
  character: "Character",
  scripture: "Scripture",
  concept: "Concept",
};

/**
 * Deterministic PRNG (Mulberry32) so the word cloud composition
 * stays balanced and reproducible across renders.
 */
function createSeededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";

function subscribeDesktopViewport(callback: () => void): () => void {
  const mql = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getIsDesktopViewport(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

export function WordCloud({ terms, ready = true }: WordCloudProps) {
  const router = useRouter();
  const isDesktop = useSyncExternalStore(
    subscribeDesktopViewport,
    getIsDesktopViewport,
    () => false,
  );
  const [placedWords, setPlacedWords] = useState<
    PlacedSprite<TermDatum, never>[]
  >([]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const [minWeight, maxWeight] = useMemo(() => {
    if (terms.length === 0) return [0, 0];
    const weights = terms.map((t) => t.weight);
    return [Math.min(...weights), Math.max(...weights)];
  }, [terms]);

  useEffect(() => {
    if (!isDesktop) return;
    let cancelled = false;

    const computeLayout = async () => {
      if (typeof document !== "undefined" && "fonts" in document) {
        await document.fonts.ready;
      }
      if (cancelled) return;

      const cloudFont = resolveCloudFont();
      const layout = new CloudLayout()
        .size([CANVAS_WIDTH, CANVAS_HEIGHT])
        .overflow(false)
        .strategy("archimedean")
        .random(createSeededRandom(108));

      const sorted = [...terms].sort((a, b) => b.weight - a.weight);
      const placed: PlacedSprite<TermDatum, never>[] = [];

      const minSize =
        terms.length > 70 ? 17 : terms.length > 40 ? 18 : terms.length > 12 ? 24 : 34;
      const maxSize =
        terms.length > 70 ? 40 : terms.length > 40 ? 48 : terms.length > 12 ? 66 : 76;
      const wordPadding =
        terms.length > 70 ? 5 : terms.length > 40 ? 7 : terms.length > 12 ? 13 : 18;

      for (const term of sorted) {
        const fontSize = scaleFontSize(
          term.weight,
          minWeight,
          maxWeight,
          minSize,
          maxSize,
        );
        const fontWeight = scaleFontWeight(term.weight, minWeight, maxWeight);

        const sprite = layout.getSprite(term.label, {
          datum: { term, fontWeight },
          font: cloudFont,
          fontSize,
          fontWeight,
          rotate: 0,
          padding: wordPadding,
        });
        if (!sprite) continue;

        const result = layout.place(sprite);
        if (result) {
          placed.push(result);
        }
      }

      if (!cancelled) {
        setPlacedWords(placed);
      }
    };

    void computeLayout();

    return () => {
      cancelled = true;
    };
  }, [terms, minWeight, maxWeight, isDesktop]);

  const hoveredWord = useMemo(
    () => placedWords.find((w) => w.datum.term.id === hoveredId) ?? null,
    [placedWords, hoveredId],
  );

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-between gap-4">
      <div className="relative flex min-h-0 w-full max-w-[1100px] flex-1 items-center justify-center py-2">
        <svg
          viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Interactive word cloud of Indic personalities, texts, and concepts"
          className="h-full max-h-full w-full select-none overflow-visible"
        >
          <g
            key={terms.length}
            transform={`translate(${CANVAS_WIDTH / 2}, ${CANVAS_HEIGHT / 2})`}
          >
            {ready &&
              placedWords.map((word, index) => {
              const { term, fontWeight } = word.datum;
              const isHovered = hoveredId === term.id;
              const isDimmed = hoveredId !== null && !isHovered;
              const fill = getTermColor(word.text);

              return (
                <text
                  key={term.id}
                  role="link"
                  tabIndex={0}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="cloud-word-enter"
                  transform={`translate(${word.x}, ${word.y}) rotate(${word.rotate})`}
                  onClick={() => router.push(`/${term.id}`)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      router.push(`/${term.id}`);
                    }
                  }}
                  onMouseEnter={() => setHoveredId(term.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    fontFamily: CLOUD_FONT_CSS,
                    fontSize: `${word.size}px`,
                    fontWeight,
                    fill,
                    opacity: isDimmed ? 0.28 : 1,
                    cursor: "pointer",
                    animationDelay: `${index * 50}ms`,
                    transition:
                      "opacity 240ms ease, fill 250ms ease, filter 240ms ease",
                    filter: isHovered
                      ? "drop-shadow(0 2px 10px rgba(0, 0, 0, 0.1))"
                      : "none",
                  }}
                >
                  {word.text}
                </text>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Quiet hover caption bar */}
      <div className="flex h-9 shrink-0 items-center justify-center">
        {hoveredWord ? (
          <p className="flex items-center gap-2.5 text-base tracking-wide text-[var(--muted)] transition-opacity duration-200">
            <span className="font-serif-editorial text-xl font-semibold text-[var(--foreground)]">
              {hoveredWord.text}
            </span>
            <span aria-hidden="true" className="text-[var(--border)]">
              ·
            </span>
            <span className="font-mono-accent text-sm uppercase tracking-widest">
              {CATEGORY_LABEL[hoveredWord.datum.term.category]}
            </span>
          </p>
        ) : (
          <p className="text-base tracking-wider text-[var(--muted)] opacity-60">
            Hover over a term to inspect
          </p>
        )}
      </div>
    </div>
  );
}
