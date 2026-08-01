import { cn } from "@/lib/utils";
import type { ProcessStep } from "@/lib/types";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

/**
 * Numbered vertical timeline.
 *
 * Rendered as an ordered list so the sequence survives CSS being stripped and
 * is announced correctly by screen readers; the connecting rail is decorative.
 */
export function ProcessTimeline({
  steps,
  className,
  tone = "default",
}: {
  steps: ProcessStep[];
  className?: string;
  tone?: "default" | "contrast";
}) {
  return (
    <Stagger as="ul" className={cn("relative flex flex-col", className)}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;

        return (
          <StaggerItem as="li" key={step.title} className="relative flex gap-5 sm:gap-7">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "z-10 grid size-11 shrink-0 place-items-center rounded-full font-display text-sm font-semibold tabular-nums ring-1",
                  tone === "contrast"
                    ? "bg-navy-800 text-gold-300 ring-gold-500/30"
                    : "bg-background text-navy-800 ring-border dark:text-gold-400"
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              {!isLast ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "-mt-1 w-px flex-1",
                    tone === "contrast"
                      ? "bg-gradient-to-b from-gold-500/30 to-navy-700"
                      : "bg-gradient-to-b from-border to-border/30"
                  )}
                />
              ) : null}
            </div>

            <div className={cn("pt-1.5", isLast ? "pb-0" : "pb-10")}>
              <h3
                className={cn(
                  "font-display text-lg tracking-[-0.01em]",
                  tone === "contrast" ? "text-white" : "text-foreground"
                )}
              >
                {step.title}
              </h3>
              <p
                className={cn(
                  "mt-2 max-w-xl text-[0.95rem] leading-relaxed",
                  tone === "contrast" ? "text-navy-100/75" : "text-muted-foreground"
                )}
              >
                {step.description}
              </p>
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
