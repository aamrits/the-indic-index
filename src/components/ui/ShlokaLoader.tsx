"use client";

import { useCallback, useEffect, useMemo, useState, type CSSProperties } from "react";
import { isIntroHandled, markIntroHandled } from "@/lib/intro-state";

const DEVANAGARI_LINES = [
  "ॐ",
  "पूर्णमदः पूर्णमिदं पूर्णात्पूर्णमुदच्यते ।",
  "पूर्णस्य पूर्णमादाय पूर्णमेवावशिष्यते ॥",
].join("\n");

const MEANING_TEXT =
  "That is Full (Consciousness), this is Full; from Full arises the Full; even when you take away Full from the Full, then also Full only remains.";

interface SparkSpec {
  left: string;
  top: string;
  size: number;
  color: string;
  duration: string;
  delay: string;
  drift: string;
}

const SPARKS: ReadonlyArray<SparkSpec> = Array.from({ length: 24 }, (_, i) => {
  const palette = ["#fef08a", "#fde047", "#facc15", "#fbbf24", "#f59e0b"];
  return {
    left: `${((i * 37 + 11) % 94) + 3}%`,
    top: `${((i * 53 + 17) % 80) + 15}%`,
    size: (i % 3) + 2,
    color: palette[i % palette.length],
    duration: `${4 + (i % 4) * 1.1}s`,
    delay: `${(i % 7) * 0.45}s`,
    drift: `${i % 2 === 0 ? 18 : -18}px`,
  };
});

/**
 * Split text into grapheme clusters so Devanagari aksharas (consonant + matras)
 * type as complete characters rather than broken code units.
 */
function splitGraphemes(text: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("sa", { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

function NeonCursor() {
  return (
    <span
      aria-hidden="true"
      className="shloka-cursor ml-1 inline-block h-[1em] w-[3px] translate-y-[0.12em] rounded-full bg-[#ff2e93] shadow-[0_0_10px_#ff2e93,0_0_22px_#ff2e93]"
    />
  );
}

interface ShlokaLoaderProps {
  onDismiss?: () => void;
}

export function ShlokaLoader({ onDismiss }: ShlokaLoaderProps) {
  const devGraphemes = useMemo(() => splitGraphemes(DEVANAGARI_LINES), []);
  const totalCount = devGraphemes.length;

  const [phase, setPhase] = useState<"typing" | "fading" | "done">(() =>
    isIntroHandled() ? "done" : "typing",
  );
  const [typedCount, setTypedCount] = useState(0);

  const dismiss = useCallback(() => {
    markIntroHandled();
    setPhase("fading");
    onDismiss?.();
  }, [onDismiss]);

  // Type Devanagari shloka character by character, then remain visible for reading
  useEffect(() => {
    if (phase !== "typing" || typedCount >= totalCount) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      const instantTimer = window.setTimeout(() => {
        setTypedCount(totalCount);
      }, 0);
      return () => window.clearTimeout(instantTimer);
    }

    const currentChar = devGraphemes[typedCount];
    const delay = currentChar === "\n" ? 420 : 62;
    const timer = window.setTimeout(() => {
      setTypedCount((prev) => prev + 1);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [phase, typedCount, totalCount, devGraphemes]);

  // Remove overlay from DOM after fade-out completes
  useEffect(() => {
    if (phase !== "fading") return;
    const fadeTimer = window.setTimeout(() => {
      setPhase("done");
    }, 500);
    return () => window.clearTimeout(fadeTimer);
  }, [phase]);

  if (phase === "done") return null;

  const devText = devGraphemes.slice(0, typedCount).join("");
  const isFinished = typedCount >= totalCount;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading The Indic Index"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[var(--background)] px-6 transition-opacity duration-500 ${phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
    >
      {/* Floating glowing sparks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {SPARKS.map((spark, idx) => (
          <span
            key={idx}
            className="shloka-spark absolute rounded-full"
            style={
              {
                left: spark.left,
                top: spark.top,
                width: `${spark.size}px`,
                height: `${spark.size}px`,
                backgroundColor: spark.color,
                boxShadow: `0 0 ${spark.size * 3}px ${spark.color}`,
                "--spark-duration": spark.duration,
                "--spark-delay": spark.delay,
                "--spark-drift": spark.drift,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <p className="font-devanagari whitespace-pre-line text-2xl leading-relaxed tracking-wide text-[var(--foreground)] sm:text-5xl sm:leading-relaxed">
          {devText}
          <NeonCursor />
        </p>

        <p
          className={`font-serif-editorial mt-8 max-w-3xl text-lg capitalize leading-relaxed text-[var(--foreground)] transition-opacity duration-700 sm:text-2xl sm:leading-relaxed ${isFinished ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
        >
          {MEANING_TEXT}
        </p>

        <button
          type="button"
          onClick={dismiss}
          className="font-mono-accent mt-10 cursor-pointer rounded-full border border-[var(--accent)] px-5 py-2 text-sm uppercase tracking-widest text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
        >
          Home Page →
        </button>
      </div>
    </div>
  );
}
