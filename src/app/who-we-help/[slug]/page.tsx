import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";

import { audiences, getAudienceBySlug } from "@/lib/data/audiences";
import { getServiceBySlug } from "@/lib/data/services";
import { Container, Section } from "@/components/layout/container";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeading } from "@/components/common/section-heading";
import { ProcessTimeline } from "@/components/common/process-timeline";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { ServiceCard } from "@/components/common/service-card";
import { CtaBand } from "@/components/common/cta-band";
import { CtaLink } from "@/components/common/cta-link";
import { Icon } from "@/components/common/icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { ogBase, twitterBase } from "@/lib/seo";
import { keywordsFor } from "@/lib/data/keywords";

export function generateStaticParams() {
  return audiences.map((audience) => ({ slug: audience.slug }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const audience = getAudienceBySlug(slug);

  if (!audience) return { title: "Not found" };

  const url = `/who-we-help/${audience.slug}`;

  return {
    title: audience.seoTitle,
    description: audience.seoDescription,
    keywords: keywordsFor(url),
    alternates: { canonical: url },
    openGraph: {
      ...ogBase,
      type: "article",
      url,
      title: audience.seoTitle,
      description: audience.seoDescription,
    },
    twitter: {
      ...twitterBase,
      title: audience.seoTitle,
      description: audience.seoDescription,
    },
  };
}

export default async function AudiencePage({ params }: Props) {
  const { slug } = await params;
  const audience = getAudienceBySlug(slug);

  if (!audience) notFound();

  const relatedServices = audience.services
    .map(getServiceBySlug)
    .filter((service) => service !== undefined);

  return (
    <>
      <FaqJsonLd id="audience-faq" items={audience.faq} />

      <PageHero
        eyebrow={audience.heroEyebrow}
        title={audience.heroHeadline}
        description={audience.heroSubheadline}
        breadcrumbs={[
          { label: "Who we help", href: "/who-we-help" },
          { label: audience.title, href: `/who-we-help/${audience.slug}` },
        ]}
        actions={
          <>
            <CtaLink href="/contact" variant="gold" withArrow>
              Contact us
            </CtaLink>
            <CtaLink href="#pathway" variant="contrast">
              See your pathway
            </CtaLink>
          </>
        }
        aside={
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm">
            <div className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-800 text-gold-400 ring-1 ring-white/10">
                <Icon name={audience.icon} className="size-5" />
              </span>
              <p className="font-display text-base text-white">{audience.title}</p>
            </div>

            <p className="mt-6 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-400">
              Your regulators
            </p>

            <ul className="mt-3 flex flex-col gap-2">
              {audience.regulators.map((regulator) => (
                <li key={regulator.abbr}>
                  <Link
                    href={regulator.href}
                    className="group flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3 outline-none transition-colors hover:border-gold-500/35 hover:bg-white/[0.07] focus-visible:ring-3 focus-visible:ring-gold-500/50"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-md bg-navy-800 font-display text-xs font-semibold text-gold-400 ring-1 ring-white/10">
                      {regulator.abbr}
                    </span>
                    <span className="flex-1 text-xs leading-snug text-navy-100/85">
                      {regulator.label}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-navy-400 transition-all group-hover:translate-x-0.5 group-hover:text-gold-400"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      {/* -------------------------------------------------------- intro */}
      <Section spacing="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Overview"
                title={`What ${audience.plural} need to know`}
              />

              <Reveal delay={0.08} className="mt-7 flex flex-col gap-5">
                {audience.intro.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-base leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </Reveal>
            </div>

            <Reveal direction="left" delay={0.12}>
              <div className="rounded-2xl border border-gold-500/25 bg-gold-500/[0.06] p-7 lg:sticky lg:top-28">
                <h2 className="font-display text-lg tracking-[-0.01em]">
                  Not sure this is you?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Professions overlap, and the regulator that covers your role is
                  not always obvious, particularly across two countries. If
                  you&apos;re unsure where you fit, describe your qualification
                  and we&apos;ll tell you which route applies.
                </p>

                <CtaLink
                  href="/contact"
                  variant="primary"
                  size="sm"
                  withArrow
                  className="mt-6 w-full"
                >
                  Ask about your profession
                </CtaLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------ pathway */}
      <Section
        id="pathway"
        spacing="lg"
        tone="contrast"
        className="scroll-mt-20 overflow-hidden"
      >
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Your pathway"
                tone="contrast"
                title={`The route for ${audience.plural}`}
                description="Each stage depends on the one before it. This is the order that keeps a timeline moving rather than stalling."
              />

              <Reveal delay={0.15} className="mt-9">
                <CtaLink href="/contact" variant="gold" withArrow>
                  Start with stage one
                </CtaLink>
              </Reveal>
            </div>

            <ProcessTimeline steps={audience.pathway} tone="contrast" />
          </div>
        </Container>
      </Section>

      {/* ----------------------------------------------- considerations */}
      <Section spacing="md">
        <Container>
          <SectionHeading
            eyebrow="Worth knowing"
            title="The things that catch people out"
            description="These are the details that most often add months to a timeline, and all of them are manageable if you know about them early."
          />

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2">
            {audience.considerations.map((item) => (
              <StaggerItem
                key={item.title}
                className="group flex gap-5 rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:border-gold-500/40 hover:shadow-[0_18px_50px_-28px_rgba(10,22,40,0.4)]"
              >
                <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-lg bg-navy-900/5 text-navy-800 ring-1 ring-navy-900/10 transition-colors group-hover:bg-gold-500/12 group-hover:text-gold-600 dark:bg-white/5 dark:text-gold-400 dark:ring-white/10">
                  <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />
                </span>

                <div>
                  <h3 className="font-display text-base leading-snug tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* ----------------------------------------------------- services */}
      <Section spacing="md" tone="muted">
        <Container>
          <SectionHeading
            eyebrow="Relevant services"
            title={`Services for ${audience.plural}`}
            description="The services most commonly needed on this route, in roughly the order they apply."
          />

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((service) => (
              <StaggerItem key={service.slug}>
                <ServiceCard service={service} />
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
                title={`${audience.title}: common questions`}
              />

              <Reveal delay={0.15} className="mt-9">
                <CtaLink href="/faq" variant="outline" withArrow>
                  All frequently asked questions
                </CtaLink>
              </Reveal>
            </div>

            <Reveal direction="left">
              <FaqAccordion items={audience.faq} idPrefix={audience.slug} />
            </Reveal>
          </div>
        </Container>
      </Section>

      <CtaBand
        headline={`Ready to talk through your route?`}
        description={`Tell us about your qualification and where you'd like to work. We'll map what's genuinely open to you as ${audience.plural === "healthcare students" ? "a healthcare student" : `one of the ${audience.plural}`} we work with.`}
      />
    </>
  );
}
