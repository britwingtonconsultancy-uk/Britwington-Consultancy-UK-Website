import type { Metadata } from "next";

import { services, serviceCategories } from "@/lib/data/services";
import { Container, Section } from "@/components/layout/container";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeading } from "@/components/common/section-heading";
import { ServiceCard } from "@/components/common/service-card";
import { CtaBand } from "@/components/common/cta-band";
import { CtaLink } from "@/components/common/cta-link";
import { Icon } from "@/components/common/icon";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Healthcare Recruitment & Registration Services",
  description:
    "Free recruitment in the UK, Ireland and New Zealand. Free NZ registration support, plus HCPC, NMC, GMC and CORU registration and visa guidance.",
  keywords: [
    "healthcare recruitment services",
    "nurse registration support",
    "HCPC registration help",
    "NCNZ registration help",
    "New Zealand healthcare registration",
    "free healthcare recruitment agency",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    url: "/services",
    title: "Healthcare Registration, Recruitment & Visa Services",
    description:
      "Every service Britwington Consultancy provides for healthcare professionals moving to the United Kingdom, Ireland or New Zealand.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Everything a move into UK or Irish healthcare requires"
        description="Registration, recruitment and immigration are three separate systems, each gated by the others. We handle all three so nothing in your timeline waits on something it did not need to."
        breadcrumbs={[{ label: "Services", href: "/services" }]}
        actions={
          <>
            <CtaLink href="/contact" variant="gold" withArrow>
              Request a consultation
            </CtaLink>
            <CtaLink href="/process" variant="contrast">
              See how it works
            </CtaLink>
          </>
        }
      />

      {/* -------------------------------------------------- category intro */}
      <Section spacing="md">
        <Container>
          <Stagger className="grid gap-5 lg:grid-cols-3">
            {serviceCategories.map((category) => (
              <StaggerItem
                key={category.id}
                className="flex flex-col rounded-2xl border border-border/70 bg-card p-7"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-navy-900/5 text-navy-800 ring-1 ring-navy-900/10 dark:bg-white/5 dark:text-gold-400 dark:ring-white/10">
                  <Icon name={category.icon} className="size-5" />
                </span>

                <h2 className="mt-5 font-display text-xl tracking-[-0.01em]">
                  {category.label}
                </h2>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
                  {category.tagline}
                </p>
                <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>

                <a
                  href={`#${category.id}`}
                  className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50"
                >
                  Jump to services
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                  >
                    ↓
                  </span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* ----------------------------------------------------- categories */}
      {serviceCategories.map((category, index) => (
        <Section
          key={category.id}
          id={category.id}
          spacing="md"
          tone={index % 2 === 0 ? "muted" : "default"}
          className="scroll-mt-24"
        >
          <Container>
            <SectionHeading
              eyebrow={category.tagline}
              title={category.label}
              description={category.description}
            />

            <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services
                .filter((service) => service.category === category.id)
                .map((service) => (
                  <StaggerItem key={service.slug}>
                    <ServiceCard service={service} />
                  </StaggerItem>
                ))}
            </Stagger>
          </Container>
        </Section>
      ))}

      <CtaBand
        headline="Not sure which service you need?"
        description="That's common, and working it out is part of the help rather than something you need to have resolved beforehand. Describe your situation and we'll tell you where to start."
      />
    </>
  );
}
