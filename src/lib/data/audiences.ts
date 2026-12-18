import type { Audience } from "@/lib/types";

/**
 * Audience landing pages.
 *
 * These exist to match search intent — professionals search by their own job
 * title ("NMC registration for nurses") far more often than by service name —
 * and to give each profession a single entry point into the right route.
 */
export const audiences: Audience[] = [
  // ------------------------------------------------------------------ nurses
  {
    slug: "nurses",
    title: "Nurses & Midwives",
    plural: "nurses and midwives",
    icon: "HeartPulse",
    seoTitle: "Nursing Jobs UK, Ireland & New Zealand",
    seoDescription:
      "Free recruitment for nurses and midwives in the UK, Ireland and New Zealand. NMC, NMBI and free NCNZ registration support. No candidate fees, ever.",
    heroEyebrow: "For nurses & midwives",
    heroHeadline: "From your first application to your first shift",
    heroSubheadline:
      "Nursing and midwifery is the most heavily recruited healthcare field in the UK, Ireland and New Zealand, and the most tightly regulated. We guide you through registration and placement in the right order, and recruitment is free.",
    intro: [
      "Nurses and midwives are regulated by the Nursing and Midwifery Council (NMC) in the UK, the Nursing and Midwifery Board of Ireland (NMBI) in Ireland, and the Nursing Council of New Zealand (NCNZ) in New Zealand, where our registration support is free. Each route assesses your qualification, your recent clinical practice and your English language proficiency, and both can require competence testing depending on where you trained.",
      "The process has more moving parts than most professions: an application, document verification, English testing, health and character declarations, and (for many overseas-trained nurses in the UK) a two-part Test of Competence. Each stage depends on the one before it, which is why sequencing matters so much.",
    ],
    regulators: [
      {
        abbr: "NMC",
        label: "Nursing and Midwifery Council, United Kingdom",
        href: "/services/nmc-registration",
      },
      {
        abbr: "NMBI",
        label: "Nursing and Midwifery Board of Ireland",
        href: "/destinations/ireland",
      },
      {
        abbr: "NCNZ",
        label: "Nursing Council of New Zealand, free support",
        href: "/services/nz-nursing-registration",
      },
    ],
    pathway: [
      {
        title: "Confirm your route",
        description:
          "UK, Ireland or New Zealand, and which regulator applies. Where you trained affects both the requirements and the likely timeline.",
      },
      {
        title: "English language evidence",
        description:
          "IELTS or OET to the standard your regulator requires, often the stage that determines how quickly everything else can move.",
      },
      {
        title: "Registration application",
        description:
          "Qualification evidence, clinical practice hours, identity documents and health and character declarations, prepared to specification.",
      },
      {
        title: "Competence testing where required",
        description:
          "For many overseas-trained nurses in the UK, a computer-based test followed by an OSCE. We help you know what to expect.",
      },
      {
        title: "Placement and sponsorship",
        description:
          "With registration in place or clearly in progress, we match you to employers and support the Certificate of Sponsorship stage.",
      },
      {
        title: "Visa and arrival",
        description:
          "Health and Care Worker visa for the UK, or a Critical Skills Employment Permit for Ireland, aligned to your start date.",
      },
    ],
    considerations: [
      {
        title: "Recent practice hours matter",
        description:
          "Both regulators look at how recently you have practised, not only what you qualified in. A long gap can require additional evidence.",
      },
      {
        title: "English testing is often the bottleneck",
        description:
          "Test availability and score validity periods shape your whole timeline. Starting here is usually the right call.",
      },
      {
        title: "Midwifery is assessed separately",
        description:
          "Midwifery registration is not automatic for registered nurses. The two are distinct parts of the register with distinct requirements.",
      },
      {
        title: "Your registration usually comes first",
        description:
          "Most employers want your registration in place, or demonstrably in progress, before issuing sponsorship.",
      },
    ],
    services: [
      "nmc-registration",
      "nz-nursing-registration",
      "healthcare-recruitment",
      "new-zealand-healthcare-recruitment",
      "uk-health-care-worker-visa",
      "interview-preparation",
    ],
    faq: [
      {
        question: "Do I need to pass the OSCE before I can work in the UK?",
        answer:
          "Many overseas-trained nurses complete the computer-based test before arriving and the OSCE after arriving in the UK, often with employer support. Whether it applies to you depends on your qualification, where you trained and your registration route.",
      },
      {
        question: "Can I apply to both the UK and Ireland at the same time?",
        answer:
          "You can, though the two are separate applications to separate regulators with separate fees and evidence requirements. We usually recommend deciding on a primary destination first. That is exactly what our career guidance conversation is for.",
      },
      {
        question: "Is IELTS or OET better for nurses?",
        answer:
          "Both are accepted by the NMC at defined minimum scores. OET is healthcare-specific and many nurses find its content more familiar; IELTS is more widely available in some countries. The right choice depends on your circumstances rather than on which is inherently easier.",
      },
    ],
  },

  // ----------------------------------------------------------------- doctors
  {
    slug: "doctors",
    title: "Doctors & Physicians",
    plural: "doctors and general physicians",
    icon: "Stethoscope",
    seoTitle: "Doctor Jobs in the UK & New Zealand",
    seoDescription:
      "GMC registration support and free MCNZ registration support for doctors. Free, ethical recruitment into UK and New Zealand medical roles. No candidate fees.",
    heroEyebrow: "For doctors & physicians",
    heroHeadline: "A clear route to practising medicine in the UK",
    heroSubheadline:
      "GMC registration is a demanding process with several possible routes, and choosing the wrong one costs time you cannot recover. We help you identify the right pathway and evidence it properly.",
    intro: [
      "The General Medical Council maintains the register of doctors licensed to practise in the UK and sets the standards for medical education, training and conduct. For international medical graduates, registration means demonstrating a recognised primary medical qualification, English language proficiency, and completion of internship or foundation-level training.",
      "There is more than one route onto the register, and they are not equally suited to every background. The PLAB route is the most common, but recognised postgraduate qualifications and other pathways can apply depending on where and what you trained in. Identifying the right route at the outset is the single most valuable decision in the process.",
    ],
    regulators: [
      {
        abbr: "GMC",
        label: "General Medical Council, United Kingdom",
        href: "/services/gmc-registration",
      },
      {
        abbr: "MCNZ",
        label: "Medical Council of New Zealand, free support",
        href: "/services/nz-medical-registration",
      },
    ],
    pathway: [
      {
        title: "Route identification",
        description:
          "We assess your primary medical qualification, postgraduate training and experience to establish which GMC route genuinely fits.",
      },
      {
        title: "English language evidence",
        description:
          "IELTS Academic or OET to the GMC's defined minimum scores, with guidance on which suits your circumstances.",
      },
      {
        title: "Assessments where applicable",
        description:
          "Where your route requires PLAB, we help you understand the structure, sequencing and what each part assesses.",
      },
      {
        title: "Application and verification",
        description:
          "Your qualification and employment history are verified directly with your medical school and former employers. A stage that stalls without preparation.",
      },
      {
        title: "Registration and licence to practise",
        description:
          "On approval you receive GMC registration with a licence to practise medicine in the UK.",
      },
      {
        title: "Placement and sponsorship",
        description:
          "We match you to opportunities and support the Certificate of Sponsorship and visa stages through to your start date.",
      },
    ],
    considerations: [
      {
        title: "Your route determines everything else",
        description:
          "Timeline, cost and assessment requirements all follow from which registration route applies. This decision comes first.",
      },
      {
        title: "Verification takes longer than people expect",
        description:
          "Credential verification runs through your medical school and past employers. Institutions vary widely in how quickly they respond.",
      },
      {
        title: "Internship evidence is scrutinised",
        description:
          "Evidence of completed internship or foundation training is examined closely and must be documented precisely.",
      },
      {
        title: "A postgraduate degree is not required",
        description:
          "It is not a mandatory condition of GMC registration, though it may strengthen specific job applications and can affect your route.",
      },
    ],
    services: [
      "gmc-registration",
      "nz-medical-registration",
      "healthcare-recruitment",
      "uk-health-care-worker-visa",
      "interview-preparation",
      "career-guidance",
    ],
    faq: [
      {
        question: "Do all international doctors have to sit PLAB?",
        answer:
          "No. PLAB is the most common route for international medical graduates, but recognised postgraduate qualifications and other pathways can provide alternatives depending on your training. Establishing which applies to you is the first thing we look at.",
      },
      {
        question: "How long does GMC registration take?",
        answer:
          "It varies considerably by route and by how quickly your medical school and former employers respond to verification requests. The stages within your control (complete documentation, correct evidence, timely English testing) are where preparation makes the most difference.",
      },
      {
        question: "Can I start applying for jobs before I am registered?",
        answer:
          "You can begin conversations, but most UK employers need your GMC registration in place or clearly in progress before issuing a Certificate of Sponsorship. We generally run the two in parallel with registration leading.",
      },
    ],
  },

  // --------------------------------------------------- allied health professionals
  {
    slug: "allied-health-professionals",
    title: "Allied Health Professionals",
    plural: "allied health professionals",
    icon: "ClipboardCheck",
    seoTitle: "Allied Health Jobs UK, Ireland & New Zealand",
    seoDescription:
      "HCPC, CORU and free New Zealand board registration support for physiotherapists, OTs, radiographers, lab scientists and paramedics. Free recruitment.",
    heroEyebrow: "For allied health professionals",
    heroHeadline: "Specialist routes for specialist professions",
    heroSubheadline:
      "Physiotherapy, radiography, biomedical science, occupational therapy, dietetics, speech and language therapy, paramedic practice. Each is assessed against its own standards. Generic advice does not serve any of them well.",
    intro: [
      "Allied health professions are regulated by the Health and Care Professions Council in the UK, by CORU in Ireland, and in New Zealand by a dedicated board for each profession (PBNZ, OTBNZ, MRTB, MSC, NZPB and others), where our registration support is free. All of them protect professional titles: you cannot practise under a protected title, or in most cases be employed in the role at all, until you are on the register.",
      "What makes these professions distinct is that assessment is profession-specific. The standards of proficiency for a radiographer are not the standards for a dietitian, and an application that reads as generic will attract requests for further information. Evidencing your training and clinical experience against the correct standards is the substance of a strong application.",
    ],
    regulators: [
      {
        abbr: "HCPC",
        label: "Health and Care Professions Council, United Kingdom",
        href: "/services/hcpc-registration",
      },
      {
        abbr: "CORU",
        label: "Health and social care regulation, Ireland",
        href: "/services/coru-registration",
      },
      {
        abbr: "NZ boards",
        label: "New Zealand allied health boards, free support",
        href: "/services/nz-allied-health-registration",
      },
    ],
    pathway: [
      {
        title: "Profession and regulator check",
        description:
          "Confirm which regulator covers your profession in your chosen country, and which registration board assesses it.",
      },
      {
        title: "Qualification equivalence review",
        description:
          "We assess how your training maps to the standards of proficiency for your specific profession before you apply.",
      },
      {
        title: "Evidence preparation",
        description:
          "Certificates, transcripts, clinical experience records and references, organised against the criteria your assessors will use.",
      },
      {
        title: "Application and personal statement",
        description:
          "Presenting your training and experience clearly against profession-specific standards, which is where most applications are won or lost.",
      },
      {
        title: "Verification and regulator liaison",
        description:
          "Qualification verification with your awarding institution, and responses to any further-information requests.",
      },
      {
        title: "Placement and visa",
        description:
          "With registration secured, we move into recruitment and support the visa or permit route that applies.",
      },
    ],
    considerations: [
      {
        title: "Protected titles are legally enforced",
        description:
          "Using a protected title without registration is an offence in both jurisdictions. Registration is not a formality. It is the precondition for practising.",
      },
      {
        title: "Assessment is profession-specific",
        description:
          "Each profession has its own standards of proficiency. Evidence has to be presented against yours, not against a general template.",
      },
      {
        title: "Equivalence gaps can be addressed",
        description:
          "If your training is not assessed as fully equivalent, regulators may request further evidence or a period of adaptation. That is a route, not a refusal.",
      },
      {
        title: "The two registers differ",
        description:
          "HCPC and CORU cover overlapping but not identical professions, and assess them differently. Confirm your profession is regulated where you intend to work.",
      },
    ],
    services: [
      "hcpc-registration",
      "coru-registration",
      "nz-allied-health-registration",
      "healthcare-recruitment",
      "uk-health-care-worker-visa",
      "ireland-critical-skills-visa",
    ],
    faq: [
      {
        question: "Which professions does the HCPC regulate?",
        answer:
          "The HCPC regulates a range of allied health and science professions including physiotherapists, radiographers, biomedical scientists, occupational therapists, dietitians, speech and language therapists, operating department practitioners, practitioner psychologists, orthotists, prosthetists and paramedics. Check the current register for the definitive list, as the professions covered are reviewed over time.",
      },
      {
        question: "Is CORU registration easier than HCPC?",
        answer:
          "Neither is straightforwardly easier. They are different. The requirements, evidence and assessment criteria vary by profession and by registration board, and a profession that is well served by one route may face a longer path through the other.",
      },
      {
        question: "What happens if my qualification is not assessed as equivalent?",
        answer:
          "Regulators can request additional evidence, a period of adaptation, or further assessment. This is a normal part of the process for international applicants rather than a rejection, and we help you understand and respond to what is being asked.",
      },
    ],
  },

  // ---------------------------------------------------------------- students
  {
    slug: "students",
    title: "Healthcare Students",
    plural: "healthcare students",
    icon: "GraduationCap",
    seoTitle: "Study Routes for Healthcare Students",
    seoDescription:
      "Student visa guidance for healthcare study in the UK and Ireland, with advice on choosing courses that support future HCPC, NMC, GMC or CORU registration.",
    heroEyebrow: "For healthcare students",
    heroHeadline: "Choose the course that leads where you want to go",
    heroSubheadline:
      "A study route into the UK or Ireland can be the strongest long-term path into a healthcare career, but only if the course you choose supports the registration you will eventually need.",
    intro: [
      "Studying in the UK or Ireland gives you local qualifications, local clinical exposure and a much shorter path to professional registration than most international routes. It is also a significant financial commitment, and the value of that commitment depends heavily on the course you choose.",
      "The decision that matters most is made before you apply: whether your intended course is recognised by the regulator for the profession you want to enter. A course that does not support your eventual registration can leave you qualified but unable to practise in your chosen role. We help you look ahead to that before you commit.",
    ],
    regulators: [
      {
        abbr: "HCPC",
        label: "For allied health professions, United Kingdom",
        href: "/services/hcpc-registration",
      },
      {
        abbr: "NMC",
        label: "For nursing and midwifery, United Kingdom",
        href: "/services/nmc-registration",
      },
      {
        abbr: "CORU",
        label: "For health and social care, Ireland",
        href: "/services/coru-registration",
      },
    ],
    pathway: [
      {
        title: "Career destination first",
        description:
          "Decide which profession you want to register in. Everything about course selection follows from that answer.",
      },
      {
        title: "Course and institution selection",
        description:
          "Identify courses at licensed providers that support your intended registration route, rather than only your subject interest.",
      },
      {
        title: "Offer and acceptance",
        description:
          "Secure your offer and the confirmation document your visa route needs. A CAS in the UK, or proof of enrolment in Ireland.",
      },
      {
        title: "Financial and insurance evidence",
        description:
          "Assemble the funds evidence each route requires, plus private medical insurance for the Irish route.",
      },
      {
        title: "Visa application",
        description:
          "Submit an application that matches your course documentation precisely, then complete biometrics where required.",
      },
      {
        title: "Planning your route to registration",
        description:
          "Before you graduate, map how your qualification converts into registration and a work route, well ahead of your course ending.",
      },
    ],
    considerations: [
      {
        title: "Not every course leads to registration",
        description:
          "A healthcare-adjacent degree is not automatically a route onto a professional register. Confirm recognition before you accept an offer.",
      },
      {
        title: "Your documents must match exactly",
        description:
          "Visa applications are assessed against your CAS or enrolment confirmation. Any inconsistency causes delay or refusal.",
      },
      {
        title: "Financial evidence has strict rules",
        description:
          "Both routes specify the amount, the form and the period the funds must be held. The detail matters more than the total.",
      },
      {
        title: "Plan your post-study route early",
        description:
          "Transitioning from study to work has its own requirements and timing. Starting in your final term is usually too late.",
      },
    ],
    services: [
      "uk-student-visa",
      "ireland-student-visa",
      "career-guidance",
      "hcpc-registration",
      "nmc-registration",
    ],
    faq: [
      {
        question: "Will studying in the UK guarantee me registration afterwards?",
        answer:
          "No. Registration depends on the specific course being recognised by the relevant regulator for your profession. This is precisely why course selection needs to be made with your eventual registration in view rather than afterwards.",
      },
      {
        question: "Can I work while I study?",
        answer:
          "Most students on both routes can work part-time during term and, in the UK, full-time during holidays, subject to conditions set by the immigration authority and your course level. Confirm the conditions attached to your specific permission.",
      },
      {
        question: "Can I switch to a work visa after I graduate?",
        answer:
          "Many healthcare graduates move onto a work route once they have a qualifying job offer. The requirements and timing differ between the UK and Ireland, and it is worth planning this well before your course ends.",
      },
    ],
  },
];

export function getAudienceBySlug(slug: string): Audience | undefined {
  return audiences.find((audience) => audience.slug === slug);
}
