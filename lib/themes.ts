export type ThemeId = "violet" | "emerald" | "rose" | "amber" | "ocean" | "cyan";

export interface ThemePalette {
  id: ThemeId;
  /** CSS color values — see globals.css :root/[data-theme] custom properties */
  swatch: { b500: string; a400: string; b600: string };
}

export const THEMES: ThemePalette[] = [
  { id: "violet", swatch: { b500: "#8b5cf6", a400: "#22d3ee", b600: "#7c3aed" } },
  { id: "emerald", swatch: { b500: "#10b981", a400: "#2dd4bf", b600: "#059669" } },
  { id: "rose", swatch: { b500: "#f43f5e", a400: "#fb923c", b600: "#e11d48" } },
  { id: "amber", swatch: { b500: "#f59e0b", a400: "#f97316", b600: "#d97706" } },
  { id: "ocean", swatch: { b500: "#3b82f6", a400: "#38bdf8", b600: "#2563eb" } },
  { id: "cyan", swatch: { b500: "#06b6d4", a400: "#a3e635", b600: "#0891b2" } },
];

export const DEFAULT_THEME: ThemeId = "violet";

export function isThemeId(v: string | undefined | null): v is ThemeId {
  return !!v && THEMES.some((t) => t.id === v);
}
