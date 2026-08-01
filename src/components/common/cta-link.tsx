import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Marketing-scale call to action.
 *
 * The shadcn `Button` is sized for application UI (32–36px). Landing pages need
 * a larger, rounder target, so CTAs use this instead — same focus and disabled
 * semantics, different proportions.
 */
export const ctaVariants = cva(
  "group/cta inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-300 outline-none focus-visible:ring-3 disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary:
          "bg-navy-900 text-white hover:bg-navy-800 hover:shadow-[0_14px_40px_-16px_rgba(10,22,40,0.8)] focus-visible:ring-navy-500/50 dark:bg-gold-500 dark:text-navy-950 dark:hover:bg-gold-400 dark:focus-visible:ring-gold-300/60",
        gold: "bg-gold-500 text-navy-950 hover:bg-gold-400 hover:shadow-[0_12px_36px_-12px_rgba(201,162,39,0.7)] focus-visible:ring-gold-400/60",
        outline:
          "border border-border bg-background text-foreground hover:border-navy-300 hover:bg-muted focus-visible:ring-gold-500/50 dark:hover:border-white/25",
        ghost:
          "text-foreground hover:bg-muted focus-visible:ring-gold-500/50",
        contrast:
          "border border-white/25 text-white hover:bg-white/10 focus-visible:ring-white/40",
      },
      size: {
        sm: "h-10 px-5 text-sm",
        md: "h-12 px-7 text-sm",
        lg: "h-13 px-8 text-[0.95rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export type CtaLinkProps = React.ComponentProps<typeof Link> &
  VariantProps<typeof ctaVariants> & {
    /** Appends an arrow that nudges right on hover. */
    withArrow?: boolean;
  };

export function CtaLink({
  className,
  variant,
  size,
  withArrow = false,
  children,
  ...props
}: CtaLinkProps) {
  return (
    <Link className={cn(ctaVariants({ variant, size, className }))} {...props}>
      {children}
      {withArrow ? (
        <ArrowRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-300 group-hover/cta:translate-x-1"
        />
      ) : null}
    </Link>
  );
}
