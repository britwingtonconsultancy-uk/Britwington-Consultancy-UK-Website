import type { MetadataRoute } from "next";

import { company } from "@/lib/data/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Conversion confirmation page — no search value, and it should never
        // be a landing page.
        disallow: ["/thank-you"],
      },
    ],
    sitemap: `${company.siteUrl}/sitemap.xml`,
    host: company.siteUrl,
  };
}
