import { company } from "@/lib/data/company";

/**
 * Shared social-sharing defaults.
 *
 * Next.js replaces (does not merge) a parent's `openGraph` / `twitter` object
 * when a page defines its own, so without these every inner page lost its
 * share image, site name and locale. Spread these into each page's metadata.
 */
export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${company.legalName}, free healthcare recruitment across the UK, Ireland and New Zealand`,
};

export const ogBase = {
  siteName: company.legalName,
  locale: company.locale,
  images: [shareImage],
};

export const twitterBase = {
  card: "summary_large_image" as const,
  images: [shareImage],
};
