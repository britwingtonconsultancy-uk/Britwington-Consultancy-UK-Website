import * as React from "react";

import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { Aurora } from "@/components/common/aurora";
import { Breadcrumbs, type Crumb } from "@/components/common/breadcrumbs";
import { Eyebrow } from "@/components/common/section-heading";
import { Reveal } from "@/components/motion/reveal";

/**
 * Standard interior-page hero: breadcrumbs, eyebrow, H1, lede, then optional
 * actions and an optional aside (used for at-a-glance facts on service pages).
 */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  aside,
  className,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  breadcrumbs: Crumb[];
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative isolate overflow-hidden bg-navy-900 dark:bg-navy-950", className)}>
      <Aurora variant="dark" />

      <Container className="relative pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
        <Breadcrumbs items={breadcrumbs} tone="contrast" className="mb-10" />

        {/* `min-w-0` lets these columns shrink below their min-content width.
            Grid items default to `min-width: auto`, and an aside containing
            truncated or long unbroken text would otherwise widen the single
            mobile column and push the H1 outside the viewport, where the
            section's `overflow-hidden` silently clips it. */}
        <div
          className={cn(
            "grid items-start gap-12",
            aside ? "lg:grid-cols-[1.35fr_1fr] lg:gap-16" : "max-w-3xl"
          )}
        >
          <div className="flex min-w-0 flex-col gap-6">
            {eyebrow ? (
              <Reveal>
                <Eyebrow tone="contrast">{eyebrow}</Eyebrow>
              </Reveal>
            ) : null}

            <Reveal delay={0.05}>
              <h1 className="text-balance font-display text-4xl leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.4rem]">
                {title}
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="max-w-2xl text-base leading-relaxed text-navy-100/80 sm:text-lg">
                {description}
              </p>
            </Reveal>

            {actions ? (
              <Reveal delay={0.16} className="mt-3 flex flex-wrap items-center gap-3">
                {actions}
              </Reveal>
            ) : null}
          </div>

          {aside ? (
            <Reveal direction="left" delay={0.2} className="min-w-0">
              {aside}
            </Reveal>
          ) : null}
        </div>
      </Container>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent"
      />
    </section>
  );
}
