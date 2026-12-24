import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";

import { company } from "@/lib/data/company";
import {
  services,
  getServiceBySlug,
  getRelatedServices,
  getServiceRegion,
} from "@/lib/data/services";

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
import { FaqJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { ogBase, twitterBase } from "@/lib/seo";
import { keywordsFor } from "@/lib/data/keywords";

/** Every service is known at build time, so all 12 pages are statically generated. */
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) return { title: "Service not found" };

  const url = `/services/${service.slug}`;

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: keywordsFor(url),
    alternates: { canonical: url },
    openGraph: {
      ...ogBase,
      type: "article",
      url,
      title: service.seoTitle,
      description: service.seoDescription,
    },
    twitter: {
      ...twitterBase,
      title: service.seoTitle,
      description: service.seoDescription,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  const related = getRelatedServices(service);
  const region = getServiceRegion(service);

  return (
    <>
      <ServiceJsonLd
        name={service.title}
        description={service.seoDescription}
        url={`${company.siteUrl}/services/${service.slug}`}
        serviceType={service.title}
        areaServed={
          region === "United Kingdom & Ireland"
            ? ["United Kingdom", "Ireland"]
            : [region]
        }
      />
      <FaqJsonLd id="service-faq" items={service.faq} />

      <PageHero
        eyebrow={service.heroEyebrow}
        title={service.heroHeadline}
        description={service.heroSubheadline}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title, href: `/services/${service.slug}` },
        ]}
        actions={
          <>
            <CtaLink
              href={`/contact?topic=${service.slug}`}
              variant="gold"
              withArrow
            >
              Contact us
            </CtaLink>
            <CtaLink href="#process" variant="contrast">
              See the process
            </CtaLink>
          </>
        }
        aside={
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm">
            <div className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-800 text-gold-400 ring-1 ring-white/10">
                <Icon name={service.icon} className="size-5" />
              </span>
              <div>
                <p className="font-display text-base text-white">{service.title}</p>
                <p className="mt-0.5 text-xs text-navy-300">{region}</p>
              </div>
            </div>

            <dl className="mt-7 flex flex-col gap-5 border-t border-white/10 pt-6">
              <div>
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-400">
                  What this covers
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-navy-100/80">
                  {service.shortDescription}
                </dd>
              </div>

              <div>
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-400">
                  Stages
                </dt>
                <dd className="mt-2 text-sm text-navy-100/80">
                  {service.process.length} stages, sequenced with your other
                  applications
                </dd>
              </div>
            </dl>
          </div>
        }
      />

      {/* ----------------------------------------------------- overview */}
      <Section spacing="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Overview"
                title={service.overviewHeading}
              />

              <Reveal delay={0.08} className="mt-7 flex flex-col gap-5">
                {service.overview.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-base leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </Reveal>
            </div>

            {/* ------------------------------------------- requirements */}
            <Reveal direction="left" delay={0.12}>
              <div className="rounded-2xl border border-border/70 bg-muted/40 p-7 lg:sticky lg:top-28">
                <h2 className="font-display text-lg tracking-[-0.01em]">
                  What you&apos;ll need
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Have these ready and the process moves considerably faster.
                </p>

                <ul className="mt-6 flex flex-col gap-3.5">
                  {service.requirements.map((requirement) => (
                    <li key={requirement} className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-500/15 text-gold-600 dark:text-gold-400">
                        <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                      </span>
                      <span className="text-sm leading-relaxed text-foreground">
                        {requirement}
                      </span>
                    </li>
                  ))}
                </ul>

                <CtaLink
                  href={`/contact?topic=${service.slug}`}
                  variant="primary"
                  size="sm"
                  withArrow
                  className="mt-7 w-full"
                >
                  Check your eligibility
                </CtaLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ----------------------------------------------------- benefits */}
      <Section spacing="md" tone="muted">
        <Container>
          <SectionHeading
            eyebrow="How we help"
            title={`What working with us on ${service.title.toLowerCase()} looks like`}
          />

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2">
            {service.benefits.map((benefit) => (
              <StaggerItem
                key={benefit.title}
                className="group flex gap-5 rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:border-gold-500/40 hover:shadow-[0_18px_50px_-28px_rgba(10,22,40,0.4)]"
              >
                <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-lg bg-navy-900/5 text-navy-800 ring-1 ring-navy-900/10 transition-colors duration-300 group-hover:bg-gold-500/12 group-hover:text-gold-600 dark:bg-white/5 dark:text-gold-400 dark:ring-white/10">
                  <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />
                </span>

                <div>
                  <h3 className="font-display text-base leading-snug tracking-[-0.01em]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* ------------------------------------------------------ process */}
      <Section
        id="process"
        spacing="lg"
        tone="contrast"
        className="scroll-mt-20 overflow-hidden"
      >
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="The process"
                tone="contrast"
                title="Every stage, in the order it needs to happen"
                description="Each step depends on the one before it. Knowing the sequence in advance is what keeps an application from stalling."
              />

              <Reveal delay={0.15} className="mt-9">
                <CtaLink
                  href={`/contact?topic=${service.slug}`}
                  variant="gold"
                  withArrow
                >
                  Start with stage one
                </CtaLink>
              </Reveal>
            </div>

            <ProcessTimeline steps={service.process} tone="contrast" />
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------- FAQ */}
      <Section spacing="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Questions"
                title={`${service.title}: common questions`}
                description="If your question isn't answered here, ask us directly. We'd rather give you a straight answer than have you guess."
              />

              <Reveal delay={0.15} className="mt-9">
                <CtaLink href="/faq" variant="outline" withArrow>
                  All frequently asked questions
                </CtaLink>
              </Reveal>
            </div>

            <Reveal direction="left">
              <FaqAccordion items={service.faq} idPrefix={service.slug} />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------ related */}
      <Section spacing="md" tone="muted">
        <Container>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Related services"
              title="What usually comes next"
              description="These services connect directly to this one. Most journeys involve more than a single stage."
              className="sm:max-w-2xl"
            />

            <Reveal delay={0.1}>
              <Link
                href="/services"
                className="group inline-flex items-center gap-1.5 text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50"
              >
                All services
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          </div>

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <StaggerItem key={item.slug}>
                <ServiceCard service={item} />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <CtaBand
        headline={service.ctaHeadline}
        description={service.ctaSubheadline}
        primaryHref={`/contact?topic=${service.slug}`}
      />
    </>
  );
}
