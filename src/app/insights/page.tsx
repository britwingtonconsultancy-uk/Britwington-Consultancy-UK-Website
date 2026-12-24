import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getSortedInsights } from "@/lib/data/insights";
import { Container, Section } from "@/components/layout/container";
import { PageHero } from "@/components/common/page-hero";
import { CtaBand } from "@/components/common/cta-band";
import { CtaLink } from "@/components/common/cta-link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { formatDate } from "@/lib/utils";
import { ogBase } from "@/lib/seo";
import { keywordsFor } from "@/lib/data/keywords";

export const metadata: Metadata = {
  title: "Insights for Healthcare Professionals",
  description:
    "Practical articles on registration, ethical recruitment and careers for healthcare professionals moving to the UK, Ireland and New Zealand.",
  keywords: keywordsFor("/insights"),
  alternates: { canonical: "/insights" },
  openGraph: {
    ...ogBase,
    url: "/insights",
    title: "Insights",
    description:
      "Practical guidance on the decisions that shape an international healthcare move.",
  },
};

export default function InsightsPage() {
  const posts = getSortedInsights();
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Practical guidance, written properly"
        description="Detailed articles on the decisions that shape an international healthcare move, written to be genuinely useful rather than to rank for something."
        breadcrumbs={[{ label: "Insights", href: "/insights" }]}
        actions={
          <CtaLink href="/contact" variant="gold" withArrow>
            Ask us your question
          </CtaLink>
        }
      />

      {/* ----------------------------------------------------- featured */}
      {featured ? (
        <Section spacing="md">
          <Container>
            <Reveal>
              <Link
                href={`/insights/${featured.slug}`}
                className="group grid gap-8 rounded-3xl border border-border/70 bg-card p-8 transition-all duration-300 hover:border-gold-500/40 hover:shadow-[0_22px_60px_-28px_rgba(10,22,40,0.45)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-14"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.14em]">
                    <span className="rounded-full bg-gold-500/12 px-3 py-1 text-gold-700 dark:text-gold-400">
                      Latest
                    </span>
                    <span className="text-gold-600 dark:text-gold-400">
                      {featured.category}
                    </span>
                    <span aria-hidden="true" className="text-muted-foreground/40">
                      ·
                    </span>
                    <span className="text-muted-foreground">
                      {featured.readingMinutes} min read
                    </span>
                  </div>

                  <h2 className="mt-5 text-balance font-display text-2xl leading-snug tracking-[-0.015em] sm:text-3xl">
                    {featured.title}
                  </h2>

                  <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {featured.excerpt}
                  </p>

                  <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium">
                    Read article
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>

                <div className="flex flex-col gap-4 rounded-2xl bg-muted/50 p-7">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
                    In this article
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {featured.sections.slice(0, 5).map((section) => (
                      <li
                        key={section.heading}
                        className="text-sm leading-snug text-muted-foreground"
                      >
                        {section.heading}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-1 text-xs text-muted-foreground/70">
                    Published {formatDate(featured.publishedAt)}
                  </p>
                </div>
              </Link>
            </Reveal>
          </Container>
        </Section>
      ) : null}

      {/* --------------------------------------------------------- grid */}
      {rest.length ? (
        <Section spacing="md" tone="muted">
          <Container>
            <h2 className="font-display text-2xl tracking-[-0.015em]">
              More insights
            </h2>

            <Stagger className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((insight) => (
                <StaggerItem key={insight.slug}>
                  <Link
                    href={`/insights/${insight.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-border/70 bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-[0_18px_50px_-24px_rgba(10,22,40,0.4)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50"
                  >
                    <div className="flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.14em]">
                      <span className="text-gold-600 dark:text-gold-400">
                        {insight.category}
                      </span>
                      <span aria-hidden="true" className="text-muted-foreground/40">
                        ·
                      </span>
                      <span className="text-muted-foreground">
                        {insight.readingMinutes} min
                      </span>
                    </div>

                    <h3 className="mt-4 text-balance font-display text-lg leading-snug tracking-[-0.01em]">
                      {insight.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {insight.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
                      <time
                        dateTime={insight.publishedAt}
                        className="text-xs text-muted-foreground"
                      >
                        {formatDate(insight.publishedAt)}
                      </time>

                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 text-muted-foreground/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold-600 dark:group-hover:text-gold-400"
                      />
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </Container>
        </Section>
      ) : null}

      <CtaBand
        headline="Have a question these articles don't cover?"
        description="These pieces answer the questions we're asked most often. If yours isn't here, ask us directly. The answer may well become the next article."
      />
    </>
  );
}
