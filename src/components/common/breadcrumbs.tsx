import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { company } from "@/lib/data/company";
import { JsonLd } from "@/components/seo/json-ld";

export type Crumb = { label: string; href: string };

/**
 * Breadcrumb trail plus its matching `BreadcrumbList` structured data, so the
 * visible path and the machine-readable path can never drift apart.
 */
export function Breadcrumbs({
  items,
  tone = "default",
  className,
}: {
  items: Crumb[];
  tone?: "default" | "contrast";
  className?: string;
}) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...items];

  return (
    <>
      <JsonLd
        id="breadcrumbs"
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.label,
            item: `${company.siteUrl}${crumb.href === "/" ? "" : crumb.href}`,
          })),
        }}
      />

      <nav aria-label="Breadcrumb" className={cn("w-full", className)}>
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm">
          {trail.map((crumb, index) => {
            const isLast = index === trail.length - 1;

            return (
              <li key={crumb.href} className="flex items-center gap-1.5">
                {index > 0 ? (
                  <ChevronRight
                    aria-hidden="true"
                    className={cn(
                      "size-3.5 shrink-0",
                      tone === "contrast" ? "text-navy-300" : "text-muted-foreground/60"
                    )}
                  />
                ) : null}

                {isLast ? (
                  <span
                    aria-current="page"
                    className={cn(
                      "font-medium",
                      tone === "contrast" ? "text-white" : "text-foreground"
                    )}
                  >
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className={cn(
                      "rounded transition-colors hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50",
                      tone === "contrast"
                        ? "text-navy-200 hover:text-white"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {crumb.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
