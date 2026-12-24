import type { Service } from "@/lib/types";

/**
 * New Zealand's five most in-demand allied health professions (business
 * priority, December 2026). One landing page each, built from a shared shape so
 * the five stay consistent.
 *
 * COMPLIANCE: registration and recruitment support only. No New Zealand
 * immigration advice. General regulator information only: no fees, processing
 * times or thresholds.
 */

type AlliedProfile = {
  slug: string;
  icon: string;
  profession: string; // singular, e.g. "physiotherapist"
  plural: string; // e.g. "physiotherapists"
  title: string;
  board: string;
  boardAbbr: string;
  scope: string; // how the board describes what you register in
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  specialities: string;
  boardNote: string;
  /** Answers the job title or country search people actually make. */
  titleFaq: { question: string; answer: string };
};

const SOURCE_COUNTRIES = "the UK, Ireland, the USA, Canada, South Africa and Australia";

function alliedService(p: AlliedProfile): Service {
  const Plural = p.plural.charAt(0).toUpperCase() + p.plural.slice(1);

  return {
    slug: p.slug,
    category: "new-zealand",
    region: "New Zealand",
    icon: p.icon,
    badge: "Free",
    title: p.title,
    shortDescription: `Free ${p.boardAbbr} registration support and free recruitment into New Zealand ${p.profession} roles. In high demand across the country.`,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
    heroEyebrow: `New Zealand · ${p.boardAbbr} · Free support`,
    heroHeadline: p.heroHeadline,
    heroSubheadline: `${Plural} are among the most sought-after allied health professionals in New Zealand. We provide free ${p.boardAbbr} registration support and free recruitment, for graduates from ${SOURCE_COUNTRIES}.`,
    overviewHeading: `How ${p.boardAbbr} registration works for overseas ${p.plural}`,
    overview: [
      `${Plural} in New Zealand are registered by the ${p.board} (${p.boardAbbr}) under the Health Practitioners Competence Assurance Act. You register ${p.scope}, and you need a current annual practising certificate before you can work.`,
      `${p.boardNote} Most overseas applicants are asked for verified qualifications, evidence of current registration and good standing, recent practice, and English language evidence where it applies. Practitioners registered in Australia may be able to use trans-Tasman mutual recognition.`,
      `We prepare your application to the Board's specification, start the slowest verifications first, and introduce you to New Zealand employers while it progresses. All of it is free for candidates.`,
    ],
    benefits: [
      {
        title: "In-demand profession",
        description: `New Zealand employers actively recruit ${p.plural} from overseas, across ${p.specialities}.`,
      },
      {
        title: "Free for candidates",
        description:
          "No registration support fees and no recruitment fees. We are paid by employers, never by you.",
      },
      {
        title: `Prepared for ${p.boardAbbr}`,
        description: `Your qualification, practice history and evidence presented the way the ${p.board} assesses them.`,
      },
      {
        title: "Ethical recruitment",
        description:
          "Listed on the NHS Employers Ethical Recruiters List. Employer and terms set out before you decide. Interview preparation if you are shortlisted.",
      },
    ],
    process: [
      {
        title: "Free eligibility check",
        description: `We review your ${p.profession} qualification, registration and recent practice against what ${p.boardAbbr} looks for.`,
      },
      {
        title: "Documents and verification",
        description:
          "Transcripts, course details, registration history and English evidence organised, with verifications requested early.",
      },
      {
        title: `${p.boardAbbr} application`,
        description:
          "Your application submitted correctly, with support through any assessment or request for further information.",
      },
      {
        title: "Matched with NZ employers",
        description: `Free recruitment into ${p.profession} roles that suit your experience and preferred region.`,
      },
      {
        title: "Offer and onboarding",
        description:
          "Interview preparation if you are shortlisted, then support through your offer and first weeks.",
      },
    ],
    requirements: [
      `A recognised qualification as a ${p.profession}`,
      "Current registration in your home country, where your profession is regulated there",
      "Recent professional practice",
      `English language evidence where ${p.boardAbbr} requires it`,
    ],
    faq: [
      {
        question: `Can UK ${p.plural} work in New Zealand?`,
        answer: `Yes. ${Plural} from ${SOURCE_COUNTRIES} regularly register with the ${p.board}. The Board assesses each applicant individually, so we start with a free eligibility check.`,
      },
      p.titleFaq,
      {
        question: "Is your support really free?",
        answer:
          "Yes. Registration support and recruitment are free for candidates. We never charge candidates for recruitment.",
      },
      {
        question: "Can I apply for jobs before I am registered?",
        answer:
          "Often, yes. Many employers will speak to you while your registration is in progress. We run both in parallel, with interview preparation if you are shortlisted.",
      },
      {
        question: "Do you help with New Zealand visas?",
        answer:
          "No. We provide registration and recruitment support only, and do not give New Zealand immigration advice. Please use Immigration New Zealand or a licensed immigration adviser.",
      },
    ],
    ctaHeadline: `Start your New Zealand ${p.profession} career, free`,
    ctaSubheadline: `Tell us about your qualification and experience. We will confirm your ${p.boardAbbr} route and start introducing you to employers.`,
    related: ["new-zealand-healthcare-recruitment", "nz-allied-health-registration"],
  };
}

export const nzAlliedServices: Service[] = [
  alliedService({
    slug: "nz-physiotherapist-registration",
    icon: "Activity",
    profession: "physiotherapist",
    plural: "physiotherapists",
    title: "Physiotherapists (PBNZ)",
    board: "Physiotherapy Board of New Zealand",
    boardAbbr: "PBNZ",
    scope: "in the physiotherapist scope of practice",
    seoTitle: "Physiotherapist Jobs in New Zealand, Free",
    seoDescription:
      "Physiotherapy jobs in New Zealand with free PBNZ registration support and free recruitment for UK, Irish, US, Canadian, SA and Australian physios.",
    heroHeadline: "Physiotherapist jobs in New Zealand, with free PBNZ support",
    specialities: "musculoskeletal, neurology, cardiorespiratory, older adults and community practice",
    boardNote:
      "The Board assesses overseas-qualified physiotherapists against the practice standards shared by New Zealand and Australia.",
    titleFaq: {
      question: "Is a physical therapist the same as a physiotherapist in New Zealand?",
      answer:
        "Yes, they are two names for the same profession. New Zealand uses the title physiotherapist, so if you trained as a physical therapist in the USA, look for physiotherapist jobs in New Zealand. PBNZ still assesses each application individually.",
    },
  }),
  alliedService({
    slug: "nz-occupational-therapist-registration",
    icon: "Hand",
    profession: "occupational therapist",
    plural: "occupational therapists",
    title: "Occupational Therapists (OTBNZ)",
    board: "Occupational Therapy Board of New Zealand",
    boardAbbr: "OTBNZ",
    scope: "in the occupational therapist scope of practice",
    seoTitle: "Occupational Therapist Jobs New Zealand",
    seoDescription:
      "Occupational therapy jobs in New Zealand with free OTBNZ registration support and free recruitment for UK, Irish, US, Canadian, SA and Australian OTs.",
    heroHeadline: "Occupational therapist jobs in New Zealand, with free OTBNZ support",
    specialities: "mental health, physical rehabilitation, older adults, paediatrics and community services",
    boardNote:
      "The Board assesses overseas-qualified occupational therapists against its competencies for registration, and some applicants complete a period of supervised or assessed practice.",
    titleFaq: {
      question: "Can I work as an OT in New Zealand if I trained in South Africa, the USA or Canada?",
      answer:
        "You can apply. OTBNZ has a shorter, abridged pathway for occupational therapists who qualified in, and are currently registered in, the UK, Ireland, Canada or South Africa. Other overseas qualifications, including those from the USA, are assessed individually.",
    },
  }),
  alliedService({
    slug: "nz-radiographer-registration",
    icon: "ScanLine",
    profession: "radiographer",
    plural: "radiographers",
    title: "Radiographers (MRTB)",
    board: "Medical Radiation Technologists Board",
    boardAbbr: "MRTB",
    scope: "as a medical imaging technologist, the New Zealand scope for diagnostic radiographers",
    seoTitle: "Radiographer Jobs in New Zealand, Free",
    seoDescription:
      "Radiographer and medical imaging technologist jobs in New Zealand, with free MRTB registration support and free recruitment. No candidate fees.",
    heroHeadline: "Radiographer jobs in New Zealand, with free MRTB support",
    specialities: "general X-ray, CT, MRI, mammography and interventional imaging",
    boardNote:
      "The Board assesses overseas-qualified radiographers for registration in the medical imaging technologist scope, with additional scopes for some modalities.",
    titleFaq: {
      question: "What are radiographers called in New Zealand?",
      answer:
        "Diagnostic radiographers are registered as medical imaging technologists, often shortened to MIT. If you are a radiographer in the UK, Ireland or South Africa, or a radiologic technologist in the USA, look for medical imaging technologist jobs in New Zealand.",
    },
  }),
  alliedService({
    slug: "nz-sonographer-registration",
    icon: "Waves",
    profession: "sonographer",
    plural: "sonographers",
    title: "Sonographers (MRTB)",
    board: "Medical Radiation Technologists Board",
    boardAbbr: "MRTB",
    scope: "in the sonographer scope of practice",
    seoTitle: "Sonographer Jobs in New Zealand, Free",
    seoDescription:
      "Sonographer jobs in New Zealand with free MRTB registration support and free recruitment for UK, Irish, US, Canadian, SA and Australian sonographers.",
    heroHeadline: "Sonographer jobs in New Zealand, with free MRTB support",
    specialities: "general, obstetric, vascular, musculoskeletal and cardiac ultrasound",
    boardNote:
      "The Board assesses overseas-qualified sonographers for registration in the sonographer scope of practice.",
    titleFaq: {
      question: "Is an ultrasound technician the same as a sonographer in New Zealand?",
      answer:
        "New Zealand uses the title sonographer. If your job title is ultrasound technician or ultrasound technologist, look for sonographer jobs in New Zealand. MRTB assesses whether your qualification and experience meet its requirements.",
    },
  }),
  alliedService({
    slug: "nz-medical-laboratory-scientist-registration",
    icon: "Microscope",
    profession: "medical laboratory scientist",
    plural: "medical laboratory scientists",
    title: "Medical Laboratory Scientists (MSC)",
    board: "Medical Sciences Council of New Zealand",
    boardAbbr: "MSC",
    scope: "in the medical laboratory scientist scope of practice",
    seoTitle: "Medical Lab Scientist Jobs New Zealand",
    seoDescription:
      "Medical laboratory scientist and biomedical scientist jobs in New Zealand, with free MSC registration support and free recruitment. No candidate fees.",
    heroHeadline: "Medical laboratory scientist jobs in New Zealand, with free MSC support",
    specialities: "haematology, biochemistry, microbiology, histology and transfusion science",
    boardNote:
      "The Council assesses overseas-qualified laboratory scientists, including UK biomedical scientists, for registration in the medical laboratory scientist scope.",
    titleFaq: {
      question: "What are biomedical scientists and medical technologists called in New Zealand?",
      answer:
        "The New Zealand title is medical laboratory scientist. If you are a biomedical scientist in the UK or a medical technologist in South Africa, look for medical laboratory scientist jobs in New Zealand. MSC assesses each qualification individually.",
    },
  }),
];
