import type { Destination } from "@/lib/types";

/**
 * Country hub pages.
 *
 * "Work in the UK as a nurse" and "move to Ireland as a physiotherapist" are
 * high-intent searches that no service page answers well on its own. These pages
 * take the country as the entry point and route onward from there.
 */
export const destinations: Destination[] = [
  // -------------------------------------------------------------------- UK
  {
    slug: "united-kingdom",
    country: "United Kingdom",
    icon: "Landmark",
    seoTitle: "Work in UK Healthcare: Registration & Jobs",
    cardTagline: "HCPC · NMC · GMC · Free recruitment",
    keywords: [
      "work in the UK as a nurse",
      "NHS jobs for international nurses",
      "HCPC registration",
      "NMC registration for overseas nurses",
      "GMC registration",
      "healthcare jobs UK",
    ],
    seoDescription:
      "Build a healthcare career in the UK: HCPC, NMC and GMC registration guidance and free, ethical recruitment for nurses, doctors and allied health.",
    heroEyebrow: "Destination",
    heroHeadline: "Building a healthcare career in the United Kingdom",
    heroSubheadline:
      "Three regulators and one of the largest healthcare employers in the world. Here is how registration and recruitment fit together, and recruitment is free.",
    intro: [
      "The United Kingdom recruits internationally across nursing, medicine and the allied health professions, across NHS trusts and independent providers. For a qualified professional, it is one of the most structured routes available anywhere, provided you approach the stages in the right order.",
      "The structure is also what makes it unforgiving. Registration and employment are separate systems with separate requirements, and each depends on the other. An application that is strong in isolation can still stall because it arrived at the wrong point in the sequence.",
    ],
    regulators: [
      {
        abbr: "HCPC",
        name: "Health and Care Professions Council",
        covers:
          "Allied health and science professions: physiotherapy, radiography, biomedical science, occupational therapy, dietetics, paramedic practice and more.",
        href: "/services/hcpc-registration",
      },
      {
        abbr: "NMC",
        name: "Nursing and Midwifery Council",
        covers:
          "Nurses, midwives and nursing associates practising anywhere in the United Kingdom.",
        href: "/services/nmc-registration",
      },
      {
        abbr: "GMC",
        name: "General Medical Council",
        covers:
          "Doctors and physicians, including international medical graduates seeking a licence to practise.",
        href: "/services/gmc-registration",
      },
    ],
    routesLabel: "How we help",
    routesEyebrow: "Our support",
    routesTitle: "How we help you into UK healthcare",
    routesDescription:
      "Registration guidance with the right regulator, and free recruitment with the employer and terms set out before you decide.",
    visaRoutes: [
      {
        title: "Registration guidance",
        description:
          "HCPC, NMC and GMC applications prepared against the standards your regulator assesses, with verifications started early.",
        href: "/services/hcpc-registration",
      },
      {
        title: "Free recruitment",
        description:
          "Roles with UK healthcare employers, free for candidates, with interview preparation if you are shortlisted.",
        href: "/services/healthcare-recruitment",
      },
    ],
    highlights: [
      {
        title: "Free recruitment, ethically",
        description:
          "We are listed on the NHS Employers Ethical Recruiters List and never charge candidates for recruitment.",
      },
      {
        title: "Clear professional standards",
        description:
          "UK regulators publish their standards of proficiency in detail. Demanding, but knowable. You can prepare against exactly what will be assessed.",
      },
      {
        title: "Established international pathways",
        description:
          "The UK has long-standing processes for assessing overseas qualifications, which means well-defined routes rather than case-by-case improvisation.",
      },
      {
        title: "Breadth of employers",
        description:
          "Healthcare employment spans NHS trusts, independent providers and social care organisations across all four nations of the UK.",
      },
    ],
    faq: [
      {
        question: "Which regulator applies to me?",
        answer:
          "It depends on your profession: the NMC for nurses and midwives, the GMC for doctors, and the HCPC for allied health and science professions. If you are unsure which covers your role, our career guidance conversation is the place to start.",
      },
      {
        question: "How long does the whole process take?",
        answer:
          "It varies by profession, regulator, and how quickly your qualification can be verified by your awarding institution. The stages within your control (complete documentation, correct evidence, early English testing) are consistently where preparation makes the largest difference.",
      },
    ],
  },

  // --------------------------------------------------------------- Ireland
  {
    slug: "ireland",
    country: "Ireland",
    icon: "Globe2",
    seoTitle: "Work in Irish Healthcare: CORU & Jobs",
    cardTagline: "NMBI · CORU · Free recruitment",
    keywords: [
      "work in Ireland as a nurse",
      "CORU registration",
      "healthcare jobs Ireland",
      "physiotherapy jobs Ireland",
      "move to Ireland healthcare",
    ],
    seoDescription:
      "Build a healthcare career in Ireland: NMBI and CORU registration guidance and free, ethical recruitment for nurses and allied health professionals.",
    heroEyebrow: "Destination",
    heroHeadline: "Building a healthcare career in Ireland",
    heroSubheadline:
      "NMBI for nurses, CORU for health and social care professions, and an English-speaking EU member state. Recruitment is free for candidates.",
    intro: [
      "Ireland regulates nurses and midwives through NMBI, and many health and social care professions through CORU, a multi-profession regulator organised into profession-specific registration boards. For many allied health professionals it is a more consolidated system than the UK's.",
      "Irish healthcare employers recruit internationally across nursing and the allied health professions. Registration usually leads, with recruitment running alongside it, and our recruitment is free for candidates.",
    ],
    regulators: [
      {
        abbr: "NMBI",
        name: "Nursing and Midwifery Board of Ireland",
        covers:
          "Nurses and midwives practising in Ireland, including internationally qualified nurses.",
        href: "/who-we-help/nurses",
      },
      {
        abbr: "CORU",
        name: "Regulating Health and Social Care Professionals",
        covers:
          "A growing number of health and social care professions including physiotherapy, occupational therapy, speech and language therapy, dietetics, social work and radiography.",
        href: "/services/coru-registration",
      },
    ],
    routesLabel: "How we help",
    routesEyebrow: "Our support",
    routesTitle: "How we help you into Irish healthcare",
    routesDescription:
      "CORU and NMBI registration guidance, and free recruitment with Irish healthcare employers.",
    visaRoutes: [
      {
        title: "CORU registration guidance",
        description:
          "Applications prepared for the correct CORU registration board, with your qualification evidence organised to specification.",
        href: "/services/coru-registration",
      },
      {
        title: "Free recruitment",
        description:
          "Roles with Irish healthcare employers, free for candidates, with interview preparation if you are shortlisted.",
        href: "/services/healthcare-recruitment",
      },
    ],
    highlights: [
      {
        title: "One regulator across professions",
        description:
          "CORU covers multiple health and social care professions through profession-specific boards, which makes the regulatory landscape simpler to navigate.",
      },
      {
        title: "Free, ethical recruitment",
        description:
          "We are listed on the NHS Employers Ethical Recruiters List and never charge candidates for recruitment.",
      },
      {
        title: "English-speaking EU member state",
        description:
          "Ireland combines English-language practice with EU membership. A combination that matters for long-term mobility.",
      },
      {
        title: "No universal English test requirement",
        description:
          "Unlike the HCPC, CORU does not require an English language test in every case. Requirements depend on your registration board and training background.",
      },
    ],
    faq: [
      {
        question: "Is CORU registration required before I can be employed?",
        answer:
          "For professions with protected titles, registration is a legal precondition for practising in the role. Timing between registration and employment depends on your profession, and is something we sequence with you.",
      },
      {
        question: "Do I need to take an English language test for CORU?",
        answer:
          "Not universally. Unlike the HCPC, CORU's language requirements depend on your specific registration board and your qualification background. We confirm what applies to you as part of the eligibility check.",
      },
    ],
  },

  // ----------------------------------------------------------- New Zealand
  {
    slug: "new-zealand",
    country: "New Zealand",
    icon: "Compass",
    seoTitle: "Allied Health Jobs in New Zealand, Free Support",
    seoDescription:
      "Move to New Zealand as a physio, OT, radiographer, sonographer or medical lab scientist. Free registration support and free recruitment, no fees.",
    keywords: [
      "allied health jobs New Zealand",
      "physiotherapist jobs New Zealand",
      "occupational therapist jobs New Zealand",
      "radiographer jobs New Zealand",
      "sonographer jobs New Zealand",
      "medical laboratory scientist jobs New Zealand",
      "move to New Zealand allied health",
      "New Zealand healthcare jobs for UK professionals",
    ],
    heroEyebrow: "Destination · Free support",
    heroHeadline: "Allied health careers in New Zealand",
    heroSubheadline:
      "Free registration support and free recruitment for New Zealand's five most in-demand allied health professions: physiotherapists, occupational therapists, radiographers, sonographers and medical laboratory scientists. For graduates from the UK, Ireland, USA, Canada, South Africa and Australia.",
    cardTagline: "Top 5 allied health · Free support",
    intro: [
      "New Zealand actively recruits allied health professionals from overseas, and five professions are in particular demand: physiotherapy, occupational therapy, radiography, sonography and medical laboratory science. Its health practitioners are regulated under a single law, the Health Practitioners Competence Assurance Act, with a separate responsible authority for each profession. Before you can practise, that authority must register you and issue an annual practising certificate.",
      "That makes the first question simple: which authority assesses you? Physiotherapists apply to the Physiotherapy Board, occupational therapists to the Occupational Therapy Board, radiographers and sonographers to the Medical Radiation Technologists Board, and medical laboratory scientists to the Medical Sciences Council.",
      "Our support in New Zealand covers registration and recruitment, and it is free for candidates. We do not provide New Zealand immigration advice. Visa questions go to Immigration New Zealand or a licensed immigration adviser.",
    ],
    regulators: [
      {
        abbr: "PBNZ",
        name: "Physiotherapy Board of New Zealand",
        covers: "Physiotherapists, including overseas-qualified physios from the UK, Ireland, USA, Canada, South Africa and Australia.",
        href: "/services/nz-physiotherapist-registration",
      },
      {
        abbr: "OTBNZ",
        name: "Occupational Therapy Board of New Zealand",
        covers: "Occupational therapists across mental health, rehabilitation, older adults, paediatrics and community services.",
        href: "/services/nz-occupational-therapist-registration",
      },
      {
        abbr: "MRTB",
        name: "Medical Radiation Technologists Board",
        covers: "Radiographers (medical imaging technologists), including CT and MRI, and sonographers.",
        href: "/services/nz-radiographer-registration",
      },
      {
        abbr: "MSC",
        name: "Medical Sciences Council of New Zealand",
        covers: "Medical laboratory scientists, including UK-trained biomedical scientists.",
        href: "/services/nz-medical-laboratory-scientist-registration",
      },
    ],
    routesLabel: "Free support we provide",
    routesEyebrow: "Our support",
    routesTitle: "How we help you into New Zealand healthcare",
    routesDescription:
      "Registration and recruitment, run in parallel and free for candidates. Interview preparation if you are shortlisted.",
    visaRoutes: [
      {
        title: "Free registration support",
        description:
          "PBNZ, OTBNZ, MRTB and MSC applications prepared to each board's specification, with verifications started early.",
        href: "/services/nz-allied-health-registration",
      },
      {
        title: "Free recruitment",
        description:
          "Introductions to New Zealand healthcare employers, with the employer and terms set out before you decide. Interview preparation if you are shortlisted.",
        href: "/services/new-zealand-healthcare-recruitment",
      },
    ],
    notice:
      "We provide New Zealand registration and recruitment support only. We do not provide New Zealand immigration advice. For visa questions, use Immigration New Zealand or a licensed immigration adviser.",
    highlights: [
      {
        title: "One law, clear authorities",
        description:
          "Every regulated health profession sits under the same Act, each with its own registration authority. Once you know yours, the requirements are published and knowable.",
      },
      {
        title: "Open to six countries' graduates",
        description:
          "We welcome nurses, doctors and allied health professionals trained in the UK, Ireland, the USA, Canada, South Africa and Australia.",
      },
      {
        title: "Free from first call to first shift",
        description:
          "Registration support and recruitment cost candidates nothing. We are paid by employers, never by you.",
      },
      {
        title: "Ethical recruitment you can check",
        description:
          "We are listed on the NHS Employers Ethical Recruiters List and follow the UK Code of Practice for international recruitment.",
      },
    ],
    faq: [
      {
        question: "Can UK nurses work in New Zealand?",
        answer:
          "Yes. UK-registered nurses apply to the Nursing Council of New Zealand, which assesses each internationally qualified nurse individually and may require a competence assessment or examination. We provide free support through the whole application.",
      },
      {
        question: "Which professions do you support in New Zealand?",
        answer:
          "Registered nurses, doctors, physiotherapists, occupational therapists, radiographers, sonographers, medical laboratory scientists, psychologists, paramedics, dietitians, podiatrists and speech and language therapists.",
      },
      {
        question: "How much does your New Zealand support cost?",
        answer:
          "Nothing. Registration support and recruitment are free for candidates.",
      },
      {
        question: "Do you help with New Zealand visas?",
        answer:
          "No. We provide registration and recruitment support only, and do not give New Zealand immigration advice. Please use Immigration New Zealand or a licensed immigration adviser.",
      },
      {
        question: "I am registered in Australia. Is it easier?",
        answer:
          "Often, yes. Practitioners registered in Australia may be able to use trans-Tasman mutual recognition to register in New Zealand. Whether it applies depends on your profession and registration, which we confirm with you.",
      },
    ],
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((destination) => destination.slug === slug);
}
