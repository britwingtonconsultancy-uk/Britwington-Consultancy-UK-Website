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
  title: "UK vs Ireland vs New Zealand Healthcare Jobs",
  description:
    "Compare healthcare careers in the UK, Ireland and New Zealand: regulators, registration routes and support. Free recruitment for candidates.",
  keywords: [
    "UK vs New Zealand nursing",
    "UK vs Ireland healthcare jobs",
    "best country for nurses to work abroad",
    "move abroad as a nurse",
    "healthcare jobs abroad for UK professionals",
    "New Zealand vs Ireland physiotherapy",
  ],
  alternates: { canonical: "/destinations" },
  openGraph: {
    url: "/destinations",
    title: "UK vs Ireland vs New Zealand for Healthcare Professionals",
    description:
      "Three countries, three regulatory systems, compared honestly. Free recruitment for candidates.",
  },
};

const COMPARISON: { label: string; values: [string, string, string] }[] = [
  {
    label: "Regulators",
    values: ["HCPC · NMC · GMC", "NMBI · CORU", "NCNZ · MCNZ · allied health boards"],
  },
  {
    label: "Recruitment",
    values: ["Free for candidates", "Free for candidates", "Free for candidates"],
  },
  {
    label: "Registration support",
    values: ["Full guidance", "Full guidance", "Free"],
  },
  {
    label: "Interview preparation",
    values: ["If shortlisted", "If shortlisted", "If shortlisted"],
  },
  {
    label: "Visa guidance from us",
    values: [
      "Health & Care Worker and Student routes",
      "Critical Skills Permit and Student routes",
      "Not provided: registration and recruitment only",
    ],
  },
];

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="Three countries, compared honestly"
        description="The UK, Ireland and New Zealand each regulate healthcare differently. For some professions one country is clearly faster; for others the decision comes down to where you'd rather build a life. Either way, recruitment is free for candidates."
        breadcrumbs={[{ label: "Destinations", href: "/destinations" }]}
        actions={
          <CtaLink href="/contact" variant="gold" withArrow>
            Compare routes for my profession
          </CtaLink>
        }
      />

      <Section spacing="lg">
        <Container>
          <Stagger className="grid gap-6 lg:grid-cols-3">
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
                              ({regulator.name})
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
                        {destination.routesLabel ?? "Visa routes"}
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

      {/* -------------------------------------------------- comparison */}
      <Section spacing="lg" tone="muted">
        <Container>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-600 dark:text-gold-400">
              At a glance
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl tracking-[-0.02em] sm:text-4xl">
              UK vs Ireland vs New Zealand
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              What we provide in each country, side by side.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-border/70 bg-card">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">
                Comparison of Britwington support in the UK, Ireland and New Zealand
              </caption>
              <thead>
                <tr className="border-b border-border/70 bg-navy-900 text-white dark:bg-navy-950">
                  <th scope="col" className="px-6 py-4 font-medium text-navy-200">
                    &nbsp;
                  </th>
                  {destinations.map((destination) => (
                    <th
                      key={destination.slug}
                      scope="col"
                      className="px-6 py-4 font-display text-base font-normal"
                    >
                      {destination.country}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.label} className="border-b border-border/60 last:border-0">
                    <th
                      scope="row"
                      className="px-6 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-gold-600 dark:text-gold-400"
                    >
                      {row.label}
                    </th>
                    {row.values.map((value, i) => (
                      <td key={i} className="px-6 py-4 text-foreground">
                        {value.startsWith("Free") ? (
                          <span className="inline-flex items-center rounded-full bg-emerald-500/12 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/20 dark:text-emerald-300">
                            {value}
                          </span>
                        ) : (
                          value
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <CtaBand
        headline="Still weighing up your options?"
        description="The right answer depends on your profession, where you trained and how each regulator treats your qualification. Tell us those three things and we'll give you a straight comparison."
      />
    </>
  );
}
