import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Icon } from "@/components/common/icon";
import type { Service } from "@/lib/types";

const CATEGORY_LABEL: Record<Service["category"], string> = {
  registration: "Registration",
  recruitment: "Recruitment",
  visa: "Visa",
  "new-zealand": "New Zealand",
};

/**
 * Service tile.
 *
 * The whole card is a single link — the arrow and heading are decorative parts
 * of it rather than separate tab stops, which keeps the keyboard path short.
 */
export function ServiceCard({
  service,
  className,
  compact = false,
}: {
  service: Service;
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300",
        "hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-[0_18px_50px_-24px_rgba(10,22,40,0.45)]",
        "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50",
        compact ? "sm:p-6" : "sm:p-7",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="flex items-start justify-between gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-900/5 text-navy-800 ring-1 ring-navy-900/10 transition-colors duration-300 group-hover:bg-gold-500/12 group-hover:text-gold-600 dark:bg-white/5 dark:text-gold-400 dark:ring-white/10">
          <Icon name={service.icon} className="size-5" />
        </span>

        <ArrowUpRight
          aria-hidden="true"
          className="size-5 shrink-0 text-muted-foreground/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-600 dark:group-hover:text-gold-400"
        />
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <span className="flex flex-wrap items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
          {CATEGORY_LABEL[service.category]}
          {service.badge ? (
            <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[0.62rem] tracking-[0.12em] text-emerald-700 ring-1 ring-emerald-600/20 dark:text-emerald-300">
              {service.badge}
            </span>
          ) : null}
        </span>

        <h3 className="mt-2 font-display text-lg leading-snug tracking-[-0.01em] text-foreground">
          {service.navLabel ?? service.title}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
          {service.shortDescription}
        </p>

        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
          Explore this service
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
