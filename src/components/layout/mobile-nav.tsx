"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone } from "lucide-react";

import { cn } from "@/lib/utils";
import { company, primaryNav } from "@/lib/data/company";
import { Logo } from "@/components/common/logo";
import { CtaLink } from "@/components/common/cta-link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

/**
 * Mobile navigation drawer.
 *
 * Nested sections use an accordion rather than the desktop hover panel, so
 * every destination is reachable by tap and by keyboard on a small screen.
 */
export function MobileNav({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={children as React.ReactElement} />

      <SheetContent
        side="right"
        className="w-full gap-0 overflow-y-auto p-0 sm:max-w-md"
      >
        <SheetHeader className="sticky top-0 z-10 border-b border-border/60 bg-popover/95 p-5 backdrop-blur-xl">
          <SheetTitle className="text-left">
            <Logo />
          </SheetTitle>
          <SheetDescription className="sr-only">
            Site navigation and contact details for {company.legalName}
          </SheetDescription>
        </SheetHeader>

        <nav aria-label="Mobile" className="flex flex-col p-5">
          <Accordion className="flex flex-col">
            {primaryNav.map((item) => {
              const columns =
                item.columns ??
                (item.children
                  ? [{ heading: item.label, items: item.children }]
                  : []);

              if (!columns.length) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "border-b border-border/60 py-4 text-base font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-gold-500/50",
                      pathname.startsWith(item.href)
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <AccordionItem
                  key={item.label}
                  value={item.label}
                  className="border-b border-border/60"
                >
                  <AccordionTrigger className="py-4 text-base font-medium hover:no-underline">
                    {item.label}
                  </AccordionTrigger>

                  <AccordionContent className="pb-4">
                    <Link
                      href={item.href}
                      className="mb-2 block rounded-lg px-3 py-2 text-sm font-medium text-gold-600 outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50 dark:text-gold-400"
                    >
                      View all {item.label.toLowerCase()} →
                    </Link>

                    {columns.map((column) => (
                      <div key={column.heading} className="mt-3 first:mt-0">
                        {columns.length > 1 ? (
                          <p className="px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                            {column.heading}
                          </p>
                        ) : null}

                        <ul>
                          {column.items.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className="block rounded-lg px-3 py-2.5 text-sm text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-gold-500/50"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>

          <Link
            href="/faq"
            className="border-b border-border/60 py-4 text-base font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-gold-500/50"
          >
            FAQ
          </Link>

          <div className="mt-7 flex flex-col gap-3">
            <CtaLink href="/contact" size="md" withArrow className="w-full">
              Free consultation
            </CtaLink>

            <a
              href={company.phoneHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border text-sm font-medium text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-gold-500/50"
            >
              <Phone aria-hidden="true" className="size-4" />
              {company.phoneDisplay}
            </a>

            <a
              href={company.emailHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border text-sm font-medium text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-gold-500/50"
            >
              <Mail aria-hidden="true" className="size-4" />
              {company.email}
            </a>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
