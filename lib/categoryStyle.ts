import type { CategoryEntry } from "@/types/content";

const FALLBACK_STYLE = { color: "#7C5CFA", icon: "" };

/** Pure, client-safe lookup of a category's registered color/icon by name. */
export function resolveCategoryStyle(categories: CategoryEntry[], name?: string) {
  if (!name) return FALLBACK_STYLE;
  const match = categories.find((c) => c.name === name);
  return match ? { color: match.color, icon: match.icon } : FALLBACK_STYLE;
}
