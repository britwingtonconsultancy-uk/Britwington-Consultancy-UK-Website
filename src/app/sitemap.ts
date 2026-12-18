import type { MetadataRoute } from "next";

import { company } from "@/lib/data/company";
import { services } from "@/lib/data/services";
import { audiences } from "@/lib/data/audiences";
import { destinations } from "@/lib/data/destinations";
import { insights } from "@/lib/data/insights";
import { legalPages } from "@/lib/data/legal";

/**
 * XML sitemap, generated from the same data that builds the pages — so a new
 * service or article is listed automatically and the sitemap cannot go stale.
 *
 * `/thank-you` is deliberately excluded: it is noindex and has no search value.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = (path: string) => `${company.siteUrl}${path}`;

  const staticRoutes: MetadataRoute.Sitemap = (
    [
      { url: url("/"), changeFrequency: "monthly", priority: 1 },
      { url: url("/services"), changeFrequency: "monthly", priority: 0.9 },
      { url: url("/who-we-help"), changeFrequency: "monthly", priority: 0.8 },
      { url: url("/destinations"), changeFrequency: "monthly", priority: 0.8 },
      { url: url("/process"), changeFrequency: "yearly", priority: 0.7 },
      { url: url("/about"), changeFrequency: "yearly", priority: 0.7 },
      { url: url("/faq"), changeFrequency: "monthly", priority: 0.7 },
      { url: url("/insights"), changeFrequency: "weekly", priority: 0.7 },
      { url: url("/contact"), changeFrequency: "yearly", priority: 0.9 },
    ] satisfies MetadataRoute.Sitemap
  ).map((route) => ({ ...route, lastModified: now }));

  // NZ allied health pages are the business priority, so they rank highest;
  // pages that exist but are not featured (service.hidden) rank lower.
  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: url(`/services/${service.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: service.hidden ? 0.5 : service.category === "new-zealand" ? 0.95 : 0.8,
  }));

  const audienceRoutes: MetadataRoute.Sitemap = audiences.map((audience) => ({
    url: url(`/who-we-help/${audience.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const destinationRoutes: MetadataRoute.Sitemap = destinations.map((destination) => ({
    url: url(`/destinations/${destination.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: destination.slug === "new-zealand" ? 0.9 : 0.75,
  }));

  const insightRoutes: MetadataRoute.Sitemap = insights.map((insight) => ({
    url: url(`/insights/${insight.slug}`),
    lastModified: new Date(insight.updatedAt ?? insight.publishedAt),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const legalRoutes: MetadataRoute.Sitemap = legalPages.map((page) => ({
    url: url(`/legal/${page.slug}`),
    lastModified: new Date(page.lastUpdated),
    changeFrequency: "yearly",
    priority: 0.3,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...audienceRoutes,
    ...destinationRoutes,
    ...insightRoutes,
    ...legalRoutes,
  ];
}
