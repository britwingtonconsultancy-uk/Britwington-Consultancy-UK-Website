import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { company } from "@/lib/data/company";
import { services } from "@/lib/data/services";
import { Container, Section } from "@/components/layout/container";
import { PageHero } from "@/components/common/page-hero";
import { ConsultationForm } from "@/components/forms/consultation-form";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { faqCategories } from "@/lib/data/faq";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { ogBase } from "@/lib/seo";
import { keywordsFor } from "@/lib/data/keywords";

export const metadata: Metadata = {
  title: "Contact Us: Call, WhatsApp or Email",
  description:
    "Free NZ allied health registration support and free healthcare recruitment. Call or WhatsApp +44 7760 940401, or email admin@britwington.com.",
  keywords: keywordsFor("/contact"),
  alternates: { canonical: "/contact" },
  openGraph: {
    ...ogBase,
    url: "/contact",
    title: "Contact Britwington Consultancy UK LTD",
    description:
      "Contact us about registration and free recruitment in UK, Irish and New Zealand healthcare.",
  },
};

const CONTACT_DETAILS = [
  {
    icon: Phone,
    label: "Call us",
    value: company.phoneDisplay,
    href: company.phoneHref,
    note: "Call us directly if your question is urgent.",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: company.phoneDisplay,
    href: company.whatsappHref,
    note: "Message us any time. Often the easiest way across time zones.",
  },
  {
    icon: Mail,
    label: "Email",
    value: company.email,
    href: company.emailHref,
    note: "Send your CV or details of an application already in progress.",
  },
  {
    icon: MapPin,
    label: "Registered office",
    value: company.addressSingleLine,
    href: null,
    note: `Registered in England & Wales, company number ${company.registrationNumber}.`,
  },
  {
    icon: Clock,
    label: "Response time",
    value: "Within one working day",
    href: null,
    note: "We work across time zones and reply by phone, WhatsApp or email.",
  },
];

type Props = { searchParams: Promise<{ topic?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { topic } = await searchParams;

  // Only accept a topic that maps to a real service, so a crafted query string
  // can never inject an arbitrary value into the form.
  const validTopic =
    topic && services.some((service) => service.slug === topic) ? topic : "general";

  const contactFaq = faqCategories.find(
    (category) => category.category === "Working with us"
  );

  return (
    <>
      {contactFaq ? (
        <FaqJsonLd id="contact-faq" items={contactFaq.items} />
      ) : null}

      <PageHero
        eyebrow="Contact"
        title="Tell us where you are, and we'll tell you what's realistic"
        description="Contacting us costs nothing and commits you to nothing. Share your profession, your qualification and where you'd like to end up. We'll map the routes genuinely open to you, including any we'd advise against."
        breadcrumbs={[{ label: "Contact", href: "/contact" }]}
      />

      {/* -------------------------------------------------- form + details */}
      <Section spacing="md">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <Reveal>
              <ConsultationForm defaultTopic={validTopic} />
            </Reveal>

            <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
              <Reveal direction="left" delay={0.1}>
                <div className="rounded-3xl border border-border/70 bg-muted/40 p-7 sm:p-8">
                  <h2 className="font-display text-xl tracking-[-0.01em]">
                    Other ways to reach us
                  </h2>

                  {/* A `dl` (and any `div` wrapper inside it) may only contain
                      `dt` and `dd`. The icon is therefore positioned out of the
                      content flow rather than sitting as a sibling element. */}
                  <dl className="mt-7 flex flex-col gap-6">
                    {CONTACT_DETAILS.map((detail) => (
                      <div
                        key={detail.label}
                        className="relative pl-14 [&>dd]:mt-1.5"
                      >
                        <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-600 dark:text-gold-400">
                          <span className="absolute left-0 top-0.5 grid size-10 place-items-center rounded-lg bg-background text-navy-800 ring-1 ring-border dark:text-gold-400">
                            <detail.icon aria-hidden="true" className="size-4" />
                          </span>
                          {detail.label}
                        </dt>

                        <dd>
                          {detail.href ? (
                            <a
                              href={detail.href}
                              {...(detail.href.startsWith("http")
                                ? { target: "_blank", rel: "noopener noreferrer" }
                                : {})}
                              className="text-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-gold-500/50"
                            >
                              {detail.value}
                            </a>
                          ) : (
                            <span className="text-sm font-medium text-foreground">
                              {detail.value}
                            </span>
                          )}

                          <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                            {detail.note}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>

              <Reveal direction="left" delay={0.18}>
                <div className="rounded-3xl border border-gold-500/25 bg-gold-500/[0.06] p-7">
                  <h2 className="font-display text-lg tracking-[-0.01em]">
                    Before you contact any consultancy
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Ask for the company registration number and verify it yourself
                    on the public register. Ask who pays the recruiter and for
                    what. Ask for the employer&apos;s name in writing. These are
                    reasonable questions, and any consultancy worth working with
                    will answer them plainly.
                  </p>
                  <p className="mt-4 text-sm font-medium text-foreground">
                    Ours is {company.registrationNumber}, registered in England
                    and Wales.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------------ FAQ */}
      {contactFaq ? (
        <Section spacing="md" tone="muted">
          <Container width="md">
            <SectionHeading
              eyebrow="Before you write"
              title="What to expect when you get in touch"
              align="center"
            />

            <div className="mt-12">
              <FaqAccordion items={contactFaq.items} idPrefix="contact" />
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
