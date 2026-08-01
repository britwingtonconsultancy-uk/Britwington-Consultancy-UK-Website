"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, MessageCircle, Phone, Plus, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { company } from "@/lib/data/company";

const ACTIONS = [
  {
    label: `Call ${company.phoneDisplay}`,
    short: "Call",
    href: company.phoneHref,
    icon: Phone,
    external: false,
  },
  {
    label: "Message us on WhatsApp",
    short: "WhatsApp",
    href: company.whatsappHref,
    icon: MessageCircle,
    external: true,
  },
];

/**
 * Persistent contact affordance.
 *
 * Collapsed to a single button so it never competes with page CTAs; expanding
 * reveals call and WhatsApp. Hidden until the user has scrolled past the hero,
 * which keeps the first impression clean.
 */
export function FloatingActions() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7"
        >
          <AnimatePresence>
            {open ? (
              <motion.ul
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-end gap-2.5"
              >
                <li>
                  <Link
                    href="/contact"
                    className="group flex items-center gap-3 rounded-full border border-border/70 bg-background/95 py-2.5 pl-5 pr-2.5 text-sm font-medium shadow-lg backdrop-blur-xl outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-gold-500/50"
                  >
                    Request a consultation
                    <span className="grid size-9 place-items-center rounded-full bg-navy-900 text-white dark:bg-gold-500 dark:text-navy-950">
                      <ArrowUp aria-hidden="true" className="size-4 rotate-45" />
                    </span>
                  </Link>
                </li>

                {ACTIONS.map((action) => (
                  <li key={action.short}>
                    <a
                      href={action.href}
                      {...(action.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex items-center gap-3 rounded-full border border-border/70 bg-background/95 py-2.5 pl-5 pr-2.5 text-sm font-medium shadow-lg backdrop-blur-xl outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-gold-500/50"
                    >
                      <span aria-hidden="true">{action.short}</span>
                      <span className="sr-only">{action.label}</span>
                      <span className="grid size-9 place-items-center rounded-full bg-muted text-foreground">
                        <action.icon aria-hidden="true" className="size-4" />
                      </span>
                    </a>
                  </li>
                ))}
              </motion.ul>
            ) : null}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Close contact options" : "Open contact options"}
            className={cn(
              "grid size-14 place-items-center rounded-full shadow-[0_16px_40px_-14px_rgba(10,22,40,0.7)] outline-none transition-all duration-300 focus-visible:ring-3 focus-visible:ring-gold-400/60",
              open
                ? "bg-navy-800 text-white"
                : "bg-gold-500 text-navy-950 hover:bg-gold-400"
            )}
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Plus aria-hidden="true" className="size-5" />
            )}
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
