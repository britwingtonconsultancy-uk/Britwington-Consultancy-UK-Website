"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import type { NavGroup } from "@/lib/data/company";

/**
 * The animated desktop nav panel.
 *
 * Split into its own module so `site-header.tsx` does not import Framer Motion
 * directly — the header is in the root layout, so anything it imports lands in
 * the shared bundle for every page. This file is loaded via `next/dynamic`, so
 * Framer Motion only arrives when a menu is actually opened.
 */
export default function MegaPanel({
  item,
  panelId,
  onMouseEnter,
  onMouseLeave,
}: {
  item: NavGroup;
  panelId: string;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  const reduced = useReducedMotion();

  const columns =
    item.columns ??
    (item.children ? [{ heading: item.label, items: item.children }] : []);

  return (
    <motion.div
      id={panelId}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="absolute left-0 right-0 top-[calc(100%+0.5rem)] hidden lg:block"
    >
      <div className="overflow-hidden rounded-2xl border border-border/70 bg-popover/95 shadow-[0_28px_70px_-30px_rgba(10,22,40,0.5)] backdrop-blur-xl">
        <div
          className={cn(
            "grid gap-8 p-7",
            columns.length > 3 ? "lg:grid-cols-[0.8fr_3.4fr]" : "lg:grid-cols-[1fr_2.6fr]"
          )}
        >
          <div className="flex flex-col justify-between gap-6 rounded-xl bg-muted/50 p-6">
            <div>
              <p className="font-display text-lg tracking-[-0.01em] text-foreground">
                {item.label}
              </p>
              {item.description ? (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              ) : null}
            </div>

            <Link
              href={item.href}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-gold-500/50"
            >
              View all
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>

          <div
            className={cn(
              "grid gap-x-6 gap-y-1",
              columns.length > 3
                ? "sm:grid-cols-4"
                : columns.length > 1
                  ? "sm:grid-cols-3"
                  : "sm:grid-cols-2"
            )}
          >
            {columns.map((column) => (
              <div key={column.heading} className="flex flex-col">
                {columns.length > 1 ? (
                  <p className="mb-2 px-3 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
                    {column.heading}
                  </p>
                ) : null}

                <ul className={cn(columns.length > 1 ? "" : "sm:contents")}>
                  {column.items.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className="group block rounded-lg px-3 py-2.5 transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-gold-500/50"
                      >
                        <span className="block text-sm font-medium text-foreground">
                          {child.label}
                        </span>
                        {child.description ? (
                          <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                            {child.description}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
