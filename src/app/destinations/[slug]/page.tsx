import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";

import { destinations, getDestinationBySlug } from "@/lib/data/destinations";
import { Container, Section } from "@/components/layout/container";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeading } from "@/components/common/section-heading";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { CtaBand } from "@/components/common/cta-band";
import { CtaLink } from "@/components/common/cta-link";
import { Icon } from "@/components/common/icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { ogBase, twitterBase } from "@/lib/seo";
import { keywordsFor } from "@/lib/data/keywords";

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) return { title: "Not found" };

  const url = `/destinations/${destination.slug}`;

  return {
    title: destination.seoTitle,
    description: destination.seoDescription,
    keywords: keywordsFor(url),
    alternates: { canonical: url },
    openGraph: {
      ...ogBase,
      type: "article",
      url,
      title: destination.seoTitle,
      description: destination.seoDescription,
    },
    twitter: {
      ...twitterBase,
      title: destination.seoTitle,
      description: destination.seoDescription,
    },
  };
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) notFound();

  const index = destinations.findIndex((item) => item.slug === destination.slug);
  const other = destinations[(index + 1) % destinations.length];

  return (
    <>
      <FaqJsonLd id="destination-faq" items={destination.faq} />

      <PageHero
        eyebrow={destination.heroEyebrow}
        title={destination.heroHeadline}
        description={destination.heroSubheadline}
        breadcrumbs={[
          { label: "Destinations", href: "/destinations" },
          { label: destination.country, href: `/destinations/${destination.slug}` },
        ]}
        actions={
          <>
            <CtaLink href="/contact" variant="gold" withArrow>
              Contact us
            </CtaLink>
            {other ? (
              <CtaLink href={`/destinations/${other.slug}`} variant="contrast">
                Compare with {other.country}
              </CtaLink>
            ) : null}
          </>
        }
        aside={
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm">
            <div className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-800 text-gold-400 ring-1 ring-white/10">
                <Icon name={destination.icon} className="size-5" />
              </span>
              <p className="font-display text-base text-white">
                {destination.country}
              </p>
            </div>

            <dl className="mt-7 flex flex-col gap-5 border-t border-white/10 pt-6">
              <div>
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-400">
                  Regulators
                </dt>
                <dd className="mt-2 text-sm text-navy-100/85">
                  {destination.regulators.map((r) => r.abbr).join(" · ")}
                </dd>
              </div>

              <div>
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-400">
                  {destination.routesLabel ?? "Routes we cover"}
                </dt>
                <dd className="mt-2 flex flex-col gap-1.5">
                  {destination.visaRoutes.map((route) => (
                    <span key={route.href} className="text-sm text-navy-100/85">
                      {route.title}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        }
      />

      {/* -------------------------------------------------------- intro */}
      <Section spacing="md">
        <Container width="md">
          <SectionHeading
            eyebrow="Overview"
            title={`Healthcare careers in ${destination.country}`}
          />

          <Reveal delay={0.08} className="mt-7 flex flex-col gap-5">
            {destination.intro.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="text-base leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* --------------------------------------------------- regulators */}
      <Section spacing="md" tone="muted">
        <Container>
          <SectionHeading
            eyebrow="Regulation"
            title="Who regulates your profession"
            description="Your regulator determines your evidence requirements, your assessment route and much of your timeline. Establishing which one applies to you comes first."
          />

          <Stagger className="mt-12 grid gap-5 lg:grid-cols-3">
            {destination.regulators.map((regulator) => (
              <StaggerItem key={regulator.href + regulator.name}>
                <Link
                  href={regulator.href}
                  className="group flex h-full flex-col rounded-2xl border border-border/70 bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-[0_18px_50px_-24px_rgba(10,22,40,0.4)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50"
                >
                  <span className="grid size-14 place-items-center rounded-xl bg-navy-900/5 font-display text-base font-semibold text-navy-800 ring-1 ring-navy-900/10 transition-colors duration-300 group-hover:bg-gold-500/12 group-hover:text-gold-600 dark:bg-white/5 dark:text-gold-400 dark:ring-white/10">
                    {regulator.abbr}
                  </span>

                  <h3 className="mt-5 font-display text-lg leading-snug tracking-[-0.01em]">
                    {regulator.name}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {regulator.covers}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                    Registration support
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* -------------------------------------------------- visa routes */}
      <Section spacing="md">
        <Container>
          <SectionHeading
            eyebrow={destination.routesEyebrow ?? "Immigration"}
            title={destination.routesTitle ?? `Routes into ${destination.country}`}
            description={
              destination.routesDescription ??
              "Both work routes are employer-linked, which shapes the order everything else has to happen in."
            }
          />

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2">
            {destination.visaRoutes.map((route) => (
              <StaggerItem key={route.href}>
                <Link
                  href={route.href}
                  className="group flex h-full flex-col rounded-2xl border border-border/70 bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-[0_18px_50px_-24px_rgba(10,22,40,0.4)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50"
                >
                  <h3 className="font-display text-lg leading-snug tracking-[-0.01em]">
                    {route.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {route.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                    {destination.routesLabel ? "Find out more" : "Explore this route"}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>

          {destination.notice ? (
            <Reveal delay={0.1}>
              <p className="mt-8 rounded-2xl border border-gold-500/30 bg-gold-500/[0.06] px-6 py-4 text-sm leading-relaxed text-foreground">
                <span className="font-semibold">Please note: </span>
                {destination.notice}
              </p>
            </Reveal>
          ) : null}
        </Container>
      </Section>

      {/* --------------------------------------------------- highlights */}
      <Section spacing="lg" tone="contrast">
        <Container>
          <SectionHeading
            eyebrow="What stands out"
            tone="contrast"
            title={`Why healthcare professionals choose ${destination.country}`}
          />

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2">
            {destination.highlights.map((highlight) => (
              <StaggerItem
                key={highlight.title}
                className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6"
              >
                <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-lg bg-gold-500/15 text-gold-400">
                  <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />
                </span>

                <div>
                  <h3 className="font-display text-base leading-snug tracking-[-0.01em] text-white">
                    {highlight.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-100/75">
                    {highlight.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* ---------------------------------------------------------- FAQ */}
      <Section spacing="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Questions"
                title={`${destination.country}: common questions`}
              />

              <Reveal delay={0.15} className="mt-9">
                <CtaLink href="/faq" variant="outline" withArrow>
                  All frequently asked questions
                </CtaLink>
              </Reveal>
            </div>

            <Reveal direction="left">
              <FaqAccordion items={destination.faq} idPrefix={destination.slug} />
            </Reveal>
          </div>
        </Container>
      </Section>

      <CtaBand
        headline={`Considering ${destination.country}?`}
        description="Tell us your profession and qualification, and we'll set out how this route would work for you specifically, including how it compares with the alternative."
      />
    </>
  );
}
