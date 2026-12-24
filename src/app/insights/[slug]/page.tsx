import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";

import { company } from "@/lib/data/company";
import {
  insights,
  getInsightBySlug,
  getRelatedInsights,
} from "@/lib/data/insights";
import { formatDate } from "@/lib/utils";
import { Container, Section } from "@/components/layout/container";
import { Aurora } from "@/components/common/aurora";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Eyebrow } from "@/components/common/section-heading";
import { CtaBand } from "@/components/common/cta-band";
import { CtaLink } from "@/components/common/cta-link";
import { Reveal } from "@/components/motion/reveal";
import { ArticleJsonLd } from "@/components/seo/json-ld";
import { ogBase, twitterBase } from "@/lib/seo";
import { keywordsFor } from "@/lib/data/keywords";

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  if (!insight) return { title: "Article not found" };

  const url = `/insights/${insight.slug}`;

  return {
    title: insight.seoTitle,
    description: insight.description,
    keywords: keywordsFor(url),
    alternates: { canonical: url },
    openGraph: {
      ...ogBase,
      type: "article",
      url,
      title: insight.seoTitle,
      description: insight.description,
      publishedTime: insight.publishedAt,
      modifiedTime: insight.updatedAt ?? insight.publishedAt,
      section: insight.category,
      authors: [company.legalName],
    },
    twitter: {
      ...twitterBase,
      title: insight.seoTitle,
      description: insight.description,
    },
  };
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  if (!insight) notFound();

  const related = getRelatedInsights(insight);

  return (
    <>
      <ArticleJsonLd
        headline={insight.title}
        description={insight.description}
        url={`${company.siteUrl}/insights/${insight.slug}`}
        datePublished={insight.publishedAt}
        dateModified={insight.updatedAt}
        section={insight.category}
      />

      {/* --------------------------------------------------------- hero */}
      <header className="relative isolate overflow-hidden bg-navy-900 dark:bg-navy-950">
        <Aurora variant="dark" />

        <Container className="relative pb-16 pt-28 sm:pb-20 sm:pt-32">
          <Breadcrumbs
            items={[
              { label: "Insights", href: "/insights" },
              { label: insight.title, href: `/insights/${insight.slug}` },
            ]}
            tone="contrast"
            className="mb-10"
          />

          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow tone="contrast">{insight.category}</Eyebrow>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="mt-5 text-balance font-display text-3xl leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[3rem]">
                {insight.title}
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-6 text-base leading-relaxed text-navy-100/80 sm:text-lg">
                {insight.excerpt}
              </p>
            </Reveal>

            <Reveal
              delay={0.16}
              className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-navy-300"
            >
              <time dateTime={insight.publishedAt}>
                {formatDate(insight.publishedAt)}
              </time>
              <span aria-hidden="true">·</span>
              <span>{insight.readingMinutes} min read</span>
              <span aria-hidden="true">·</span>
              <span>{company.legalName}</span>
            </Reveal>
          </div>
        </Container>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent"
        />
      </header>

      {/* ------------------------------------------------------ article */}
      <Section spacing="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_16rem] lg:gap-16">
            <article className="max-w-3xl">
              {insight.sections.map((section) => (
                <section
                  key={section.heading}
                  id={slugify(section.heading)}
                  className="scroll-mt-28 border-b border-border/60 py-10 first:pt-0 last:border-b-0"
                >
                  <h2 className="text-balance font-display text-2xl leading-snug tracking-[-0.015em]">
                    {section.heading}
                  </h2>

                  <div className="mt-5 flex flex-col gap-5">
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 40)}
                        className="text-[1.0625rem] leading-[1.75] text-muted-foreground"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {section.list ? (
                    <ul className="mt-6 flex flex-col gap-3.5">
                      {section.list.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-gold-500/15 text-gold-600 dark:text-gold-400">
                            <Check
                              aria-hidden="true"
                              className="size-3"
                              strokeWidth={3}
                            />
                          </span>
                          <span className="text-[1.0625rem] leading-[1.7] text-foreground">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}

              {/* ------------------------------------------- disclaimer */}
              <aside className="mt-10 rounded-2xl border border-border/70 bg-muted/40 p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  This article is general guidance and does not constitute legal
                  or immigration advice. Requirements set by regulators and
                  immigration authorities change over time, always confirm the
                  current position with the relevant body before acting.
                </p>
              </aside>
            </article>

            {/* ------------------------------------------- contents rail */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 flex flex-col gap-8">
                <nav aria-labelledby="toc-heading">
                  <h2
                    id="toc-heading"
                    className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold-600 dark:text-gold-400"
                  >
                    On this page
                  </h2>

                  <ul className="mt-4 flex flex-col gap-2 border-l border-border/70">
                    {insight.sections.map((section) => (
                      <li key={section.heading}>
                        <a
                          href={`#${slugify(section.heading)}`}
                          className="-ml-px block border-l border-transparent py-1 pl-4 text-sm leading-snug text-muted-foreground outline-none transition-colors hover:border-gold-500/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-gold-500/50"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="rounded-2xl border border-gold-500/25 bg-gold-500/[0.06] p-5">
                  <p className="font-display text-sm tracking-[-0.01em]">
                    Have a question about your own route?
                  </p>
                  <CtaLink
                    href="/contact"
                    variant="primary"
                    size="sm"
                    withArrow
                    className="mt-4 w-full"
                  >
                    Ask us
                  </CtaLink>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------ related */}
      {related.length ? (
        <Section spacing="md" tone="muted">
          <Container>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-display text-2xl tracking-[-0.015em]">
                Continue reading
              </h2>

              <Link
                href="/insights"
                className="group inline-flex items-center gap-1.5 text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50"
              >
                All insights
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            <ul className="mt-9 grid gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/insights/${item.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-border/70 bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50"
                  >
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
                      {item.category}
                    </span>
                    <h3 className="mt-3 text-balance font-display text-lg leading-snug tracking-[-0.01em]">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <CtaBand
        headline="Turn this into a plan for your own situation"
        description="General guidance only goes so far. Tell us your profession, your qualification and where you'd like to end up, and we'll map what applies specifically to you."
      />
    </>
  );
}
