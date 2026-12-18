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
  tagline: "Your healthcare career in the UK, Ireland and New Zealand, guided end to end",
  description:
    "Britwington Consultancy UK Ltd is a London-based healthcare recruitment consultancy, listed on the NHS Employers Ethical Recruiters List. Free recruitment for nurses, doctors and allied health professionals across the UK, Ireland and New Zealand, free New Zealand registration support (NCNZ, MCNZ and allied health boards), plus HCPC, NMC, GMC and CORU registration guidance.",
  shortDescription:
    "Ethical healthcare recruitment across the UK, Ireland and New Zealand. Free for candidates, with free New Zealand registration support and HCPC, NMC, GMC and CORU guidance.",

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

  countriesServed: ["United Kingdom", "Ireland", "New Zealand"],

  /** Empty strings are filtered out at render time, so no dead links ship. */
  social: {
    linkedin: "",
    facebook: "",
    instagram: "https://www.instagram.com/britwington_consultancy_uk_ltd/",
    x: "",
  },
} as const;

/**
 * Candidate commitments confirmed by the business (December 2026). Stated once
 * here so every page uses identical wording.
 */
export const trust = {
  ethicalList: "Listed on the NHS Employers Ethical Recruiters List",
  codeOfPractice:
    "We follow the UK Code of Practice for the international recruitment of health and social care personnel, and never charge candidates for recruitment.",
  freeRecruitment: "Recruitment is free for candidates in the UK, Ireland and New Zealand",
  freeNzRegistration: "New Zealand registration support is free",
  interviewPrep: "Interview preparation if you are shortlisted",
  nzAdviceNotice:
    "We provide New Zealand registration and recruitment support only. We do not provide New Zealand immigration advice. For visa questions, use Immigration New Zealand or a licensed immigration adviser.",
} as const;

export const nzRegulators = [
  { abbr: "NCNZ", name: "Nursing Council of New Zealand", covers: "Registered nurses", href: "/services/nz-nursing-registration" },
  { abbr: "MCNZ", name: "Medical Council of New Zealand", covers: "Doctors", href: "/services/nz-medical-registration" },
  { abbr: "PBNZ", name: "Physiotherapy Board of New Zealand", covers: "Physiotherapists", href: "/services/nz-allied-health-registration" },
  { abbr: "OTBNZ", name: "Occupational Therapy Board of New Zealand", covers: "Occupational therapists", href: "/services/nz-allied-health-registration" },
  { abbr: "MRTB", name: "Medical Radiation Technologists Board", covers: "Radiographers and sonographers", href: "/services/nz-allied-health-registration" },
  { abbr: "MSC", name: "Medical Sciences Council of New Zealand", covers: "Medical laboratory scientists", href: "/services/nz-allied-health-registration" },
  { abbr: "NZPB", name: "New Zealand Psychologists Board", covers: "Psychologists", href: "/services/nz-allied-health-registration" },
  { abbr: "PCNZ", name: "Paramedic Council", covers: "Paramedics", href: "/services/nz-allied-health-registration" },
  { abbr: "DBNZ", name: "Dietitians Board", covers: "Dietitians", href: "/services/nz-allied-health-registration" },
  { abbr: "PodNZ", name: "Podiatrists Board", covers: "Podiatrists", href: "/services/nz-allied-health-registration" },
  { abbr: "NZSTA", name: "New Zealand Speech-language Therapists' Association", covers: "Speech and language therapists", href: "/services/nz-allied-health-registration" },
] as const;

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
    abbr: "NMBI",
    name: "Nursing and Midwifery Board of Ireland",
    country: "Ireland",
    href: "/who-we-help/nurses",
  },
  {
    abbr: "CORU",
    name: "Regulating Health and Social Care Professionals",
    country: "Ireland",
    href: "/services/coru-registration",
  },
  {
    abbr: "NCNZ",
    name: "Nursing Council of New Zealand",
    country: "New Zealand",
    href: "/services/nz-nursing-registration",
  },
  {
    abbr: "MCNZ",
    name: "Medical Council of New Zealand",
    country: "New Zealand",
    href: "/services/nz-medical-registration",
  },
  {
    abbr: "AHP",
    name: "Allied health boards: PBNZ, OTBNZ, MRTB, MSC, NZPB and more",
    country: "New Zealand",
    href: "/services/nz-allied-health-registration",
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
    description: "Free recruitment and registration support across three countries.",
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
        heading: "New Zealand",
        items: [
          {
            label: "NZ Nursing Registration (NCNZ)",
            href: "/services/nz-nursing-registration",
            description: "Free support for registered nurses",
          },
          {
            label: "NZ Medical Registration (MCNZ)",
            href: "/services/nz-medical-registration",
            description: "Free support for doctors",
          },
          {
            label: "NZ Allied Health Registration",
            href: "/services/nz-allied-health-registration",
            description: "Physio, OT, radiography, lab science and more",
          },
          {
            label: "New Zealand Healthcare Jobs",
            href: "/services/new-zealand-healthcare-recruitment",
            description: "Free recruitment, no candidate fees",
          },
        ],
      },
      {
        heading: "UK & Ireland visas",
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
        description: "NMC, CORU or NCNZ registration, then placement",
      },
      {
        label: "Doctors & Physicians",
        href: "/who-we-help/doctors",
        description: "GMC and MCNZ registration, UK and NZ careers",
      },
      {
        label: "Allied Health Professionals",
        href: "/who-we-help/allied-health-professionals",
        description: "HCPC, CORU and NZ board regulated professions",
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
    description: "Three countries, three systems, one consultancy.",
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
      {
        label: "New Zealand",
        href: "/destinations/new-zealand",
        description: "NCNZ, MCNZ and allied boards, free support",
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
    heading: "New Zealand",
    items: [
      { label: "Work in New Zealand", href: "/destinations/new-zealand" },
      { label: "NZ Nursing Registration", href: "/services/nz-nursing-registration" },
      { label: "NZ Medical Registration", href: "/services/nz-medical-registration" },
      { label: "NZ Allied Health Registration", href: "/services/nz-allied-health-registration" },
      { label: "New Zealand Healthcare Jobs", href: "/services/new-zealand-healthcare-recruitment" },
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
