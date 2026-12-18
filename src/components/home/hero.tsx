import Link from "next/link";
import { ArrowRight, Check, MessageCircle, Phone } from "lucide-react";

import { company, regulators, trust } from "@/lib/data/company";
import { Container } from "@/components/layout/container";
import { Aurora } from "@/components/common/aurora";
import { CtaLink } from "@/components/common/cta-link";
import { Eyebrow } from "@/components/common/section-heading";
import { Reveal } from "@/components/motion/reveal";

const PROOF_POINTS = [
  "Free recruitment in the UK, Ireland and New Zealand",
  "Free NZ registration for physios, OTs, radiographers, sonographers and lab scientists",
  "Listed on the NHS Employers Ethical Recruiters List",
];

const COUNTRIES = ["New Zealand", "United Kingdom", "Ireland"] as const;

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
              <Eyebrow tone="contrast">United Kingdom · Ireland · New Zealand</Eyebrow>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="text-balance font-display text-4xl leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.85rem]">
                Your healthcare career in the UK, Ireland and New Zealand,{" "}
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
                For nurses, doctors and allied health professionals from the UK,
                Ireland, USA, Canada, South Africa and Australia. Free New Zealand
                registration for in-demand allied health professions, UK and
                Irish registration guidance, and ethical recruitment that never
                costs you a penny.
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
                Contact us
              </CtaLink>

              <CtaLink href="/destinations/new-zealand" variant="contrast" size="lg">
                Work in New Zealand
              </CtaLink>
            </Reveal>

            <Reveal delay={0.27}>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-navy-200">
                <span>Or reach us directly:</span>
                <a
                  href={company.phoneHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-white underline-offset-4 hover:text-gold-400 hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50"
                >
                  <Phone aria-hidden="true" className="size-4 text-gold-400" />
                  Call {company.phoneDisplay}
                </a>
                <a
                  href={company.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-white underline-offset-4 hover:text-gold-400 hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50"
                >
                  <MessageCircle aria-hidden="true" className="size-4 text-gold-400" />
                  WhatsApp
                </a>
              </p>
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

              <div className="mt-6 flex flex-col gap-6">
                {COUNTRIES.map((country) => {
                  const items = regulators.filter((regulator) => regulator.country === country);
                  const featured = country === "New Zealand";

                  return (
                    <div key={country}>
                      <p className="mb-2.5 flex flex-wrap items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold-400">
                        {featured ? "New Zealand · Top 5 allied health" : country}
                        {featured ? (
                          <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[0.6rem] tracking-[0.12em] text-emerald-300 ring-1 ring-emerald-400/25">
                            Free support
                          </span>
                        ) : null}
                      </p>

                      {featured ? (
                        <ul className="grid gap-2 sm:grid-cols-2">
                          {items.map((regulator) => (
                            <li key={regulator.href}>
                              <Link
                                href={regulator.href}
                                title={regulator.name}
                                className="group flex items-center justify-between gap-3 rounded-xl border border-gold-500/25 bg-white/[0.05] px-3.5 py-3 outline-none transition-all duration-300 hover:border-gold-500/50 hover:bg-white/[0.09] focus-visible:ring-3 focus-visible:ring-gold-500/50"
                              >
                                <span className="min-w-0">
                                  <span className="block truncate text-sm font-medium text-white">
                                    {regulator.profession}
                                  </span>
                                  <span className="mt-0.5 block font-display text-xs font-semibold tracking-wide text-gold-400">
                                    {regulator.abbr}
                                  </span>
                                </span>
                                <ArrowRight
                                  aria-hidden="true"
                                  className="size-3.5 shrink-0 text-navy-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-gold-400"
                                />
                              </Link>
                            </li>
                          ))}
                          <li>
                            <Link
                              href="/services/nz-allied-health-registration"
                              className="group flex h-full items-center justify-between gap-3 rounded-xl border border-dashed border-white/15 px-3.5 py-3 text-sm text-navy-200 outline-none transition-all duration-300 hover:border-gold-500/40 hover:text-white focus-visible:ring-3 focus-visible:ring-gold-500/50"
                            >
                              More allied roles
                              <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
                            </Link>
                          </li>
                        </ul>
                      ) : (
                        <ul className="flex flex-wrap gap-2">
                          {items.map((regulator) => (
                            <li key={regulator.href}>
                              <Link
                                href={regulator.href}
                                title={`${regulator.name}: ${regulator.profession}`}
                                className="group inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 outline-none transition-all duration-300 hover:border-gold-500/40 hover:bg-white/[0.08] focus-visible:ring-3 focus-visible:ring-gold-500/50"
                              >
                                <span className="font-display text-sm font-semibold text-white">
                                  {regulator.abbr}
                                </span>
                                <ArrowRight
                                  aria-hidden="true"
                                  className="size-3.5 text-navy-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-gold-400"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="mt-6 border-t border-white/10 pt-5 text-xs leading-relaxed text-navy-300">
                {trust.codeOfPractice}
              </p>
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
