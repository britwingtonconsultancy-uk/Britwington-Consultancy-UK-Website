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
      "Health and Care Worker visa",
      "healthcare jobs UK",
    ],
    seoDescription:
      "Build a healthcare career in the UK: HCPC, NMC and GMC registration, free ethical recruitment and Health and Care Worker visa guidance.",
    heroEyebrow: "Destination",
    heroHeadline: "Building a healthcare career in the United Kingdom",
    heroSubheadline:
      "Three regulators, one dedicated healthcare visa route, and one of the largest healthcare employers in the world. Here is how the pieces fit together.",
    intro: [
      "The United Kingdom recruits internationally across nursing, medicine and the allied health professions, and has a visa route created specifically for healthcare workers. For a qualified professional, it is one of the most structured routes available anywhere, provided you approach the stages in the right order.",
      "The structure is also what makes it unforgiving. Registration, employment and immigration are three separate systems with three separate sets of requirements, and each depends on the others. An application that is strong in isolation can still stall because it arrived at the wrong point in the sequence.",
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
    visaRoutes: [
      {
        title: "Health & Care Worker visa",
        description:
          "The dedicated route for eligible healthcare professionals with a job offer and Certificate of Sponsorship from a licensed UK employer.",
        href: "/services/uk-health-care-worker-visa",
      },
      {
        title: "UK Student visa",
        description:
          "For those entering UK healthcare through study, with a Confirmation of Acceptance for Studies from a licensed provider.",
        href: "/services/uk-student-visa",
      },
    ],
    highlights: [
      {
        title: "A visa route built for healthcare",
        description:
          "The Health and Care Worker visa exists specifically for this sector, rather than being a general work route that healthcare professionals have to fit themselves into.",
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
        question: "Do I need registration before applying for a UK visa?",
        answer:
          "In practice, yes for most roles. The Health and Care Worker visa requires a Certificate of Sponsorship from a licensed employer, and most healthcare employers require your professional registration to be in place or clearly in progress before they will issue one.",
      },
      {
        question: "Which regulator applies to me?",
        answer:
          "It depends on your profession: the NMC for nurses and midwives, the GMC for doctors, and the HCPC for allied health and science professions. If you are unsure which covers your role, our career guidance conversation is the place to start.",
      },
      {
        question: "Can my family come with me?",
        answer:
          "The Health and Care Worker visa route generally allows eligible dependants to apply alongside the main applicant. The specifics depend on your circumstances, and we can talk through what applies to you.",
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
    cardTagline: "CORU · Critical Skills · Free recruitment",
    keywords: [
      "work in Ireland as a nurse",
      "CORU registration",
      "healthcare jobs Ireland",
      "Critical Skills Employment Permit healthcare",
      "physiotherapy jobs Ireland",
      "move to Ireland healthcare",
    ],
    seoDescription:
      "A complete guide to building a healthcare career in Ireland, covering CORU registration, ethical recruitment and the Critical Skills Employment Permit.",
    heroEyebrow: "Destination",
    heroHeadline: "Building a healthcare career in Ireland",
    heroSubheadline:
      "A single multi-profession regulator, an employment permit designed around skills the country is actively short of, and an English-speaking EU member state.",
    intro: [
      "Ireland regulates health and social care professions through CORU, a single multi-profession regulator organised into profession-specific registration boards. For many international professionals it is a more consolidated system than the UK's, with one organisation rather than three.",
      "Ireland's Critical Skills Employment Permit is built around occupations the state has identified as being in demand, and a number of healthcare roles appear on that list. The permit is employer-linked, so a confirmed job offer comes before the immigration application, which shapes the order in which everything else has to happen.",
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
    visaRoutes: [
      {
        title: "Critical Skills Employment Permit",
        description:
          "For roles on Ireland's Critical Skills Occupations List, requiring a confirmed job offer from an Irish-registered employer.",
        href: "/services/ireland-critical-skills-visa",
      },
      {
        title: "Ireland Student visa",
        description:
          "For those entering Irish healthcare through study, with enrolment at a recognised provider and the required medical insurance.",
        href: "/services/ireland-student-visa",
      },
    ],
    highlights: [
      {
        title: "One regulator across professions",
        description:
          "CORU covers multiple health and social care professions through profession-specific boards, which makes the regulatory landscape simpler to navigate.",
      },
      {
        title: "A permit built around demand",
        description:
          "The Critical Skills Employment Permit is designed for occupations Ireland is actively short of, several of which are in healthcare.",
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
        question: "Do I need a job offer before applying to work in Ireland?",
        answer:
          "For the Critical Skills Employment Permit, yes. The permit is employer-linked, so a confirmed job offer from an Irish-registered employer has to be in place before the application can be submitted.",
      },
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
      {
        question: "Does my role qualify for the Critical Skills permit?",
        answer:
          "It depends on whether your specific occupation appears on Ireland's Critical Skills Occupations List, which is reviewed periodically. Confirming this is the first step of our eligibility assessment.",
      },
    ],
  },

  // ----------------------------------------------------------- New Zealand
  {
    slug: "new-zealand",
    country: "New Zealand",
    icon: "Compass",
    seoTitle: "Work in New Zealand: Nurses, Doctors & AHPs",
    seoDescription:
      "Move to New Zealand as a nurse, doctor or allied health professional. Free NCNZ, MCNZ and allied board registration support, and free recruitment.",
    keywords: [
      "work in New Zealand as a nurse",
      "move to New Zealand healthcare",
      "New Zealand healthcare jobs for UK professionals",
      "NCNZ registration",
      "MCNZ registration",
      "allied health jobs New Zealand",
      "nursing jobs New Zealand",
      "physiotherapy jobs New Zealand",
    ],
    heroEyebrow: "Destination · Free support",
    heroHeadline: "Building a healthcare career in New Zealand",
    heroSubheadline:
      "Free registration support with NCNZ, MCNZ and the allied health boards. Free recruitment into New Zealand roles. For graduates from the UK, Ireland, USA, Canada, South Africa and Australia.",
    cardTagline: "Free registration support · Free recruitment",
    intro: [
      "New Zealand recruits internationally across nursing, medicine and the allied health professions. Its health practitioners are regulated under a single law, the Health Practitioners Competence Assurance Act, with a separate responsible authority for each profession. Before you can practise, that authority must register you and issue an annual practising certificate.",
      "That makes the first question simple: which authority assesses you? Nurses apply to the Nursing Council of New Zealand, doctors to the Medical Council of New Zealand, and allied health professionals to their own board, from the Physiotherapy Board to the Medical Radiation Technologists Board. Speech and language therapists register through NZSTA.",
      "Our support in New Zealand covers registration and recruitment, and it is free for candidates. We do not provide New Zealand immigration advice. Visa questions go to Immigration New Zealand or a licensed immigration adviser.",
    ],
    regulators: [
      {
        abbr: "NCNZ",
        name: "Nursing Council of New Zealand",
        covers:
          "Registered nurses, including internationally qualified nurses from the UK, Ireland, USA, Canada, South Africa and Australia.",
        href: "/services/nz-nursing-registration",
      },
      {
        abbr: "MCNZ",
        name: "Medical Council of New Zealand",
        covers:
          "Doctors and international medical graduates, through several registration pathways depending on training and experience.",
        href: "/services/nz-medical-registration",
      },
      {
        abbr: "Allied",
        name: "Allied health boards",
        covers:
          "PBNZ (physiotherapy), OTBNZ (occupational therapy), MRTB (radiography and sonography), MSC (lab science), NZPB (psychology), Paramedic Council, Dietitians Board, Podiatrists Board and NZSTA.",
        href: "/services/nz-allied-health-registration",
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
          "NCNZ, MCNZ and allied health board applications prepared to each authority's specification, with verifications started early.",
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
