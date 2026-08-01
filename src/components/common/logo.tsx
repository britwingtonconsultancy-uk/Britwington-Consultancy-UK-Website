import Link from "next/link";

import { cn } from "@/lib/utils";
import { company } from "@/lib/data/company";

/**
 * Wordmark + monogram.
 *
 * PLACEHOLDER — this is a typographic mark built from the company name, not a
 * supplied brand asset. Swap in the official logo before launch; see
 * docs/CONTENT-REVIEW.md.
 */
export function Logo({
  className,
  tone = "default",
  showWordmark = true,
}: {
  className?: string;
  tone?: "default" | "contrast";
  showWordmark?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-3 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50",
        className
      )}
      aria-label={`${company.legalName} — home`}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative grid size-10 shrink-0 place-items-center rounded-[0.7rem] font-display text-lg font-semibold transition-transform duration-300 group-hover:-translate-y-0.5",
          tone === "contrast"
            ? "bg-gold-500 text-navy-950"
            : "bg-navy-900 text-gold-400 dark:bg-gold-500 dark:text-navy-950"
        )}
      >
        B
        <span className="absolute inset-0 rounded-[0.7rem] ring-1 ring-inset ring-white/20" />
      </span>

      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-[1.0625rem] font-semibold tracking-[-0.01em]",
              tone === "contrast" ? "text-white" : "text-foreground"
            )}
          >
            Britwington
          </span>
          <span
            className={cn(
              "mt-1 text-[0.6rem] font-medium uppercase tracking-[0.22em]",
              tone === "contrast" ? "text-navy-200" : "text-muted-foreground"
            )}
          >
            Consultancy UK
          </span>
        </span>
      ) : null}
    </Link>
  );
}
