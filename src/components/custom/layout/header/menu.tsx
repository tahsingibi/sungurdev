"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ViewTransition } from "react";
import { L } from "@/components/custom/localized";
import type { NavigationItem } from "@/types/settings";

const isActive = (item: NavigationItem, pathname: string) =>
  item.path === "/" ? pathname === "/" : pathname.startsWith(item.path);

/**
 * Main menu as a plain row of links: with three destinations it fits on one
 * line even on phones, and the current page stays visible without opening
 * anything.
 *
 * Each link tells the page transition which way to move: a destination to the
 * right of the current one slides in from the right, and vice versa. The
 * underline is one shared element, so it glides between items.
 */
export function Menu({ items }: { items: NavigationItem[] }) {
  const pathname = usePathname();
  const current = items.findIndex((item) => isActive(item, pathname));

  return (
    <nav className="site-menu" aria-label="Main">
      {items.map((item, index) => {
        const active = index === current;
        const direction = current === -1 || index === current ? undefined : index > current ? "nav-forward" : "nav-back";
        return (
          <Link
            href={item.path}
            key={item.id}
            aria-current={active ? "page" : undefined}
            transitionTypes={direction ? [direction] : undefined}
          >
            <L en={item.name} tr={item.tr?.name} />
            {active ? (
              <ViewTransition name="menu-indicator" share="menu-indicator" default="none">
                <span className="site-menu-indicator" aria-hidden="true" />
              </ViewTransition>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
