import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";

import { legalPages, getLegalPageBySlug } from "@/lib/data/legal";
import { legalNav } from "@/lib/data/company";
import { formatDate } from "@/lib/utils";
import { Container, Section } from "@/components/layout/container";
import { PageHero } from "@/components/common/page-hero";
import { CtaLink } from "@/components/common/cta-link";
import { Reveal } from "@/components/motion/reveal";
import { ogBase } from "@/lib/seo";
import { keywordsFor } from "@/lib/data/keywords";

export function generateStaticParams() {
  return legalPages.map((page) => ({ slug: page.slug }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getLegalPageBySlug(slug);

  if (!page) return { title: "Not found" };

  const url = `/legal/${page.slug}`;

  return {
    title: page.seoTitle,
    description: page.description,
    keywords: keywordsFor(url),
    alternates: { canonical: url },
    openGraph: { ...ogBase, url, title: page.seoTitle, description: page.description },
  };
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params;
  const page = getLegalPageBySlug(slug);

  if (!page) notFound();

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={page.title}
        description={page.intro}
        breadcrumbs={[{ label: page.title, href: `/legal/${page.slug}` }]}
      />

      <Section spacing="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_16rem] lg:gap-16">
            <article className="max-w-3xl">
              <Reveal>
                <p className="text-sm text-muted-foreground">
                  Last updated{" "}
                  <time dateTime={page.lastUpdated}>
                    {formatDate(page.lastUpdated)}
                  </time>
                </p>
              </Reveal>

              {page.sections.map((section) => (
                <section
                  key={section.heading}
                  id={slugify(section.heading)}
                  className="scroll-mt-28 border-b border-border/60 py-9 last:border-b-0"
                >
                  <h2 className="font-display text-xl leading-snug tracking-[-0.015em] sm:text-2xl">
                    {section.heading}
                  </h2>

                  {section.paragraphs?.length ? (
                    <div className="mt-4 flex flex-col gap-4">
                      {section.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph.slice(0, 40)}
                          className="text-[1.0625rem] leading-[1.75] text-muted-foreground"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  ) : null}

                  {section.list?.length ? (
                    <ul className="mt-5 flex flex-col gap-3">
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
            </article>

            {/* ------------------------------------------------ sidebar */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <nav aria-label="Legal pages">
                <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold-600 dark:text-gold-400">
                  Policies
                </h2>

                <ul className="mt-4 flex flex-col gap-1">
                  {legalNav.map((item) => {
                    const isCurrent = item.href === `/legal/${page.slug}`;

                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={isCurrent ? "page" : undefined}
                          className={
                            isCurrent
                              ? "block rounded-lg bg-muted px-3 py-2 text-sm font-medium text-foreground"
                              : "block rounded-lg px-3 py-2 text-sm text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-gold-500/50"
                          }
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-8 rounded-2xl border border-border/70 bg-muted/40 p-5">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Questions about any of these policies? Contact us and
                  we&apos;ll answer directly.
                </p>
                <CtaLink
                  href="/contact"
                  variant="primary"
                  size="sm"
                  withArrow
                  className="mt-4 w-full"
                >
                  Get in touch
                </CtaLink>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
