"use client";

import dynamic from "next/dynamic";

/**
 * Client boundary for the floating contact widget.
 *
 * `next/dynamic` with `ssr: false` cannot be called from a Server Component, so
 * the root layout renders this instead. The widget is below the fold and only
 * appears after ~600px of scroll, so deferring it keeps Framer Motion out of
 * the critical path for every page.
 */
const FloatingActions = dynamic(
  () =>
    import("@/components/layout/floating-actions").then((m) => m.FloatingActions),
  { ssr: false }
);

export function FloatingActionsMount() {
  return <FloatingActions />;
}
