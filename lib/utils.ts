import type { Lang } from "./i18n";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function faNum(n: number | string) {
  return String(n).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

/** Language-aware number formatting: Persian digits for fa, Western digits otherwise. */
export function num(n: number | string, lang: Lang) {
  return lang === "fa" ? faNum(n) : String(n);
}
