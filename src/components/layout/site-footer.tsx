import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { company, footerNav, legalNav, trust } from "@/lib/data/company";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/common/logo";
import { NewsletterForm } from "@/components/forms/newsletter-form";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const socials = Object.entries(company.social).filter(([, href]) => href);

  return (
    <footer className="relative border-t border-white/10 bg-navy-900 text-navy-100 dark:bg-navy-950">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_2.4fr]">
          {/* -------------------------------------------------- identity */}
          <div className="flex flex-col gap-7">
            <Logo tone="contrast" />

            <p className="max-w-sm text-sm leading-relaxed text-navy-200/80">
              {company.shortDescription}
            </p>

            <p className="inline-flex max-w-sm items-start gap-2.5 rounded-xl border border-gold-500/25 bg-gold-500/[0.06] px-4 py-3 text-xs leading-relaxed text-navy-100">
              <span aria-hidden="true" className="mt-1 size-1.5 shrink-0 rounded-full bg-gold-400" />
              {trust.ethicalList}. We never charge candidates for recruitment.
            </p>

            <address className="flex flex-col gap-3 text-sm not-italic">
              <a
                href={company.phoneHref}
                className="group inline-flex items-center gap-3 rounded text-navy-100 outline-none transition-colors hover:text-white focus-visible:ring-3 focus-visible:ring-gold-500/50"
              >
                <Phone aria-hidden="true" className="size-4 shrink-0 text-gold-400" />
                <span className="underline-offset-4 group-hover:underline">
                  {company.phoneDisplay}
                </span>
              </a>

              <a
                href={company.emailHref}
                className="group inline-flex items-center gap-3 rounded text-navy-100 outline-none transition-colors hover:text-white focus-visible:ring-3 focus-visible:ring-gold-500/50"
              >
                <Mail aria-hidden="true" className="size-4 shrink-0 text-gold-400" />
                <span className="underline-offset-4 group-hover:underline">
                  {company.email}
                </span>
              </a>

              <span className="flex items-start gap-3 text-navy-200/80">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold-400" />
                <span>
                  {company.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </span>
            </address>

            {socials.length ? (
              <ul className="flex gap-2">
                {socials.map(([name, href]) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center rounded-full border border-white/15 px-4 text-xs font-medium capitalize text-navy-100 outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-3 focus-visible:ring-gold-500/50"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* ------------------------------------------------ link groups */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:grid-cols-5">
            {footerNav.map((group) => (
              <nav key={group.heading} aria-label={group.heading}>
                <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-400">
                  {group.heading}
                </h2>

                <ul className="mt-4 flex flex-col gap-2.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="rounded text-sm text-navy-200/80 underline-offset-4 outline-none transition-colors hover:text-white hover:underline focus-visible:ring-3 focus-visible:ring-gold-500/50"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* ---------------------------------------------------- newsletter */}
        <div className="mt-16 grid gap-8 rounded-2xl border border-white/10 bg-white/[0.03] p-7 sm:p-9 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <h2 className="font-display text-xl tracking-[-0.01em] text-white sm:text-2xl">
              Guidance for your move, straight to your inbox
            </h2>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-navy-200/80">
              Occasional updates on registration routes, visa requirements and
              healthcare opportunities across the UK, Ireland and New Zealand. No spam, and you
              can unsubscribe at any time.
            </p>
          </div>

          <NewsletterForm />
        </div>

        {/* -------------------------------------------------------- legal */}
        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-8">
          <p className="max-w-4xl text-xs leading-relaxed text-navy-300">
            {company.legalName} is registered in England and Wales, company
            number {company.registrationNumber}. Registered office:{" "}
            {company.addressSingleLine}. Information on this website is provided
            for general guidance only and does not constitute legal or
            immigration advice. We do not provide New Zealand immigration advice. Registration and visa decisions rest with the
            relevant regulator or immigration authority.
          </p>

          <div className="flex flex-col-reverse gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-navy-300">
              © {year} {company.legalName}. All rights reserved.
            </p>

            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded text-xs text-navy-300 underline-offset-4 outline-none transition-colors hover:text-white hover:underline focus-visible:ring-3 focus-visible:ring-gold-500/50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}
