import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";

import "./globals.css";
import { company } from "@/lib/data/company";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SkipLink } from "@/components/layout/skip-link";
import { FloatingActionsMount } from "@/components/layout/floating-actions-mount";
import { OrganizationJsonLd } from "@/components/seo/json-ld";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  // Fallback metrics matched to Inter so swapping the webfont in causes no shift.
  adjustFontFallback: true,
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const DEFAULT_TITLE = `${company.legalName} | Free Healthcare Recruitment, UK, Ireland & New Zealand`;

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${company.shortName}`,
  },
  description: company.description,
  applicationName: company.legalName,
  authors: [{ name: company.legalName, url: company.siteUrl }],
  creator: company.legalName,
  publisher: company.legalName,
  keywords: [
    "free healthcare recruitment",
    "healthcare recruitment agency UK",
    "nursing jobs New Zealand",
    "healthcare jobs New Zealand",
    "allied health jobs New Zealand",
    "physiotherapist jobs New Zealand",
    "occupational therapist jobs New Zealand",
    "radiographer jobs New Zealand",
    "sonographer jobs New Zealand",
    "medical laboratory scientist jobs New Zealand",
    "HCPC registration",
    "NMC registration",
    "GMC registration",
    "CORU registration",
    "UK healthcare recruitment",
    "Ireland healthcare recruitment",
    "ethical recruitment healthcare",
    "NHS Employers Ethical Recruiters List",
    "international nurses UK",
    "allied health jobs New Zealand",
    "healthcare consultancy London",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: company.locale,
    url: company.siteUrl,
    siteName: company.legalName,
    title: DEFAULT_TITLE,
    description: company.description,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: company.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Healthcare consultancy",
  formatDetection: { telephone: true, address: true, email: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1628" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body className={`${inter.variable} ${fraunces.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <OrganizationJsonLd />
          <SkipLink />

          <div className="relative flex min-h-svh flex-col">
            <SiteHeader />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>

          <FloatingActionsMount />
        </ThemeProvider>
      </body>
    </html>
  );
}
