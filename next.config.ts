import type { NextConfig } from "next";

/**
 * Security headers applied to every route. `Content-Security-Policy` is
 * deliberately omitted here: Next injects inline bootstrap scripts, so a strict
 * policy needs the nonce-based middleware described in docs/DEPLOYMENT.md.
 */
const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  images: {
    // AVIF first, WebP fallback — meaningfully smaller than JPEG at equal quality.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 365,
  },

  experimental: {
    // Tree-shakes barrel imports so a single icon does not pull the whole set.
    optimizePackageImports: ["lucide-react", "framer-motion", "gsap"],
  },

  /**
   * Visa services are paused (December 2026). Temporary redirects keep old
   * links and search results landing somewhere useful; remove these when the
   * pages return (see SHOW_VISA_SERVICES in src/lib/data/services.ts).
   */
  async redirects() {
    return [
      "uk-health-care-worker-visa",
      "ireland-critical-skills-visa",
      "uk-student-visa",
      "ireland-student-visa",
    ].map((slug) => ({
      source: `/services/${slug}`,
      destination: "/services",
      permanent: false,
    }));
  },

  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/fonts/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
