"use client";

import { useCallback, useSyncExternalStore } from "react";
import { defaultLocale, isLocale, LOCALE_STORAGE_KEY, type Locale } from "@/lib/i18n";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  return () => observer.disconnect();
}

const getLocale = (): Locale => {
  const lang = document.documentElement.lang;
  return isLocale(lang) ? lang : defaultLocale;
};

/** The active language, for client components that need it as a value (aria labels, captions). */
export function useLocale() {
  const locale = useSyncExternalStore(subscribe, getLocale, () => defaultLocale);

  const setLocale = useCallback((next: Locale) => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // The switch still works for this visit when storage is unavailable.
    }
    document.documentElement.lang = next;
  }, []);

  return { locale, setLocale };
}
