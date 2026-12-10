/**
 * Two languages, one static build.
 *
 * Every translated string is rendered in both languages and CSS hides the one
 * that does not match `<html lang>`. The language is picked before first paint
 * by `localeBootstrapScript`: a saved choice wins, otherwise the first Turkish
 * or English entry in the browser's language list, otherwise English.
 * The pages stay fully static and there is no flash of the wrong language.
 */
export const locales = ["en", "tr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_STORAGE_KEY = "lang";

/** A value that exists once per language. */
export type Localized<T = string> = Record<Locale, T>;

export const isLocale = (value: unknown): value is Locale =>
  value === "en" || value === "tr";

export const localeBootstrapScript = `(function(){try{var d=document.documentElement,s=null;try{s=localStorage.getItem("${LOCALE_STORAGE_KEY}")}catch(e){}var l="${defaultLocale}";if(s==="en"||s==="tr"){l=s}else{var a=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""];for(var i=0;i<a.length;i++){var v=String(a[i]).toLowerCase();if(v.indexOf("tr")===0){l="tr";break}if(v.indexOf("en")===0)break}}d.lang=l}catch(e){}})()`;

/** Intl locale tags used for dates and numbers. */
export const intlLocale: Localized = { en: "en-GB", tr: "tr-TR" };

export function formatDate(
  date: string,
  locale: Locale,
  options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" },
) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat(intlLocale[locale], { timeZone: "UTC", ...options }).format(parsed);
}
