import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { company, regulators } from "@/lib/data/company";
import { Container } from "@/components/layout/container";
import { Aurora } from "@/components/common/aurora";
import { CtaLink } from "@/components/common/cta-link";
import { Eyebrow } from "@/components/common/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

const PROOF_POINTS = [
  "Registration, recruitment and visas handled together",
  "Both UK and Ireland routes, compared honestly",
  "Terms in writing before you commit to anything",
];

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 dark:bg-navy-950">
      <Aurora variant="dark" />

      <Container className="relative pb-24 pt-32 sm:pb-28 sm:pt-40 lg:pb-32 lg:pt-44">
        {/* `min-w-0` on both columns is load-bearing. Grid items default to
            `min-width: auto`, so they refuse to shrink below their min-content
            width, and the regulator card contains truncated text whose
            min-content is ~460px. Without this the single mobile column is
            sized to 460px and the headline is clipped by the section's
            `overflow-hidden`. Desktop is unaffected: the columns are wider than
            their content there, so the floor never binds. */}
        <div className="grid items-center gap-16 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          {/* ------------------------------------------------- headline */}
          <div className="flex min-w-0 flex-col gap-7">
            <Reveal>
              <Eyebrow tone="contrast">United Kingdom · Ireland</Eyebrow>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="text-balance font-display text-4xl leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.85rem]">
                Your healthcare career in the UK and Ireland,{" "}
                <span className="relative whitespace-nowrap text-gold-400">
                  guided end to end
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 300 12"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1.5 left-0 h-2.5 w-full text-gold-500/50"
                  >
                    <path
                      d="M2 8C60 3 120 2 180 4C220 5.5 260 7 298 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="max-w-xl text-base leading-relaxed text-navy-100/80 sm:text-lg">
                Professional registration with the HCPC, NMC, GMC and CORU.
                Ethical recruitment across two countries. Visa guidance that
                aligns to your start date. One consultancy, sequenced so nothing
                waits on something it did not need to.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <ul className="flex flex-col gap-3">
                {PROOF_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-navy-100/85">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-500/15 text-gold-400">
                      <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.24} className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CtaLink href="/contact" variant="gold" size="lg" withArrow>
                Request a free consultation
              </CtaLink>

              <CtaLink href="/services" variant="contrast" size="lg">
                Explore our services
              </CtaLink>
            </Reveal>

            <Reveal delay={0.3}>
              <p className="text-xs leading-relaxed text-navy-300">
                {company.legalName} · Registered in England &amp; Wales, company
                number {company.registrationNumber}
              </p>
            </Reveal>
          </div>

          {/* -------------------------------------------- regulator card */}
          <Reveal direction="left" delay={0.2} className="min-w-0">
            <div className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent"
              />

              <h2 className="font-display text-lg tracking-[-0.01em] text-white">
                The regulators we work with
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-200">
                Your profession determines which body assesses you, and that
                shapes everything that follows.
              </p>

              <Stagger as="ul" className="mt-7 flex flex-col gap-2" delayChildren={0.15}>
                {regulators.map((regulator) => (
                  <StaggerItem as="li" key={regulator.abbr}>
                    <Link
                      href={regulator.href}
                      className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 outline-none transition-all duration-300 hover:border-gold-500/35 hover:bg-white/[0.07] focus-visible:ring-3 focus-visible:ring-gold-500/50"
                    >
                      <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-navy-800 font-display text-sm font-semibold text-gold-400 ring-1 ring-white/10">
                        {regulator.abbr}
                      </span>

                      <span className="flex-1 min-w-0">
                        <span className="block truncate text-sm font-medium text-white">
                          {regulator.name}
                        </span>
                        <span className="mt-0.5 block text-xs text-navy-300">
                          {regulator.country}
                        </span>
                      </span>

                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-navy-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-gold-400"
                      />
                    </Link>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </Reveal>
        </div>
      </Container>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent"
      />
    </section>
  );
}
