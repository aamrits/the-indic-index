export type ThemeMode = "light" | "dark";

const CLOUD_INK_TOKENS = [
  "var(--cloud-ink-0)",
  "var(--cloud-ink-1)",
  "var(--cloud-ink-2)",
  "var(--cloud-ink-3)",
  "var(--cloud-ink-4)",
  "var(--cloud-ink-5)",
  "var(--cloud-ink-6)",
  "var(--cloud-ink-7)",
] as const;

export function getTermColor(label: string): string {
  let hash = 0;
  for (let i = 0; i < label.length; i++) {
    hash = label.charCodeAt(i) + ((hash << 5) - hash);
  }
  return CLOUD_INK_TOKENS[Math.abs(hash) % CLOUD_INK_TOKENS.length];
}

export function scaleFontSize(
  weight: number,
  minWeight: number,
  maxWeight: number,
  minSize = 20,
  maxSize = 74,
): number {
  if (minWeight === maxWeight) return Math.round((minSize + maxSize) / 2);
  const normalized = (weight - minWeight) / (maxWeight - minWeight);
  const curved = Math.pow(normalized, 0.85);
  return Math.round(minSize + curved * (maxSize - minSize));
}

export function scaleFontWeight(
  weight: number,
  minWeight: number,
  maxWeight: number,
): number {
  if (minWeight === maxWeight) return 500;
  const normalized = (weight - minWeight) / (maxWeight - minWeight);
  return normalized > 0.65 ? 600 : normalized > 0.3 ? 500 : 400;
}
