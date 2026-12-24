import type { Metadata } from "next";

import { company, regulators } from "@/lib/data/company";
import { aboutPrinciples, valuePillars } from "@/lib/data/site-content";
import { Container, Section } from "@/components/layout/container";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeading } from "@/components/common/section-heading";
import { CtaBand } from "@/components/common/cta-band";
import { CtaLink } from "@/components/common/cta-link";
import { Icon } from "@/components/common/icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ogBase } from "@/lib/seo";
import { keywordsFor } from "@/lib/data/keywords";

export const metadata: Metadata = {
  title: "About Britwington Consultancy UK LTD",
  description:
    "London-based, ethical healthcare recruiter listed on the NHS Employers Ethical Recruiters List. Free recruitment across the UK, Ireland and New Zealand.",
  keywords: keywordsFor("/about"),
  alternates: { canonical: "/about" },
  openGraph: {
    ...ogBase,
    url: "/about",
    title: "About Britwington Consultancy UK LTD",
    description:
      "A UK-based healthcare consultancy built around ethical recruitment and honest assessment.",
  },
};

const COMPANY_FACTS = [
  { label: "Legal name", value: company.legalName },
  { label: "Company number", value: company.registrationNumber },
  { label: "Jurisdiction", value: "England & Wales" },
  { label: "Registered office", value: company.addressSingleLine },
  { label: "Countries served", value: new Intl.ListFormat("en-GB", { type: "conjunction" }).format(company.countriesServed) },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A consultancy built around what candidates are not usually told"
        description="Britwington Consultancy UK LTD supports healthcare professionals through professional registration, free ethical recruitment across the UK, Ireland and New Zealand, with free New Zealand registration support for allied health professionals. We are specific about how we work, because in this sector specificity is what trust is actually made of."
        breadcrumbs={[{ label: "About", href: "/about" }]}
        actions={
          <>
            <CtaLink href="/contact" variant="gold" withArrow>
              Talk to us
            </CtaLink>
            <CtaLink href="/legal/ethical-recruitment-policy" variant="contrast">
              Read our ethical policy
            </CtaLink>
          </>
        }
      />

      {/* ---------------------------------------------------- who we are */}
      <Section spacing="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
            <div>
              <SectionHeading eyebrow="Who we are" title="What we do, plainly" />

              <Reveal delay={0.08} className="mt-7 flex flex-col gap-5">
                <p className="text-base leading-relaxed text-muted-foreground">
                  Britwington Consultancy UK LTD is a UK-based consultancy
                  specialising in healthcare recruitment, professional
                  registration support and career assistance for
                  healthcare professionals seeking opportunities in the United
                  Kingdom, Ireland and New Zealand. We are listed on the NHS
                  Employers Ethical Recruiters List, we follow the UK Code of
                  Practice for international recruitment, and we never charge
                  candidates for recruitment.
                </p>

                <p className="text-base leading-relaxed text-muted-foreground">
                  We work with nurses and midwives, doctors and general
                  physicians, allied health professionals and healthcare
                  students. Some come to us at the very beginning, unsure which
                  country or regulator applies to them. Others arrive with an
                  application already stalled and need to know whether it is
                  fixable. Both are good places to start.
                </p>

                <p className="text-base leading-relaxed text-muted-foreground">
                  What connects everything we do is that registration,
                  recruitment and immigration are not separate problems. Each is
                  gated by the others, and the most common cause of a timeline
                  running to years rather than months is that they were handled
                  as though they were independent. We treat them as one sequence.
                </p>
              </Reveal>
            </div>

            {/* ------------------------------------------- company facts */}
            <Reveal direction="left" delay={0.12}>
              <div className="rounded-3xl border border-border/70 bg-muted/40 p-7 lg:sticky lg:top-28 sm:p-8">
                <h2 className="font-display text-lg tracking-[-0.01em]">
                  Company details
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Verify these independently. Any consultancy worth working with
                  expects you to.
                </p>

                <dl className="mt-7 flex flex-col divide-y divide-border/70">
                  {COMPANY_FACTS.map((fact) => (
                    <div key={fact.label} className="flex flex-col gap-1 py-3.5 first:pt-0">
                      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
                        {fact.label}
                      </dt>
                      <dd className="text-sm leading-relaxed text-foreground">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* --------------------------------------------------- principles */}
      <Section spacing="lg" tone="contrast">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            tone="contrast"
            title="Four commitments you can hold us to"
            description="These are not aspirations. They are conditions of how we operate, and you are entitled to challenge us on any of them."
          />

          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2">
            {aboutPrinciples.map((principle, index) => (
              <StaggerItem
                key={principle.title}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-7"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-3xl font-semibold text-gold-500/40 tabular-nums"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-4 font-display text-lg leading-snug tracking-[-0.01em] text-white">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-100/75">
                  {principle.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* ------------------------------------------------------- values */}
      <Section spacing="md">
        <Container>
          <SectionHeading
            eyebrow="What sets us apart"
            title="Why professionals choose to work with us"
          />

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {valuePillars.map((pillar) => (
              <StaggerItem
                key={pillar.title}
                className="group flex flex-col rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40"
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

      {/* --------------------------------------------------- regulators */}
      <Section spacing="md" tone="muted">
        <Container>
          <SectionHeading
            eyebrow="Our scope"
            title="The regulators and countries we cover"
            description="UK, Irish and New Zealand regulators. Working across all three means the choice between them can be made on the facts rather than on which one a consultancy happens to handle."
          />

          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {regulators.map((regulator) => (
              <StaggerItem
                key={regulator.href + regulator.name}
                className="flex flex-col rounded-2xl border border-border/70 bg-card p-6"
              >
                <span className="grid size-14 place-items-center rounded-xl bg-navy-900/5 font-display text-base font-semibold text-navy-800 ring-1 ring-navy-900/10 dark:bg-white/5 dark:text-gold-400 dark:ring-white/10">
                  {regulator.abbr}
                </span>
                <h3 className="mt-5 font-display text-base leading-snug tracking-[-0.01em]">
                  {regulator.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {regulator.profession} · {regulator.country}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <CtaBand
        headline="Ask us the questions you'd ask any consultancy"
        description="Who pays us and for what. What we can and cannot influence. What happens if you change your mind. We'd rather answer those upfront than have you wonder."
      />
    </>
  );
}
