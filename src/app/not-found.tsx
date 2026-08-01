import type { Metadata } from "next";
import Link from "next/link";

import { primaryNav } from "@/lib/data/company";
import { Container } from "@/components/layout/container";
import { Aurora } from "@/components/common/aurora";
import { CtaLink } from "@/components/common/cta-link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you were looking for could not be found. Browse our services, destinations or contact us directly.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden bg-navy-900 dark:bg-navy-950">
      <Aurora variant="dark" />

      <Container className="relative py-28">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span
            aria-hidden="true"
            className="font-display text-7xl font-semibold text-gold-500/30 tabular-nums sm:text-8xl"
          >
            404
          </span>

          <h1 className="mt-6 text-balance font-display text-3xl leading-tight tracking-[-0.025em] text-white sm:text-4xl">
            We couldn&apos;t find that page
          </h1>

          <p className="mt-5 text-base leading-relaxed text-navy-100/80">
            The link may be out of date, or the page may have moved. Everything
            below is a good place to pick up from.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/" variant="gold" withArrow>
              Back to homepage
            </CtaLink>
            <CtaLink href="/contact" variant="contrast">
              Contact us
            </CtaLink>
          </div>

          <nav aria-label="Suggested pages" className="mt-14 w-full">
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold-400">
              Popular sections
            </h2>

            <ul className="mt-5 flex flex-wrap justify-center gap-2">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex h-10 items-center rounded-full border border-white/15 px-5 text-sm text-navy-100 outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-3 focus-visible:ring-gold-500/50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/faq"
                  className="inline-flex h-10 items-center rounded-full border border-white/15 px-5 text-sm text-navy-100 outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-3 focus-visible:ring-gold-500/50"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </section>
  );
}
