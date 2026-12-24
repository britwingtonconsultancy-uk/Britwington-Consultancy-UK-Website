import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { audiences } from "@/lib/data/audiences";
import { Container, Section } from "@/components/layout/container";
import { PageHero } from "@/components/common/page-hero";
import { CtaBand } from "@/components/common/cta-band";
import { CtaLink } from "@/components/common/cta-link";
import { Icon } from "@/components/common/icon";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { ogBase } from "@/lib/seo";
import { keywordsFor } from "@/lib/data/keywords";

export const metadata: Metadata = {
  title: "Who We Help: Nurses, Doctors, AHPs & Students",
  description:
    "Registration support and free recruitment shaped around your profession: allied health professionals, nurses and midwives, doctors and students.",
  keywords: keywordsFor("/who-we-help"),
  alternates: { canonical: "/who-we-help" },
  openGraph: {
    ...ogBase,
    url: "/who-we-help",
    title: "Who We Help: Healthcare Professionals in the UK & Ireland",
    description:
      "Guidance shaped around your profession, because a radiographer and a general practitioner face entirely different routes.",
  },
};

export default function WhoWeHelpPage() {
  return (
    <>
      <PageHero
        eyebrow="Who we help"
        title="Guidance shaped around your profession"
        description="A radiographer and a general practitioner face different regulators, different evidence requirements and different timelines. Advice that treats them the same serves neither of them well."
        breadcrumbs={[{ label: "Who we help", href: "/who-we-help" }]}
        actions={
          <CtaLink href="/contact" variant="gold" withArrow>
            Ask about your profession
          </CtaLink>
        }
      />

      <Section spacing="lg">
        <Container>
          <Stagger className="grid gap-6 lg:grid-cols-2">
            {audiences.map((audience) => (
              <StaggerItem key={audience.slug}>
                <Link
                  href={`/who-we-help/${audience.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-border/70 bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-[0_22px_60px_-28px_rgba(10,22,40,0.45)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50 sm:p-10"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-900/5 text-navy-800 ring-1 ring-navy-900/10 transition-colors duration-300 group-hover:bg-gold-500/12 group-hover:text-gold-600 dark:bg-white/5 dark:text-gold-400 dark:ring-white/10">
                      <Icon name={audience.icon} className="size-5" />
                    </span>

                    <h2 className="font-display text-2xl tracking-[-0.015em]">
                      {audience.title}
                    </h2>
                  </div>

                  <p className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {audience.heroSubheadline}
                  </p>

                  <div className="mt-7 border-t border-border/70 pt-6">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
                      Regulators
                    </p>

                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {audience.regulators.map((regulator) => (
                        <li
                          key={regulator.abbr}
                          className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground"
                        >
                          {regulator.abbr}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium">
                    Explore this pathway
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
        headline="Your profession not listed?"
        description="We work across the healthcare professions regulated by the HCPC, NMC, GMC and CORU. Describe your qualification and we'll tell you which route applies to you."
      />
    </>
  );
}
