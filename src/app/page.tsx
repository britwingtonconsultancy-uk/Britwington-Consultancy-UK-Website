import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { company } from "@/lib/data/company";
import { listedServices, serviceCategories } from "@/lib/data/services";
import { audiences } from "@/lib/data/audiences";
import { destinations } from "@/lib/data/destinations";
import { getSortedInsights } from "@/lib/data/insights";
import { featuredFaq } from "@/lib/data/faq";
import { valuePillars, journeySteps } from "@/lib/data/site-content";

import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/common/section-heading";
import { ServiceCard } from "@/components/common/service-card";
import { ProcessTimeline } from "@/components/common/process-timeline";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { CtaBand } from "@/components/common/cta-band";
import { CtaLink } from "@/components/common/cta-link";
import { Icon } from "@/components/common/icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { HomeHero } from "@/components/home/hero";
import { ogBase, twitterBase } from "@/lib/seo";
import { keywordsFor } from "@/lib/data/keywords";

const HOME_TITLE = "Free Healthcare Recruitment: UK, Ireland & NZ";
const HOME_DESCRIPTION =
  "Free, ethical recruitment for nurses, doctors and allied health staff in the UK, Ireland and New Zealand, plus free NZ registration support. No candidate fees.";

export const metadata: Metadata = {
  title: { absolute: `${HOME_TITLE} | Britwington Consultancy UK LTD` },
  description: HOME_DESCRIPTION,
  keywords: keywordsFor("/"),
  alternates: { canonical: "/" },
  openGraph: {
    ...ogBase,
    url: company.siteUrl,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  twitter: {
    ...twitterBase,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

const TRUST_STATS = [
  { value: "£0", label: "Recruitment fees for candidates, in every country" },
  { value: "3", label: "Countries: United Kingdom, Ireland and New Zealand" },
  { value: "5", label: "Most in-demand NZ allied health professions, with free registration support" },
  { value: "ERL", label: "Listed on the NHS Employers Ethical Recruiters List" },
];

export default function HomePage() {
  const latestInsights = getSortedInsights().slice(0, 3);

  return (
    <>
      <FaqJsonLd id="home-faq" items={featuredFaq} />

      <HomeHero />

      {/* ------------------------------------------------- trust strip */}
      <section aria-label="Our commitments to candidates" className="relative border-b border-border/70 bg-card">
        <Container>
          <Stagger as="ul" className="grid divide-y divide-border/70 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {TRUST_STATS.map((stat) => (
              <StaggerItem as="li" key={stat.label} className="flex items-center gap-5 px-2 py-7 lg:px-8">
                <span className="font-display text-4xl leading-none tracking-[-0.03em] text-navy-900 dark:text-gold-400">
                  {stat.value}
                </span>
                <span className="text-sm leading-snug text-muted-foreground">{stat.label}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* ------------------------------------------------------ pillars */}
      <Section spacing="lg" tone="muted">
        <Container>
          <SectionHeading
            eyebrow="Why Britwington Consultancy UK LTD"
            title="A consultancy that tells you what it cannot do"
            description="International healthcare recruitment has a reputation problem. Our response is to be specific about how we work, and about what we will never ask of you."
          />

          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {valuePillars.map((pillar) => (
              <StaggerItem
                key={pillar.title}
                className="group relative flex flex-col rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-[0_18px_50px_-24px_rgba(10,22,40,0.4)]"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-navy-900/5 text-navy-800 ring-1 ring-navy-900/10 transition-colors duration-300 group-hover:bg-gold-500/12 group-hover:text-gold-600 dark:bg-white/5 dark:text-gold-400 dark:ring-white/10">
                  <Icon name={pillar.icon} className="size-5" />
                </span>

                <h3 className="mt-5 font-display text-lg leading-snug tracking-[-0.01em]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* ----------------------------------------------------- services */}
      <Section spacing="lg">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="What we do"
              title="Registration and recruitment in three countries"
              description="Free New Zealand registration support for the most in-demand allied health professions, plus UK and Irish registration and free recruitment in all three countries."
              className="lg:max-w-2xl"
            />

            <Reveal delay={0.1}>
              <CtaLink href="/services" variant="outline" withArrow>
                View all services
              </CtaLink>
            </Reveal>
          </div>

          <div className="mt-16 flex flex-col gap-16">
            {serviceCategories.map((category) => (
              <div key={category.id}>
                <Reveal className="flex flex-col gap-3 border-l-2 border-gold-500/40 pl-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                  <div>
                    <h3 className="font-display text-xl tracking-[-0.01em]">
                      {category.label}
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      {category.description}
                    </p>
                  </div>

                  <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
                    {category.tagline}
                  </span>
                </Reveal>

                <Stagger className={`mt-7 grid gap-5 sm:grid-cols-2 ${category.id === "new-zealand" ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
                  {listedServices
                    .filter((service) => service.category === category.id)
                    .map((service) => (
                      <StaggerItem key={service.slug}>
                        <ServiceCard service={service} compact />
                      </StaggerItem>
                    ))}
                </Stagger>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------ journey */}
      <Section spacing="lg" tone="contrast" className="overflow-hidden">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="How it works"
                tone="contrast"
                title="From first message to first shift"
                description="Every stage depends on the one before it. Getting the order right is the difference between a move that takes months and one that takes years."
              />

              <Reveal delay={0.15} className="mt-9">
                <CtaLink href="/process" variant="gold" withArrow>
                  See the full process
                </CtaLink>
              </Reveal>
            </div>

            <ProcessTimeline steps={journeySteps} tone="contrast" />
          </div>
        </Container>
      </Section>

      {/* -------------------------------------------------- who we help */}
      <Section spacing="lg">
        <Container>
          <SectionHeading
            eyebrow="Who we help"
            title="Guidance shaped around your profession"
            description="A radiographer and a general practitioner face entirely different regulators, evidence requirements and timelines. Generic advice serves neither of them well."
          />

          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((audience) => (
              <StaggerItem key={audience.slug}>
                <Link
                  href={`/who-we-help/${audience.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-[0_18px_50px_-24px_rgba(10,22,40,0.4)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50"
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-navy-900/5 text-navy-800 ring-1 ring-navy-900/10 transition-colors duration-300 group-hover:bg-gold-500/12 group-hover:text-gold-600 dark:bg-white/5 dark:text-gold-400 dark:ring-white/10">
                    <Icon name={audience.icon} className="size-5" />
                  </span>

                  <h3 className="mt-5 font-display text-lg leading-snug tracking-[-0.01em]">
                    {audience.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {audience.heroSubheadline.split(".")[0]}.
                  </p>

                  <span className="mt-5 flex flex-wrap gap-1.5">
                    {audience.regulators.map((regulator) => (
                      <span
                        key={regulator.abbr}
                        className="rounded-full bg-muted px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide text-muted-foreground"
                      >
                        {regulator.abbr}
                      </span>
                    ))}
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* ------------------------------------------------- destinations */}
      <Section spacing="lg" tone="muted">
        <Container>
          <SectionHeading
            eyebrow="Destinations"
            title="Three countries, compared honestly"
            description="The UK, Ireland and New Zealand each regulate healthcare differently. We help you choose with the facts in front of you, and recruitment is free wherever you go."
          />

          <Stagger className="mt-14 grid gap-6 lg:grid-cols-3">
            {destinations.map((destination) => (
              <StaggerItem key={destination.slug}>
                <Link
                  href={`/destinations/${destination.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-[0_22px_60px_-28px_rgba(10,22,40,0.45)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50 sm:p-10"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 place-items-center rounded-xl bg-navy-900/5 text-navy-800 ring-1 ring-navy-900/10 transition-colors duration-300 group-hover:bg-gold-500/12 group-hover:text-gold-600 dark:bg-white/5 dark:text-gold-400 dark:ring-white/10">
                      <Icon name={destination.icon} className="size-5" />
                    </span>

                    <h3 className="font-display text-2xl tracking-[-0.015em]">
                      {destination.country}
                    </h3>
                  </div>

                  <p className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {destination.heroSubheadline}
                  </p>

                  <dl className="mt-7 grid gap-4 border-t border-border/70 pt-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <div>
                      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
                        Regulators
                      </dt>
                      <dd className="mt-1.5 text-sm text-foreground">
                        {destination.regulators.map((r) => r.abbr).join(" · ")}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
                        {destination.routesLabel ? "Our support" : "Visa routes"}
                      </dt>
                      <dd className="mt-1.5 text-sm text-foreground">
                        {destination.routesLabel
                          ? "Free"
                          : `${destination.visaRoutes.length} covered`}
                      </dd>
                    </div>
                  </dl>

                  <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium">
                    Explore {destination.country}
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

      {/* ---------------------------------------------------------- FAQ */}
      <Section spacing="lg">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Common questions"
                title="The questions worth asking first"
                description="If you are weighing up whether to work with a consultancy at all, these are the answers that should shape that decision."
              />

              <Reveal delay={0.15} className="mt-9">
                <CtaLink href="/faq" variant="outline" withArrow>
                  Read all questions
                </CtaLink>
              </Reveal>
            </div>

            <Reveal direction="left">
              <FaqAccordion items={featuredFaq} idPrefix="home" />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ----------------------------------------------------- insights */}
      <Section spacing="lg" tone="muted">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Insights"
              title="Practical guidance, written properly"
              description="Detailed articles on the decisions that shape an international healthcare move, written to be useful rather than to rank."
              className="lg:max-w-2xl"
            />

            <Reveal delay={0.1}>
              <CtaLink href="/insights" variant="outline" withArrow>
                Read all insights
              </CtaLink>
            </Reveal>
          </div>

          <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
            {latestInsights.map((insight) => (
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
                      {insight.readingMinutes} min read
                    </span>
                  </div>

                  <h3 className="mt-4 text-balance font-display text-lg leading-snug tracking-[-0.01em]">
                    {insight.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {insight.description}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                    Read article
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

      <CtaBand
        headline="Tell us where you are, and we'll tell you what's realistic"
        description="Contacting us costs nothing and commits you to nothing. Share your profession, your qualification and where you'd like to end up. We'll map the routes genuinely open to you."
      />
    </>
  );
}
