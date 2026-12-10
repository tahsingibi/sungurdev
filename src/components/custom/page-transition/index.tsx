import { ViewTransition, type ReactNode } from "react";

/**
 * sungur.dev's page transition: "develop".
 *
 * The old page leaves like ink lifting off paper; the new one develops like a
 * print in a darkroom tray: over-exposed and soft first, then contrast and
 * focus settle in. Menu navigations add direction (see header/menu.tsx).
 *
 * It rides on the browser's View Transitions API through React, so it never
 * delays navigation: unsupported browsers simply swap the page. Styles live
 * in app/portfolio.css. This wraps each page, not the layout: layouts persist
 * across navigations, so enter/exit would never fire there.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter={{ "nav-forward": "develop-forward", "nav-back": "develop-back", default: "develop" }}
      exit={{ "nav-forward": "ink-forward", "nav-back": "ink-back", default: "ink" }}
      default="none"
    >
      <div className="page-transition">{children}</div>
    </ViewTransition>
  );
}

/** A post title that morphs between the lists and the article header. */
export function PostTitleTransition({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <ViewTransition name={`post-title-${slug}`} share="post-title" default="none">
      {children}
    </ViewTransition>
  );
}
