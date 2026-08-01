import { cn } from "@/lib/utils";

/**
 * Decorative background wash — soft navy/gold light bleeds plus a fine grid.
 *
 * Pure CSS (no canvas, no JS), so it costs nothing at runtime and never blocks
 * paint. Always `aria-hidden`; it carries no meaning.
 */
export function Aurora({
  className,
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        className={cn(
          "absolute -top-40 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full blur-3xl",
          variant === "dark"
            ? "bg-gold-500/12"
            : "bg-gold-400/20 dark:bg-gold-500/10"
        )}
      />
      <div
        className={cn(
          "absolute -right-32 top-24 h-[30rem] w-[30rem] rounded-full blur-3xl",
          variant === "dark" ? "bg-navy-400/15" : "bg-navy-300/25 dark:bg-navy-500/15"
        )}
      />
      <div
        className={cn(
          "absolute -left-40 bottom-0 h-[26rem] w-[26rem] rounded-full blur-3xl",
          variant === "dark" ? "bg-navy-500/20" : "bg-navy-200/30 dark:bg-navy-600/15"
        )}
      />
      <div
        className={cn(
          "absolute inset-0 bg-grid",
          variant === "dark" ? "opacity-[0.07]" : "opacity-[0.35] dark:opacity-[0.08]"
        )}
        style={{
          maskImage: "radial-gradient(70% 60% at 50% 40%, black, transparent)",
          WebkitMaskImage: "radial-gradient(70% 60% at 50% 40%, black, transparent)",
        }}
      />
    </div>
  );
}

/** Thin hairline divider with a gold centre — used between major sections. */
export function GoldRule({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "h-px w-full bg-gradient-to-r from-transparent via-gold-500/40 to-transparent",
        className
      )}
    />
  );
}
