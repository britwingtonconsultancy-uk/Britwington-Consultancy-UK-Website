"use client";

import * as React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone } from "lucide-react";

import { cn } from "@/lib/utils";
import { company, primaryNav, type NavGroup } from "@/lib/data/company";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/common/logo";
import { CtaLink } from "@/components/common/cta-link";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { MobileNav } from "@/components/layout/mobile-nav";

/**
 * The mega panel carries the Framer Motion dependency. Loading it on demand
 * keeps ~35 kB out of the shared bundle that every page pays for, and the panel
 * only ever renders after a deliberate hover, click or keypress.
 */
const MegaPanel = dynamic(() => import("@/components/layout/mega-panel"), {
  ssr: false,
});

function hasPanel(item: NavGroup) {
  return Boolean(item.columns?.length || item.children?.length);
}

function panelIdFor(label: string) {
  return `nav-panel-${label.replace(/\s+/g, "-").toLowerCase()}`;
}

export function SiteHeader() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = React.useState(false);
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = React.useRef<HTMLDivElement>(null);
  /** Trigger buttons, so focus can be returned to them when a panel closes. */
  const triggerRefs = React.useRef(new Map<string, HTMLButtonElement>());

  // Condense the bar once the hero scrolls away.
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setOpenMenu(null);
  }, [pathname]);

  // Escape closes, and so does a click outside the nav. Both are required for
  // the disclosure pattern to be operable without a mouse.
  React.useEffect(() => {
    if (!openMenu) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenMenu(null);
      // Focus would otherwise be destroyed along with the panel if the user had
      // tabbed into it (WCAG 2.4.3). Send it back to the trigger.
      triggerRefs.current.get(openMenu)?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openMenu]);

  const clearClose = React.useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const scheduleClose = React.useCallback(() => {
    clearClose();
    // Short grace period so the pointer can cross the gap to the panel.
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  }, [clearClose]);

  React.useEffect(() => clearClose, [clearClose]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const activePanel = primaryNav.find(
    (item) => item.label === openMenu && hasPanel(item)
  );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || openMenu
          ? "border-b border-border/60 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <Container>
        <div ref={navRef} className="relative flex h-18 items-center justify-between gap-6">
          <Logo tone={scrolled || openMenu ? "default" : "contrast"} />

          {/* ------------------------------------------------ desktop nav */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {primaryNav.map((item) => {
                const expanded = openMenu === item.label;

                if (!hasPanel(item)) {
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "inline-flex h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50",
                          isActive(item.href)
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.label}
                    onMouseEnter={() => {
                      clearClose();
                      setOpenMenu(item.label);
                    }}
                    onMouseLeave={scheduleClose}
                  >
                    <button
                      type="button"
                      ref={(node) => {
                        if (node) triggerRefs.current.set(item.label, node);
                        else triggerRefs.current.delete(item.label);
                      }}
                      aria-expanded={expanded}
                      aria-controls={panelIdFor(item.label)}
                      onClick={() => setOpenMenu(expanded ? null : item.label)}
                      className={cn(
                        "inline-flex h-10 items-center gap-1 rounded-lg px-3 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50",
                        expanded || isActive(item.href)
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "size-3.5 transition-transform duration-200",
                          expanded && "rotate-180"
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={company.phoneHref}
              className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50 xl:inline-flex"
            >
              <Phone aria-hidden="true" className="size-4" />
              <span>{company.phoneDisplay}</span>
            </a>

            <ThemeToggle />

            <CtaLink href="/contact" size="sm" className="hidden sm:inline-flex">
              Contact us
            </CtaLink>

            <MobileNav>
              <button
                type="button"
                aria-label="Open menu"
                className="inline-flex size-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50 lg:hidden"
              >
                <Menu aria-hidden="true" className="size-5" />
              </button>
            </MobileNav>
          </div>

          {activePanel ? (
            <MegaPanel
              item={activePanel}
              panelId={panelIdFor(activePanel.label)}
              onMouseEnter={clearClose}
              onMouseLeave={scheduleClose}
            />
          ) : null}
        </div>
      </Container>
    </header>
  );
}
