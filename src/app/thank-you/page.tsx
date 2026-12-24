import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { company } from "@/lib/data/company";
import { getSortedInsights } from "@/lib/data/insights";
import { Container, Section } from "@/components/layout/container";
import { Aurora } from "@/components/common/aurora";
import { CtaLink } from "@/components/common/cta-link";
import { Reveal } from "@/components/motion/reveal";
import { keywordsFor } from "@/lib/data/keywords";

export const metadata: Metadata = {
  title: "Thank You for Your Enquiry",
  description:
    "Your enquiry has reached Britwington Consultancy UK LTD. We aim to respond within one working day.",
  keywords: keywordsFor("/thank-you"),
  alternates: { canonical: "/thank-you" },
  // A conversion confirmation page has no search value and should never be
  // surfaced as an entry point.
  robots: { index: false, follow: true },
};

const NEXT_STEPS = [
  {
    title: "We read it properly",
    description:
      "Your enquiry goes to our team rather than an autoresponder. We look at your profession, your qualification and where you are in the process before replying.",
  },
  {
    title: "We reply with something useful",
    description:
      "Not a brochure. An assessment of the routes genuinely open to you and what the sensible first step is, usually within one working day.",
  },
  {
    title: "You decide what happens next",
    description:
      "No obligation and no follow-up pressure. If our reply is all you needed, that's a good outcome too.",
  },
];

export default function ThankYouPage() {
  const insights = getSortedInsights().slice(0, 3);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-900 dark:bg-navy-950">
        <Aurora variant="dark" />

        <Container className="relative py-32 sm:py-40">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <Reveal>
              <span className="grid size-16 place-items-center rounded-full bg-gold-500/15 text-gold-400 ring-1 ring-gold-500/30">
                <CheckCircle2 aria-hidden="true" className="size-8" />
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-8 text-balance font-display text-4xl leading-[1.1] tracking-[-0.025em] text-white sm:text-5xl">
                Thank you. Your enquiry has reached us
              </h1>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-6 text-base leading-relaxed text-navy-100/80 sm:text-lg">
                We aim to reply within one working day. If your matter is urgent,
                calling or messaging us directly is usually faster.
              </p>
            </Reveal>

            <Reveal delay={0.2} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={company.phoneHref}
                className="inline-flex h-12 items-center justify-center rounded-full bg-gold-500 px-7 text-sm font-semibold text-navy-950 outline-none transition-colors hover:bg-gold-400 focus-visible:ring-3 focus-visible:ring-gold-300/60"
              >
                Call {company.phoneDisplay}
              </a>

              <CtaLink href="/" variant="contrast" size="md">
                Back to homepage
              </CtaLink>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------ next steps */}
      <Section spacing="md">
        <Container width="lg">
          <ol className="grid gap-5 sm:grid-cols-3">
            {NEXT_STEPS.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col rounded-2xl border border-border/70 bg-card p-6"
              >
                <span className="grid size-10 place-items-center rounded-full bg-navy-900/5 font-display text-sm font-semibold text-navy-800 ring-1 ring-navy-900/10 dark:bg-white/5 dark:text-gold-400 dark:ring-white/10">
                  {index + 1}
                </span>
                <h2 className="mt-5 font-display text-base tracking-[-0.01em]">
                  {step.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* -------------------------------------------------- reading rail */}
      <Section spacing="md" tone="muted">
        <Container width="lg">
          <h2 className="font-display text-2xl tracking-[-0.015em]">
            While you wait
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Practical guidance on the decisions that shape an international
            healthcare move.
          </p>

          <ul className="mt-9 grid gap-5 md:grid-cols-3">
            {insights.map((insight) => (
              <li key={insight.slug}>
                <Link
                  href={`/insights/${insight.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50"
                >
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
                    {insight.category}
                  </span>
                  <h3 className="mt-3 text-balance font-display text-base leading-snug tracking-[-0.01em]">
                    {insight.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {insight.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
