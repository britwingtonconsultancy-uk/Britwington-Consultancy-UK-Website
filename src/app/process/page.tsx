import type { Metadata } from "next";

import { journeySteps } from "@/lib/data/site-content";
import { serviceCategories, listedServices } from "@/lib/data/services";
import { Container, Section } from "@/components/layout/container";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeading } from "@/components/common/section-heading";
import { ProcessTimeline } from "@/components/common/process-timeline";
import { ServiceCard } from "@/components/common/service-card";
import { CtaBand } from "@/components/common/cta-band";
import { CtaLink } from "@/components/common/cta-link";
import { Icon } from "@/components/common/icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ogBase } from "@/lib/seo";
import { keywordsFor } from "@/lib/data/keywords";

export const metadata: Metadata = {
  title: "How It Works: Your Route, Step by Step",
  description:
    "How Britwington Consultancy UK LTD runs registration and free recruitment together, so nothing in your timeline waits on something it did not need to.",
  keywords: keywordsFor("/process"),
  alternates: { canonical: "/process" },
  openGraph: {
    ...ogBase,
    url: "/process",
    title: "How It Works: Registration and Free Recruitment",
    description:
      "The order matters more than any individual application. Here is how the stages fit together.",
  },
};

const SEQUENCING_NOTES = [
  {
    icon: "ShieldCheck",
    title: "Registration usually leads",
    description:
      "Most employers want your registration in place, or demonstrably in progress, before committing to sponsorship. Starting here is almost always right.",
  },
  {
    icon: "Users",
    title: "Recruitment runs alongside, not after",
    description:
      "Treating these as strictly sequential adds months unnecessarily. Conversations with employers can begin well before registration concludes.",
  },
  {
    icon: "BadgeCheck",
    title: "It costs you nothing",
    description:
      "Recruitment is free for candidates in every country, and New Zealand registration support is free too. We are paid by employers, never by you.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="The order matters more than any single application"
        description="Registration and recruitment are separate systems, each gated by the other. Most timelines that run to years rather than months were sequenced wrongly at the start, not executed badly later."
        breadcrumbs={[{ label: "How it works", href: "/process" }]}
        actions={
          <>
            <CtaLink href="/contact" variant="gold" withArrow>
              Contact us
            </CtaLink>
            <CtaLink href="/services" variant="contrast">
              Browse services
            </CtaLink>
          </>
        }
      />

      {/* --------------------------------------------------- sequencing */}
      <Section spacing="md">
        <Container>
          <SectionHeading
            eyebrow="The principle"
            title="Three systems, one sequence"
            description="Understanding how the three interlock is what turns a confusing process into a plan you can actually follow."
          />

          <Stagger className="mt-12 grid gap-5 lg:grid-cols-3">
            {SEQUENCING_NOTES.map((note) => (
              <StaggerItem
                key={note.title}
                className="flex flex-col rounded-2xl border border-border/70 bg-card p-7"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-navy-900/5 text-navy-800 ring-1 ring-navy-900/10 dark:bg-white/5 dark:text-gold-400 dark:ring-white/10">
                  <Icon name={note.icon} className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-lg leading-snug tracking-[-0.01em]">
                  {note.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {note.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* ------------------------------------------------------ journey */}
      <Section spacing="lg" tone="contrast" className="overflow-hidden">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Your journey"
                tone="contrast"
                title="From first message to first shift"
                description="Seven stages. Not every candidate needs all of them, and the emphasis shifts depending on your profession and route, but this is the shape of it."
              />

              <Reveal delay={0.15} className="mt-9">
                <CtaLink href="/contact" variant="gold" withArrow>
                  Begin at stage one
                </CtaLink>
              </Reveal>
            </div>

            <ProcessTimeline steps={journeySteps} tone="contrast" />
          </div>
        </Container>
      </Section>

      {/* ----------------------------------------------------- services */}
      <Section spacing="md">
        <Container>
          <SectionHeading
            eyebrow="What's involved"
            title="The services behind each stage"
            description="Each stage of the journey maps to specific services. Follow whichever is relevant to where you are now."
          />

          <div className="mt-14 flex flex-col gap-14">
            {serviceCategories.map((category) => (
              <div key={category.id}>
                <Reveal className="border-l-2 border-gold-500/40 pl-5">
                  <h3 className="font-display text-xl tracking-[-0.01em]">
                    {category.label}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>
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

      <CtaBand
        headline="Where are you in this right now?"
        description="Whether you're at stage one or stuck at stage four, the useful next step is the same: tell us where you've got to and we'll tell you what's actually blocking you."
      />
    </>
  );
}
