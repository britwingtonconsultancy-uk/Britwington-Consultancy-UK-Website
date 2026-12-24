import type { Metadata } from "next";

import { faqCategories, flatFaq } from "@/lib/data/faq";
import { Container, Section } from "@/components/layout/container";
import { PageHero } from "@/components/common/page-hero";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { CtaBand } from "@/components/common/cta-band";
import { CtaLink } from "@/components/common/cta-link";
import { Reveal } from "@/components/motion/reveal";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { ogBase } from "@/lib/seo";
import { keywordsFor } from "@/lib/data/keywords";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers on New Zealand allied health registration, HCPC, NMC, GMC and CORU registration, free healthcare recruitment, and working with us.",
  keywords: keywordsFor("/faq"),
  alternates: { canonical: "/faq" },
  openGraph: {
    ...ogBase,
    url: "/faq",
    title: "Frequently Asked Questions",
    description:
      "Straight answers on registration and free recruitment in UK, Irish and New Zealand healthcare.",
  },
};

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function FaqPage() {
  return (
    <>
      {/* One FAQPage node covering every question on the page. */}
      <FaqJsonLd id="faq-page" items={flatFaq} />

      <PageHero
        eyebrow="FAQ"
        title="Straight answers to the questions that matter"
        description="Including the ones consultancies usually avoid, what we cannot guarantee, what things cost, and how to tell whether any recruiter is legitimate."
        breadcrumbs={[{ label: "FAQ", href: "/faq" }]}
        actions={
          <CtaLink href="/contact" variant="gold" withArrow>
            Ask us something else
          </CtaLink>
        }
      />

      <Section spacing="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            {/* ------------------------------------------- category nav */}
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <nav aria-label="FAQ categories">
                <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-600 dark:text-gold-400">
                  Jump to a topic
                </h2>

                <ul className="mt-5 flex flex-col gap-1">
                  {faqCategories.map((category) => (
                    <li key={category.category}>
                      <a
                        href={`#${slugify(category.category)}`}
                        className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-gold-500/50"
                      >
                        {category.category}
                        <span className="text-xs tabular-nums text-muted-foreground/60">
                          {category.items.length}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 rounded-2xl border border-gold-500/25 bg-gold-500/[0.06] p-6">
                  <h3 className="font-display text-base tracking-[-0.01em]">
                    Question not answered here?
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    Ask us directly. We would rather give you a straight answer
                    than have you guess.
                  </p>
                  <CtaLink
                    href="/contact"
                    variant="primary"
                    size="sm"
                    withArrow
                    className="mt-5 w-full"
                  >
                    Get in touch
                  </CtaLink>
                </div>
              </nav>
            </Reveal>

            {/* --------------------------------------------- categories */}
            <div className="flex flex-col gap-14">
              {faqCategories.map((category) => (
                <section
                  key={category.category}
                  id={slugify(category.category)}
                  className="scroll-mt-28"
                >
                  <Reveal>
                    <h2 className="font-display text-2xl tracking-[-0.015em]">
                      {category.category}
                    </h2>
                  </Reveal>

                  <Reveal delay={0.08} className="mt-6">
                    <FaqAccordion
                      items={category.items}
                      idPrefix={slugify(category.category)}
                    />
                  </Reveal>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand
        headline="Still have a question?"
        description="No question is too basic, and the ones people worry are naive are usually the most important. Ask us."
      />
    </>
  );
}
