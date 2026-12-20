import { cookies } from "next/headers";
import type { Lang } from "./i18n";
import { DEFAULT_THEME, isThemeId, type ThemeId } from "./themes";

export const LANG_COOKIE = "lang";
export const THEME_COOKIE = "theme";
export const DEFAULT_LANG: Lang = "en";

export const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

/** Read the site language for the current request (cookie only — usable anywhere). */
export async function getLang(): Promise<Lang> {
  const store = await cookies();
  const v = store.get(LANG_COOKIE)?.value;
  return v === "fa" || v === "en" ? v : DEFAULT_LANG;
}

/** Read the color theme for the current request (cookie only). */
export async function getTheme(): Promise<ThemeId> {
  const store = await cookies();
  const v = store.get(THEME_COOKIE)?.value;
  return isThemeId(v) ? v : DEFAULT_THEME;
}

export function isLang(v: string | undefined | null): v is Lang {
  return v === "fa" || v === "en";
}

export function pick(lang: Lang, en: string, fa: string) {
  return lang === "fa" ? fa : en;
}

/** Persist language + theme cookies (callable inside Route Handlers / Server Actions). */
export async function setPrefsCookies(lang: Lang, theme: ThemeId) {
  const store = await cookies();
  store.set(LANG_COOKIE, lang, { sameSite: "lax", path: "/", maxAge: COOKIE_MAX_AGE });
  store.set(THEME_COOKIE, theme, { sameSite: "lax", path: "/", maxAge: COOKIE_MAX_AGE });
}
