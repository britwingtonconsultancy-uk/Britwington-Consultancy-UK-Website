/**
 * Bypass block (WCAG 2.4.1). Visually hidden until focused, then pinned to the
 * top-left above the fixed header.
 */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:h-11 focus:items-center focus:rounded-full focus:bg-navy-900 focus:px-6 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-3 focus:ring-gold-500/60 dark:focus:bg-gold-500 dark:focus:text-navy-950"
    >
      Skip to main content
    </a>
  );
}
