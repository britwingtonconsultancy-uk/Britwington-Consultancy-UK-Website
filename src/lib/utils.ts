import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Formats an ISO date for display.
 *
 * The locale and time zone are pinned so the server and client always produce
 * the same string — an unpinned `toLocaleDateString` renders differently
 * depending on where it runs and causes a hydration mismatch.
 */
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}

/** Absolute URL for canonical tags and structured data. */
export function absoluteUrl(path: string, siteUrl: string) {
  return `${siteUrl}${path === "/" ? "" : path}`
}
