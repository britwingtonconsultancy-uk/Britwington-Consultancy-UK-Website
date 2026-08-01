import * as React from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

export function Eyebrow({
  children,
  className,
  tone = "default",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "contrast";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]",
        tone === "contrast" ? "text-gold-300" : "text-gold-600 dark:text-gold-400",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-px w-6",
          tone === "contrast" ? "bg-gold-300/60" : "bg-gold-500/50"
        )}
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  level = 2,
  className,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "default" | "contrast";
  /** Keeps the visual scale constant while letting pages nest headings correctly. */
  level?: 2 | 3;
  className?: string;
  children?: React.ReactNode;
}) {
  const Tag = level === 2 ? "h2" : "h3";

  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}

      <Tag
        className={cn(
          "text-balance font-display text-3xl leading-[1.12] tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem]",
          tone === "contrast" ? "text-white" : "text-foreground"
        )}
      >
        {title}
      </Tag>

      {description ? (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed sm:text-lg",
            align === "center" && "mx-auto",
            tone === "contrast" ? "text-navy-100/80" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      ) : null}

      {children}
    </Reveal>
  );
}
