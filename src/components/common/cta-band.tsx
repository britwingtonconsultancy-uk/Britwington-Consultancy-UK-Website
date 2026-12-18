import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";

import { cn } from "@/lib/utils";
import { company } from "@/lib/data/company";
import { Container, Section } from "@/components/layout/container";
import { Aurora } from "@/components/common/aurora";
import { Eyebrow } from "@/components/common/section-heading";
import { Reveal } from "@/components/motion/reveal";

/**
 * Closing conversion block. Every substantive page ends with one of these, so
 * there is never a dead end in the journey.
 */
export function CtaBand({
  eyebrow = "Get started",
  headline,
  description,
  primaryLabel = "Contact us",
  primaryHref = "/contact",
  className,
}: {
  eyebrow?: string;
  headline: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  className?: string;
}) {
  return (
    <Section spacing="lg" tone="transparent" className={cn("overflow-hidden", className)}>
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-14 ring-1 ring-inset ring-white/10 sm:px-12 sm:py-20 dark:bg-navy-950">
          <Aurora variant="dark" />

          <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
            <Reveal className="flex flex-col items-center gap-6">
              <Eyebrow tone="contrast">{eyebrow}</Eyebrow>

              <h2 className="text-balance font-display text-3xl leading-[1.12] tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.75rem]">
                {headline}
              </h2>

              <p className="max-w-2xl text-base leading-relaxed text-navy-100/80 sm:text-lg">
                {description}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={primaryHref}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold-500 px-7 text-sm font-semibold text-navy-950 transition-all duration-300 hover:bg-gold-400 hover:shadow-[0_12px_36px_-12px_rgba(201,162,39,0.7)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-300/60"
              >
                {primaryLabel}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <a
                href={company.phoneHref}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/40"
              >
                <Phone aria-hidden="true" className="size-4" />
                Call {company.phoneDisplay}
              </a>

              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/40"
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                WhatsApp
              </a>
            </Reveal>

            <Reveal delay={0.16} className="mt-8">
              <a
                href={company.emailHref}
                className="inline-flex items-center gap-2 rounded text-sm text-navy-200 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/40"
              >
                <Mail aria-hidden="true" className="size-4" />
                {company.email}
              </a>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
