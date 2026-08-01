import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { destinations } from "@/lib/data/destinations";
import { Container, Section } from "@/components/layout/container";
import { PageHero } from "@/components/common/page-hero";
import { CtaBand } from "@/components/common/cta-band";
import { CtaLink } from "@/components/common/cta-link";
import { Icon } from "@/components/common/icon";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Destinations — UK & Ireland Healthcare Careers",
  description:
    "Compare healthcare careers in the United Kingdom and Ireland: regulators, registration routes, visa options and what actually differs between the two systems.",
  alternates: { canonical: "/destinations" },
  openGraph: {
    url: "/destinations",
    title: "UK vs Ireland for Healthcare Professionals",
    description:
      "Two countries, two regulatory systems, two immigration routes — compared honestly.",
  },
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="Two countries, compared honestly"
        description="For some professions one country is clearly faster. For others the practical difference is small and the decision comes down to where you'd rather build a life. Either way, the choice should be made with the facts in front of you."
        breadcrumbs={[{ label: "Destinations", href: "/destinations" }]}
        actions={
          <CtaLink href="/contact" variant="gold" withArrow>
            Compare routes for my profession
          </CtaLink>
        }
      />

      <Section spacing="lg">
        <Container>
          <Stagger className="grid gap-6 lg:grid-cols-2">
            {destinations.map((destination) => (
              <StaggerItem key={destination.slug}>
                <Link
                  href={`/destinations/${destination.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-border/70 bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-[0_22px_60px_-28px_rgba(10,22,40,0.45)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50 sm:p-10"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-900/5 text-navy-800 ring-1 ring-navy-900/10 transition-colors duration-300 group-hover:bg-gold-500/12 group-hover:text-gold-600 dark:bg-white/5 dark:text-gold-400 dark:ring-white/10">
                      <Icon name={destination.icon} className="size-5" />
                    </span>

                    <h2 className="font-display text-2xl tracking-[-0.015em]">
                      {destination.country}
                    </h2>
                  </div>

                  <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {destination.heroSubheadline}
                  </p>

                  <div className="mt-7 flex flex-1 flex-col gap-6 border-t border-border/70 pt-6">
                    <div>
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
                        Regulators
                      </p>
                      <ul className="mt-2.5 flex flex-col gap-1.5">
                        {destination.regulators.map((regulator) => (
                          <li key={regulator.abbr} className="text-sm text-foreground">
                            <span className="font-semibold">{regulator.abbr}</span>{" "}
                            <span className="text-muted-foreground">
                              — {regulator.name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
                        Visa routes
                      </p>
                      <ul className="mt-2.5 flex flex-col gap-1.5">
                        {destination.visaRoutes.map((route) => (
                          <li key={route.href} className="text-sm text-muted-foreground">
                            {route.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium">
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

      <CtaBand
        headline="Still weighing up the two?"
        description="The right answer depends on your profession, where you trained and how each regulator treats your qualification. Tell us those three things and we'll give you a straight comparison."
      />
    </>
  );
}
