"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "none";

/**
 * Scroll-triggered entrance animations.
 *
 * These are deliberately NOT built on Framer Motion. Reveals appear on every
 * page, so a JS animation library here would land in the shared bundle for the
 * whole site — roughly 40 kB to animate opacity and a 24px translate.
 *
 * Instead: one IntersectionObserver toggles a data attribute, and CSS does the
 * rest (see `globals.css`). Framer Motion is still used where it earns its
 * weight — the header mega-menu and floating actions need enter/exit
 * orchestration that CSS cannot express.
 *
 * Reduced motion is handled in CSS via `prefers-reduced-motion`, so it applies
 * even before hydration, and elements are revealed immediately rather than
 * animated.
 */
function useReveal<T extends HTMLElement>() {
  const ref = React.useRef<T>(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reveal = () => {
      node.dataset.revealed = "true";
    };

    // No observer support — show the content rather than trapping it hidden.
    if (typeof IntersectionObserver === "undefined") {
      reveal();
      return;
    }

    // Already on screen at mount: reveal on the next frame instead of waiting
    // for the observer's first async callback. The transition still plays (the
    // element paints in its hidden state first), but above-the-fold content no
    // longer depends on the observer delivering.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const frame = requestAnimationFrame(reveal);
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealed = "true";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -80px 0px", threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return ref;
}

export type RevealProps = React.ComponentProps<"div"> & {
  /** Direction the element travels *from*. */
  direction?: Direction;
  /** Seconds. Applied as a CSS transition delay. */
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "header" | "span";
};

export function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  as = "div",
  style,
  ...props
}: RevealProps) {
  const ref = useReveal<HTMLDivElement>();
  const Component = as as React.ElementType;

  return (
    <Component
      ref={ref}
      data-reveal={direction}
      className={cn("reveal", className)}
      style={{ ...style, "--reveal-delay": `${delay}s` } as React.CSSProperties}
      {...props}
    >
      {children}
    </Component>
  );
}

export type StaggerProps = React.ComponentProps<"div"> & {
  /** Seconds between each child's animation start. */
  staggerChildren?: number;
  delayChildren?: number;
  as?: "div" | "ul" | "section";
};

/**
 * Cascades its children's entrance animations.
 *
 * The stagger is applied as a per-child CSS delay computed from index, so no
 * runtime orchestration is needed. Pair with `StaggerItem`.
 */
export function Stagger({
  children,
  className,
  staggerChildren = 0.08,
  delayChildren = 0,
  as = "div",
  ...props
}: StaggerProps) {
  const ref = useReveal<HTMLDivElement>();
  const Component = as as React.ElementType;

  const items = React.Children.toArray(children);

  return (
    <Component ref={ref} data-stagger="" className={cn(className)} {...props}>
      {items.map((child, index) =>
        React.isValidElement(child)
          ? React.cloneElement(child as React.ReactElement<{ style?: React.CSSProperties }>, {
              style: {
                ...(child.props as { style?: React.CSSProperties }).style,
                "--reveal-delay": `${delayChildren + index * staggerChildren}s`,
              } as React.CSSProperties,
            })
          : child
      )}
    </Component>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
  ...props
}: React.ComponentProps<"div"> & { as?: "div" | "li" | "article" }) {
  const Component = as as React.ElementType;

  return (
    <Component data-reveal="up" className={cn("reveal", className)} {...props}>
      {children}
    </Component>
  );
}
