"use client";

import { locales } from "@/lib/i18n";
import { useLocale } from "./use-locale";

export function LanguageSwitch() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="lang-switch" role="group" aria-label={locale === "tr" ? "Dil" : "Language"}>
      {locales.map((item) => (
        <button
          key={item}
          type="button"
          data-lang={item}
          aria-pressed={locale === item}
          onClick={() => setLocale(item)}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
