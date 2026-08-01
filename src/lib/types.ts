export type ProcessStep = {
  title: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Benefit = {
  title: string;
  description: string;
};

export type ServiceCategory = "registration" | "recruitment" | "visa";

export type Service = {
  slug: string;
  category: ServiceCategory;
  icon: string;
  title: string;
  /** Short label used in tight spaces such as nav pills and related-service cards. */
  navLabel?: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  keywords?: string[];
  /** Derived from the slug by `getServiceRegion` when not set explicitly. */
  region?: "United Kingdom" | "Ireland" | "United Kingdom & Ireland";
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  overviewHeading: string;
  overview: string[];
  benefits: Benefit[];
  process: ProcessStep[];
  requirements: string[];
  faq: FaqItem[];
  ctaHeadline: string;
  ctaSubheadline: string;
  /**
   * Slugs surfaced in the "related" rail. Optional — `getRelatedServices`
   * falls back to same-category siblings so every page always links onward.
   */
  related?: string[];
};

export type Audience = {
  slug: string;
  title: string;
  /** Plural noun used in running copy, e.g. "nurses and midwives". */
  plural: string;
  icon: string;
  seoTitle: string;
  seoDescription: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  intro: string[];
  regulators: { abbr: string; label: string; href: string }[];
  pathway: ProcessStep[];
  considerations: Benefit[];
  services: string[];
  faq: FaqItem[];
};

export type Destination = {
  slug: string;
  country: string;
  icon: string;
  seoTitle: string;
  seoDescription: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  intro: string[];
  regulators: { abbr: string; name: string; covers: string; href: string }[];
  visaRoutes: { title: string; description: string; href: string }[];
  highlights: Benefit[];
  faq: FaqItem[];
};

export type Insight = {
  slug: string;
  title: string;
  description: string;
  seoTitle: string;
  category: "Registration" | "Recruitment" | "Visas" | "Careers";
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  /** Rendered as the article lede beneath the H1. */
  excerpt: string;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
  related: string[];
};
