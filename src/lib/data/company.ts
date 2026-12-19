/**
 * SOURCE OF TRUTH — company facts.
 *
 * Every value in `company` below is taken directly from information supplied by
 * Britwington Consultancy UK LTD. Do not add claims here (accreditations,
 * memberships, statistics, client counts, awards) unless the business has
 * confirmed them in writing. Anything awaiting confirmation belongs in
 * `docs/CONTENT-REVIEW.md`, not in this file.
 */

export const company = {
  legalName: "Britwington Consultancy UK LTD",
  shortName: "Britwington Consultancy UK LTD",
  tagline: "Your healthcare career in the UK, Ireland and New Zealand, guided end to end",
  description:
    "Britwington Consultancy UK LTD is a London-based healthcare recruitment consultancy, listed on the NHS Employers Ethical Recruiters List. Free registration support and free recruitment for New Zealand's most in-demand allied health professions (physiotherapists, occupational therapists, radiographers, sonographers and medical laboratory scientists), plus free recruitment and HCPC, NMC, GMC, NMBI and CORU registration guidance in the UK and Ireland.",
  shortDescription:
    "Ethical healthcare recruitment across the UK, Ireland and New Zealand, free for candidates. Free NZ registration support for in-demand allied health professions.",

  registrationNumber: "16913776",

  address: {
    street: "124-128 City Road",
    locality: "London",
    postalCode: "EC1V 2NX",
    country: "United Kingdom",
    countryCode: "GB",
  },
  addressLines: ["124-128 City Road", "London, EC1V 2NX", "United Kingdom"],
  addressSingleLine: "124-128 City Road, London, EC1V 2NX, United Kingdom",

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
    facebook: "https://www.facebook.com/profile.php?id=61597476973195",
    // Hidden for now (December 2026); restore when the account has grown:
    // https://www.instagram.com/britwington_consultancy_uk_ltd/
    instagram: "",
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
  freeNzRegistration: "New Zealand allied health registration support is free",
  interviewPrep: "Interview preparation if you are shortlisted",
  nzAdviceNotice:
    "We provide New Zealand registration and recruitment support only. We do not provide New Zealand immigration advice. For visa questions, use Immigration New Zealand or a licensed immigration adviser.",
} as const;

export const nzRegulators = [
  { abbr: "PBNZ", name: "Physiotherapy Board of New Zealand", covers: "Physiotherapists", href: "/services/nz-physiotherapist-registration" },
  { abbr: "OTBNZ", name: "Occupational Therapy Board of New Zealand", covers: "Occupational therapists", href: "/services/nz-occupational-therapist-registration" },
  { abbr: "MRTB", name: "Medical Radiation Technologists Board", covers: "Radiographers and sonographers", href: "/services/nz-radiographer-registration" },
  { abbr: "MSC", name: "Medical Sciences Council of New Zealand", covers: "Medical laboratory scientists", href: "/services/nz-medical-laboratory-scientist-registration" },
  { abbr: "NZPB", name: "New Zealand Psychologists Board", covers: "Psychologists", href: "/services/nz-allied-health-registration" },
  { abbr: "PCNZ", name: "Paramedic Council", covers: "Paramedics", href: "/services/nz-allied-health-registration" },
  { abbr: "DBNZ", name: "Dietitians Board", covers: "Dietitians", href: "/services/nz-allied-health-registration" },
  { abbr: "PodNZ", name: "Podiatrists Board", covers: "Podiatrists", href: "/services/nz-allied-health-registration" },
  { abbr: "NZSTA", name: "New Zealand Speech-language Therapists' Association", covers: "Speech and language therapists", href: "/services/nz-allied-health-registration" },
] as const;

/**
 * Regulators shown on the homepage and About page. New Zealand's five
 * in-demand allied health professions come first (business priority).
 * `profession` is shown with the board so visitors find their own role.
 */
export const regulators = [
  {
    abbr: "PBNZ",
    profession: "Physiotherapists",
    name: "Physiotherapy Board of New Zealand",
    country: "New Zealand",
    href: "/services/nz-physiotherapist-registration",
  },
  {
    abbr: "OTBNZ",
    profession: "Occupational therapists",
    name: "Occupational Therapy Board of New Zealand",
    country: "New Zealand",
    href: "/services/nz-occupational-therapist-registration",
  },
  {
    abbr: "MRTB",
    profession: "Radiographers",
    name: "Medical Radiation Technologists Board",
    country: "New Zealand",
    href: "/services/nz-radiographer-registration",
  },
  {
    abbr: "MRTB",
    profession: "Sonographers",
    name: "Medical Radiation Technologists Board",
    country: "New Zealand",
    href: "/services/nz-sonographer-registration",
  },
  {
    abbr: "MSC",
    profession: "Medical lab scientists",
    name: "Medical Sciences Council of New Zealand",
    country: "New Zealand",
    href: "/services/nz-medical-laboratory-scientist-registration",
  },
  {
    abbr: "HCPC",
    profession: "Allied health",
    name: "Health and Care Professions Council",
    country: "United Kingdom",
    href: "/services/hcpc-registration",
  },
  {
    abbr: "NMC",
    profession: "Nurses and midwives",
    name: "Nursing and Midwifery Council",
    country: "United Kingdom",
    href: "/services/nmc-registration",
  },
  {
    abbr: "GMC",
    profession: "Doctors",
    name: "General Medical Council",
    country: "United Kingdom",
    href: "/services/gmc-registration",
  },
  {
    abbr: "NMBI",
    profession: "Nurses and midwives",
    name: "Nursing and Midwifery Board of Ireland",
    country: "Ireland",
    href: "/who-we-help/nurses",
  },
  {
    abbr: "CORU",
    profession: "Health and social care",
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
    description: "Free recruitment and registration support across three countries.",
    columns: [
      {
        heading: "New Zealand allied health",
        items: [
          { label: "Physiotherapists", href: "/services/nz-physiotherapist-registration", description: "PBNZ registration, free" },
          { label: "Occupational Therapists", href: "/services/nz-occupational-therapist-registration", description: "OTBNZ registration, free" },
          { label: "Radiographers", href: "/services/nz-radiographer-registration", description: "MRTB registration, free" },
          { label: "Sonographers", href: "/services/nz-sonographer-registration", description: "MRTB registration, free" },
          { label: "Medical Lab Scientists", href: "/services/nz-medical-laboratory-scientist-registration", description: "MSC registration, free" },
          { label: "New Zealand Healthcare Jobs", href: "/services/new-zealand-healthcare-recruitment", description: "Free recruitment, no fees" },
        ],
      },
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
        description: "NMC or NMBI registration, then free placement",
      },
      {
        label: "Doctors & Physicians",
        href: "/who-we-help/doctors",
        description: "GMC registration and free UK recruitment",
      },
      {
        label: "Allied Health Professionals",
        href: "/who-we-help/allied-health-professionals",
        description: "NZ physio, OT, radiography, sonography, lab science",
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
        description: "HCPC, NMC and GMC registration, free recruitment",
      },
      {
        label: "Ireland",
        href: "/destinations/ireland",
        description: "NMBI and CORU registration, free recruitment",
      },
      {
        label: "New Zealand",
        href: "/destinations/new-zealand",
        description: "Top 5 allied health professions, free support",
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
    heading: "New Zealand",
    items: [
      { label: "Physiotherapists", href: "/services/nz-physiotherapist-registration" },
      { label: "Occupational Therapists", href: "/services/nz-occupational-therapist-registration" },
      { label: "Radiographers", href: "/services/nz-radiographer-registration" },
      { label: "Sonographers", href: "/services/nz-sonographer-registration" },
      { label: "Medical Lab Scientists", href: "/services/nz-medical-laboratory-scientist-registration" },
      { label: "NZ Healthcare Jobs", href: "/services/new-zealand-healthcare-recruitment" },
    ],
  },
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
    heading: "Company",
    items: [
      { label: "About us", href: "/about" },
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
