import * as React from "react";

import { cn } from "@/lib/utils";

const WIDTHS = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-none",
} as const;

export function Container({
  children,
  className,
  width = "xl",
  ...props
}: React.ComponentProps<"div"> & { width?: keyof typeof WIDTHS }) {
  return (
    <div
      className={cn("mx-auto w-full px-5 sm:px-8 lg:px-10", WIDTHS[width], className)}
      {...props}
    >
      {children}
    </div>
  );
}

const SPACING = {
  none: "",
  sm: "py-14 sm:py-16",
  md: "py-20 sm:py-24",
  lg: "py-24 sm:py-32",
  xl: "py-28 sm:py-40",
} as const;

const TONES = {
  default: "bg-background",
  muted: "bg-muted/40",
  /** Deep navy panel — used sparingly to punctuate a long page. */
  contrast: "bg-navy-900 text-navy-50 dark:bg-navy-950",
  transparent: "",
} as const;

export function Section({
  children,
  className,
  spacing = "lg",
  tone = "default",
  as = "section",
  ...props
}: React.ComponentProps<"section"> & {
  spacing?: keyof typeof SPACING;
  tone?: keyof typeof TONES;
  as?: "section" | "div" | "article" | "aside";
}) {
  // Cast because the tag is chosen at runtime; the `as` union constrains callers.
  const Component = as as React.ElementType;

  return (
    <Component
      className={cn("relative", SPACING[spacing], TONES[tone], className)}
      {...props}
    >
      {children}
    </Component>
  );
}
