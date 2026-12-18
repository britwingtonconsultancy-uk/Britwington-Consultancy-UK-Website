import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { company } from "@/lib/data/company";

import emblem from "../../../public/brand/britwington-emblem-sm.png";

/**
 * Official Britwington emblem (wings, crown and Union Jack shield) with the
 * company name set beside it. Source artwork: marketing/brand/.
 */
export function Logo({
  className,
  tone = "default",
  showWordmark = true,
}: {
  className?: string;
  tone?: "default" | "contrast";
  showWordmark?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50",
        className
      )}
      aria-label={`${company.legalName}, home`}
    >
      <Image
        src={emblem}
        alt=""
        priority
        sizes="80px"
        className="h-10 w-auto shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-11"
      />

      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-[1.0625rem] font-semibold tracking-[-0.01em]",
              tone === "contrast" ? "text-white" : "text-foreground"
            )}
          >
            Britwington
          </span>
          <span
            className={cn(
              "mt-1 whitespace-nowrap text-[0.6rem] font-semibold uppercase tracking-[0.18em]",
              tone === "contrast" ? "text-gold-400" : "text-gold-600 dark:text-gold-400"
            )}
          >
            Consultancy UK LTD
          </span>
        </span>
      ) : null}
    </Link>
  );
}
