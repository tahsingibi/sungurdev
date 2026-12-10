import type { ElementType, ReactNode } from "react";

/**
 * Renders a value in both languages; CSS shows the one matching `<html lang>`.
 *
 * Each copy carries its own `lang`, so the browser hyphenates and uppercases
 * correctly (Turkish "i" → "İ" in uppercase labels). When there is no Turkish
 * value, or it equals the English one, a single element is rendered.
 */
export function L({
  en,
  tr,
  as: Tag = "span",
  className,
}: {
  en: ReactNode;
  tr?: ReactNode;
  as?: ElementType;
  className?: string;
}) {
  if (tr === undefined || tr === null || tr === en) {
    return <Tag className={className}>{en}</Tag>;
  }

  return (
    <>
      <Tag className={className} data-locale="en" lang="en">
        {en}
      </Tag>
      <Tag className={className} data-locale="tr" lang="tr">
        {tr}
      </Tag>
    </>
  );
}
