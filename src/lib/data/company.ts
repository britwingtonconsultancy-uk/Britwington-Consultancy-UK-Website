/**
 * SOURCE OF TRUTH — company facts.
 *
 * Every value in `company` below is taken directly from information supplied by
 * Britwington Consultancy UK Ltd. Do not add claims here (accreditations,
 * memberships, statistics, client counts, awards) unless the business has
 * confirmed them in writing. Anything awaiting confirmation belongs in
 * `docs/CONTENT-REVIEW.md`, not in this file.
 */

export const company = {
  legalName: "Britwington Consultancy UK Ltd",
  shortName: "Britwington",
  tagline: "Your healthcare career in the UK and Ireland, guided end to end",
  description:
    "Britwington Consultancy UK Ltd is a UK-based consultancy supporting healthcare professionals with HCPC, CORU, GMC and NMC registration, ethical recruitment across the UK and Ireland, visa guidance, interview preparation and career support.",
  shortDescription:
    "UK-based consultancy for healthcare professionals: professional registration, ethical recruitment, visa guidance and career support across the UK and Ireland.",

  registrationNumber: "16913776",

  address: {
    street: "124–128 City Road",
    locality: "London",
    postalCode: "EC1V 2NX",
    country: "United Kingdom",
    countryCode: "GB",
  },
  addressLines: ["124–128 City Road", "London, EC1V 2NX", "United Kingdom"],
  addressSingleLine: "124–128 City Road, London, EC1V 2NX, United Kingdom",

  /**
   * The business supplied the number as "+44 07760 940401". The trunk prefix
   * "0" is dropped in international format, so the number is rendered here in
   * correct E.164 form. Same number, standards-compliant formatting.
   */
  phoneDisplay: "+44 7760 940401",
  phoneNational: "07760 940401",
  phoneHref: "tel:+447760940401",
  whatsappHref: "https://wa.me/447760940401",

  email: "admin@britwington.com",
  emailHref: "mailto:admin@britwington.com",

  siteUrl: "https://www.britwington.com",
  locale: "en_GB",

  countriesServed: ["United Kingdom", "Ireland"],

  /**
   * PLACEHOLDER — add real profile URLs before launch, or leave empty.
   * Empty strings are filtered out at render time, so no dead links ship.
   */
  social: {
    linkedin: "",
    facebook: "",
    instagram: "",
    x: "",
  },
} as const;

export const regulators = [
  {
    abbr: "HCPC",
    name: "Health and Care Professions Council",
    country: "United Kingdom",
    href: "/services/hcpc-registration",
  },
  {
    abbr: "NMC",
    name: "Nursing and Midwifery Council",
    country: "United Kingdom",
    href: "/services/nmc-registration",
  },
  {
    abbr: "GMC",
    name: "General Medical Council",
    country: "United Kingdom",
    href: "/services/gmc-registration",
  },
  {
    abbr: "CORU",
    name: "Regulating Health and Social Care Professionals",
    country: "Ireland",
    href: "/services/coru-registration",
  },
] as const;

/* ------------------------------------------------------------------ nav ---- */

export type NavChild = {
  label: string;
  href: string;
  description?: string;
};

export type NavGroup = {
  label: string;
  href: string;
  description?: string;
  children?: NavChild[];
  columns?: { heading: string; items: NavChild[] }[];
};

export const primaryNav: NavGroup[] = [
  {
    label: "Services",
    href: "/services",
    description: "Registration, recruitment and visa support in one place.",
    columns: [
      {
        heading: "Professional registration",
        items: [
          {
            label: "HCPC Registration",
            href: "/services/hcpc-registration",
            description: "Allied health and science professions, UK",
          },
          {
            label: "NMC Registration",
            href: "/services/nmc-registration",
            description: "Nurses and midwives, UK",
          },
          {
            label: "GMC Registration",
            href: "/services/gmc-registration",
            description: "Doctors and physicians, UK",
          },
          {
            label: "CORU Registration",
            href: "/services/coru-registration",
            description: "Health and social care, Ireland",
          },
        ],
      },
      {
        heading: "Recruitment & career",
        items: [
          {
            label: "Healthcare Recruitment",
            href: "/services/healthcare-recruitment",
            description: "Roles across the UK and Ireland",
          },
          {
            label: "Ethical Recruitment",
            href: "/services/ethical-recruitment",
            description: "How we recruit, and what we will not do",
          },
          {
            label: "Interview Preparation",
            href: "/services/interview-preparation",
            description: "Panel, competency and values-based practice",
          },
          {
            label: "Career Guidance",
            href: "/services/career-guidance",
            description: "Plan the route that fits your profession",
          },
        ],
      },
      {
        heading: "Visa & immigration",
        items: [
          {
            label: "UK Health & Care Worker Visa",
            href: "/services/uk-health-care-worker-visa",
            description: "Sponsored healthcare route",
          },
          {
            label: "Ireland Critical Skills Permit",
            href: "/services/ireland-critical-skills-visa",
            description: "Employment permit for in-demand roles",
          },
          {
            label: "UK Student Visa",
            href: "/services/uk-student-visa",
            description: "Study route into UK healthcare",
          },
          {
            label: "Ireland Student Visa",
            href: "/services/ireland-student-visa",
            description: "Study route into Irish healthcare",
          },
        ],
      },
    ],
  },
  {
    label: "Who we help",
    href: "/who-we-help",
    description: "Guidance shaped around your profession.",
    children: [
      {
        label: "Nurses & Midwives",
        href: "/who-we-help/nurses",
        description: "NMC or CORU registration, then placement",
      },
      {
        label: "Doctors & Physicians",
        href: "/who-we-help/doctors",
        description: "GMC registration and UK medical careers",
      },
      {
        label: "Allied Health Professionals",
        href: "/who-we-help/allied-health-professionals",
        description: "HCPC and CORU regulated professions",
      },
      {
        label: "Healthcare Students",
        href: "/who-we-help/students",
        description: "Study routes that lead to registration",
      },
    ],
  },
  {
    label: "Destinations",
    href: "/destinations",
    description: "Two countries, two systems, one consultancy.",
    children: [
      {
        label: "United Kingdom",
        href: "/destinations/united-kingdom",
        description: "HCPC, NMC, GMC and the Health & Care Worker visa",
      },
      {
        label: "Ireland",
        href: "/destinations/ireland",
        description: "CORU and the Critical Skills Employment Permit",
      },
    ],
  },
  {
    label: "How it works",
    href: "/process",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Insights",
    href: "/insights",
  },
];

export const footerNav = [
  {
    heading: "Registration",
    items: [
      { label: "HCPC Registration", href: "/services/hcpc-registration" },
      { label: "NMC Registration", href: "/services/nmc-registration" },
      { label: "GMC Registration", href: "/services/gmc-registration" },
      { label: "CORU Registration", href: "/services/coru-registration" },
    ],
  },
  {
    heading: "Recruitment",
    items: [
      { label: "Healthcare Recruitment", href: "/services/healthcare-recruitment" },
      { label: "Ethical Recruitment", href: "/services/ethical-recruitment" },
      { label: "Interview Preparation", href: "/services/interview-preparation" },
      { label: "Career Guidance", href: "/services/career-guidance" },
    ],
  },
  {
    heading: "Visas",
    items: [
      { label: "UK Health & Care Worker Visa", href: "/services/uk-health-care-worker-visa" },
      { label: "Ireland Critical Skills Permit", href: "/services/ireland-critical-skills-visa" },
      { label: "UK Student Visa", href: "/services/uk-student-visa" },
      { label: "Ireland Student Visa", href: "/services/ireland-student-visa" },
    ],
  },
  {
    heading: "Company",
    items: [
      { label: "About Britwington", href: "/about" },
      { label: "How It Works", href: "/process" },
      { label: "Who We Help", href: "/who-we-help" },
      { label: "Insights", href: "/insights" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
] as const;

export const legalNav = [
  { label: "Privacy Policy", href: "/legal/privacy-policy" },
  { label: "Terms of Use", href: "/legal/terms" },
  { label: "Ethical Recruitment Policy", href: "/legal/ethical-recruitment-policy" },
  { label: "Accessibility", href: "/legal/accessibility" },
] as const;
