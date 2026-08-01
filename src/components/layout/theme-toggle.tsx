"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  // The server has no way to know the user's theme, so the icon is only
  // resolved after hydration. A fixed-size placeholder holds the space to keep
  // the header from shifting (CLS).
  React.useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={
        mounted ? `Switch to ${isDark ? "light" : "dark"} theme` : "Switch theme"
      }
      className="inline-flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-gold-500/50"
    >
      {mounted ? (
        isDark ? (
          <Sun aria-hidden="true" className="size-[1.15rem]" />
        ) : (
          <Moon aria-hidden="true" className="size-[1.15rem]" />
        )
      ) : (
        <span aria-hidden="true" className="size-[1.15rem]" />
      )}
    </button>
  );
}
