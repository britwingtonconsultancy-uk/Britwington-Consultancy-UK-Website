import type { Service } from "@/lib/types";
import { nzAlliedServices } from "@/lib/data/services-nz-allied";

/**
 * New Zealand services.
 *
 * COMPLIANCE: Britwington provides New Zealand registration and recruitment
 * support only. Nothing in this file may describe, imply or offer New Zealand
 * immigration advice (Immigration Advisers Licensing Act 2007). Visa questions
 * are always referred to Immigration New Zealand or a licensed adviser.
 *
 * Content describes regulator processes in general terms only: no fees,
 * processing times or thresholds, which change.
 */
const nzSupportServices: Service[] = [
  // --------------------------------------------------------------- NCNZ
  {
    slug: "nz-nursing-registration",
    category: "new-zealand",
    hidden: true, // not a priority for now: page kept, not featured
    region: "New Zealand",
    icon: "HeartPulse",
    badge: "Free",
    title: "NZ Nursing Registration (NCNZ)",
    navLabel: "NCNZ Nursing Registration",
    shortDescription:
      "Free, end-to-end support for internationally qualified registered nurses applying to the Nursing Council of New Zealand.",
    seoTitle: "NCNZ Registration Support for Overseas Nurses",
    seoDescription:
      "Free NCNZ registration support for UK, Irish, US, Canadian, South African and Australian nurses. Work as a registered nurse in New Zealand, no fees.",
    keywords: [
      "NCNZ registration",
      "Nursing Council of New Zealand registration",
      "nursing jobs in New Zealand",
      "UK nurse moving to New Zealand",
      "registered nurse New Zealand overseas",
      "internationally qualified nurse New Zealand",
      "how to become a nurse in New Zealand",
      "free nurse recruitment New Zealand",
    ],
    heroEyebrow: "New Zealand Registration · Free",
    heroHeadline: "Registered nurse in New Zealand, with free support at every step",
    heroSubheadline:
      "The Nursing Council of New Zealand assesses every internationally qualified nurse before they can practise. We prepare your application properly, and our support costs you nothing.",
    overviewHeading: "How NCNZ registration works for international nurses",
    overview: [
      "The Nursing Council of New Zealand (NCNZ) regulates registered nurses under the Health Practitioners Competence Assurance Act. Before you can practise as a registered nurse in New Zealand, the Council must be satisfied that your education, registration history and recent practice meet its standards, and you must hold a current annual practising certificate.",
      "For internationally qualified nurses, that means an eligibility assessment of your qualification and registration, evidence of English language proficiency where it applies, and a competence assessment or examination where the Council requires one. Applications that arrive complete and correctly verified move through this far more smoothly than those that do not.",
      "Our NCNZ support is free for candidates. We organise your documents to the Council's specification, sequence the verifications that take longest, and connect you with New Zealand employers once your registration is in progress.",
    ],
    benefits: [
      {
        title: "Free for nurses, always",
        description:
          "We never charge candidates for registration support or recruitment. Our fees, where any apply, are paid by employers.",
      },
      {
        title: "Documents right the first time",
        description:
          "Qualification, registration and practice evidence prepared to NCNZ's specification, so your file is not held up by requests for more information.",
      },
      {
        title: "Verification started early",
        description:
          "Third-party verifications from universities and regulators are usually the slowest stage. We set them up at the start, not the end.",
      },
      {
        title: "Registration and recruitment together",
        description:
          "While your NCNZ application progresses, we introduce you to suitable New Zealand nursing roles, with interview preparation if you are shortlisted.",
      },
    ],
    process: [
      {
        title: "Free eligibility check",
        description:
          "We review your nursing qualification, current registration and recent clinical practice to confirm how NCNZ is likely to assess you.",
      },
      {
        title: "Document preparation",
        description:
          "Certificates, transcripts, registration history and identity documents organised to the Council's exact requirements.",
      },
      {
        title: "Verification and English evidence",
        description:
          "Third-party verifications requested early, and your English language evidence confirmed where it is required.",
      },
      {
        title: "Application and assessment",
        description:
          "Your application submitted correctly, then support through any competence assessment or examination NCNZ asks you to complete.",
      },
      {
        title: "Matched with NZ employers",
        description:
          "Free recruitment into New Zealand nursing roles, with the employer, location and terms set out before you decide.",
      },
    ],
    requirements: [
      "A nursing qualification and current registration as a nurse in your home country",
      "Recent clinical practice as a registered nurse",
      "English language evidence where NCNZ requires it",
      "Identity documents and certified copies of qualifications",
    ],
    faq: [
      {
        question: "Do you charge nurses for NCNZ registration support?",
        answer:
          "No. Our New Zealand registration support and our recruitment service are both free for candidates. We are listed on the NHS Employers Ethical Recruiters List and we never charge candidates for recruitment.",
      },
      {
        question: "Can UK and Irish nurses register in New Zealand?",
        answer:
          "Yes. Nurses registered in the UK, Ireland, the USA, Canada, South Africa and Australia regularly apply to the Nursing Council of New Zealand. The Council assesses each applicant individually, so we start with a free eligibility check of your qualification and practice history.",
      },
      {
        question: "Will I need to sit an exam or competence assessment?",
        answer:
          "It depends on how NCNZ assesses your qualification and registration history, and the Council's requirements change over time. We confirm what applies to you at the eligibility stage and prepare you for it.",
      },
      {
        question: "Do you help with New Zealand visas?",
        answer:
          "No. We provide registration and recruitment support only, and we do not give New Zealand immigration advice. For visa questions, please use Immigration New Zealand or a licensed immigration adviser.",
      },
      {
        question: "Can I apply for New Zealand nursing jobs before I am registered?",
        answer:
          "Often, yes. Many employers will consider you while your NCNZ application is in progress. We run registration and recruitment in parallel, and offer interview preparation if you are shortlisted.",
      },
    ],
    ctaHeadline: "Start your NCNZ registration, free",
    ctaSubheadline:
      "Tell us about your nursing qualification and experience. We will confirm your route to New Zealand registration at no cost to you.",
    related: ["new-zealand-healthcare-recruitment", "nz-allied-health-registration", "nz-medical-registration"],
  },

  // --------------------------------------------------------------- MCNZ
  {
    slug: "nz-medical-registration",
    category: "new-zealand",
    hidden: true, // not a priority for now: page kept, not featured
    region: "New Zealand",
    icon: "Stethoscope",
    badge: "Free",
    title: "NZ Medical Registration (MCNZ)",
    navLabel: "MCNZ Medical Registration",
    shortDescription:
      "Free support for doctors and international medical graduates applying to the Medical Council of New Zealand.",
    seoTitle: "MCNZ Registration Support for Doctors",
    seoDescription:
      "Free MCNZ registration support for UK, Irish and international doctors. Find the right Medical Council of New Zealand pathway and NZ doctor jobs, no fees.",
    keywords: [
      "MCNZ registration",
      "Medical Council of New Zealand registration",
      "doctor jobs New Zealand",
      "UK doctor moving to New Zealand",
      "international medical graduate New Zealand",
      "GP jobs New Zealand",
      "comparable health system pathway",
      "work as a doctor in New Zealand",
    ],
    heroEyebrow: "New Zealand Registration · Free",
    heroHeadline: "Practise medicine in New Zealand, on the right registration pathway",
    heroSubheadline:
      "The Medical Council of New Zealand offers several pathways for international doctors. Choosing the right one is the most important decision you make, and our support with it is free.",
    overviewHeading: "How MCNZ registration works for international doctors",
    overview: [
      "The Medical Council of New Zealand (MCNZ) registers doctors under the Health Practitioners Competence Assurance Act. International medical graduates apply through one of several registration pathways, and the right pathway depends on where you trained, where you have practised, and your level of seniority.",
      "Doctors who have trained or worked in health systems the Council recognises as comparable, which can include the UK and Ireland, may have more direct routes available. Other doctors may need to pass an examination before registration. Supervision requirements in your first period of practice also vary by pathway.",
      "We help you identify the pathway that fits your training and experience, prepare your evidence for it, and introduce you to New Zealand employers. Doctors never pay us for registration support or recruitment.",
    ],
    benefits: [
      {
        title: "Pathway chosen carefully",
        description:
          "We map your training and practice history against the Council's pathways before you apply, so you start on the right one.",
      },
      {
        title: "Free for doctors",
        description:
          "No candidate fees for registration support or recruitment. Ever.",
      },
      {
        title: "Evidence assembled properly",
        description:
          "Primary source verification, certificates of good standing and practice history organised in the order the Council needs them.",
      },
      {
        title: "Roles that suit your pathway",
        description:
          "We match you with New Zealand employers whose roles fit your registration pathway and any supervision it requires.",
      },
    ],
    process: [
      {
        title: "Free pathway assessment",
        description:
          "We review your medical degree, postgraduate training and practice history to identify the MCNZ pathways open to you.",
      },
      {
        title: "Verification and good standing",
        description:
          "Primary source verification and certificates of good standing from every regulator you have held registration with, requested early.",
      },
      {
        title: "Application preparation",
        description:
          "Your MCNZ application assembled against the requirements of your chosen pathway.",
      },
      {
        title: "Recruitment and interviews",
        description:
          "Introductions to New Zealand employers, with interview preparation if you are shortlisted.",
      },
      {
        title: "Offer and onboarding",
        description:
          "Support through your offer, supervision arrangements and first weeks in practice.",
      },
    ],
    requirements: [
      "A primary medical qualification recognised by the Medical Council of New Zealand",
      "Current or recent registration and practice as a doctor",
      "Certificates of good standing from previous regulators",
      "English language evidence where the Council requires it",
    ],
    faq: [
      {
        question: "Can UK doctors work in New Zealand?",
        answer:
          "Yes. Doctors from the UK and Ireland regularly register with the Medical Council of New Zealand, and some may qualify for pathways designed for doctors from comparable health systems. The pathway that applies depends on your training and experience, which is what our free assessment confirms.",
      },
      {
        question: "Is your support free for doctors?",
        answer:
          "Yes. We never charge candidates for registration support or recruitment. We are listed on the NHS Employers Ethical Recruiters List.",
      },
      {
        question: "Will I be supervised when I start?",
        answer:
          "Many registration pathways include a period of supervised practice. The arrangement depends on your pathway and your employer, and we factor it into the roles we put forward.",
      },
      {
        question: "Do you provide New Zealand visa advice?",
        answer:
          "No. We support registration and recruitment only and do not give New Zealand immigration advice. Please use Immigration New Zealand or a licensed immigration adviser for visa questions.",
      },
    ],
    ctaHeadline: "Find your MCNZ pathway, free",
    ctaSubheadline:
      "Share your medical training and experience. We will set out the New Zealand registration pathways open to you, at no cost.",
    related: ["new-zealand-healthcare-recruitment", "nz-nursing-registration", "nz-allied-health-registration"],
  },

  // ------------------------------------------------------- Allied health
  {
    slug: "nz-allied-health-registration",
    category: "new-zealand",
    hidden: true, // overview page, linked from menus rather than the grids
    region: "New Zealand",
    icon: "Users",
    badge: "Free",
    title: "All NZ Allied Health Professions",
    navLabel: "All allied health professions",
    shortDescription:
      "Free registration support with New Zealand's allied health boards: physiotherapy, occupational therapy, radiography, sonography, lab science, psychology, paramedicine, dietetics, podiatry and speech-language therapy.",
    seoTitle: "NZ Allied Health Registration Support, Free",
    seoDescription:
      "Free NZ registration support for physiotherapists, OTs, radiographers, sonographers, lab scientists, psychologists, paramedics and more. No fees.",
    keywords: [
      "physiotherapist jobs New Zealand",
      "Physiotherapy Board of New Zealand registration",
      "occupational therapist New Zealand registration",
      "radiographer jobs New Zealand",
      "sonographer jobs New Zealand",
      "MRTB registration",
      "medical laboratory scientist New Zealand",
      "psychologist registration New Zealand",
      "paramedic jobs New Zealand",
      "allied health jobs New Zealand",
    ],
    heroEyebrow: "New Zealand Registration · Free",
    heroHeadline: "Allied health careers in New Zealand, with free registration support",
    heroSubheadline:
      "Each allied health profession in New Zealand has its own registration authority. We know which one assesses you, what it expects, and how to prepare your application. Free for candidates.",
    overviewHeading: "Which New Zealand board regulates your profession?",
    overview: [
      "Most allied health professions in New Zealand are regulated under the Health Practitioners Competence Assurance Act, each by its own responsible authority: the Physiotherapy Board, the Occupational Therapy Board, the Medical Radiation Technologists Board (radiographers and sonographers), the Medical Sciences Council (medical laboratory scientists), the Psychologists Board, the Paramedic Council, the Dietitians Board and the Podiatrists Board. Speech and language therapists are registered through the New Zealand Speech-language Therapists' Association (NZSTA).",
      "Each authority assesses overseas qualifications against its own standards, and most require evidence of English proficiency, recent practice and good standing. Practitioners registered in Australia may be able to use trans-Tasman mutual recognition. You must hold a current annual practising certificate to practise.",
      "We identify your board, prepare your evidence to its specification and connect you with New Zealand employers. All of it is free for candidates.",
    ],
    benefits: [
      {
        title: "Ten professions, one team",
        description:
          "Physiotherapy, OT, radiography, sonography, lab science, psychology, paramedicine, dietetics, podiatry and speech-language therapy, each prepared against its own board.",
      },
      {
        title: "Free for candidates",
        description:
          "We never charge candidates for registration support or recruitment.",
      },
      {
        title: "Board-specific preparation",
        description:
          "Qualification comparisons, competency evidence and practice history presented the way your board assesses them.",
      },
      {
        title: "Straight into recruitment",
        description:
          "Introductions to New Zealand employers as your registration progresses, with interview preparation if you are shortlisted.",
      },
    ],
    process: [
      {
        title: "Identify your board",
        description:
          "We confirm which New Zealand registration authority covers your profession and which of its pathways fits you.",
      },
      {
        title: "Free eligibility review",
        description:
          "Your qualification, registration and practice history reviewed against the board's standards.",
      },
      {
        title: "Evidence preparation",
        description:
          "Transcripts, course outlines, verification and English language evidence organised to the board's requirements.",
      },
      {
        title: "Application support",
        description:
          "Your application submitted correctly, with support through any assessment or further-information request.",
      },
      {
        title: "Matched with NZ employers",
        description:
          "Free recruitment into roles that fit your profession, specialism and preferred region.",
      },
    ],
    requirements: [
      "A qualification in your allied health profession",
      "Current registration in your home country, where your profession is regulated there",
      "Recent professional practice",
      "English language evidence where your board requires it",
    ],
    faq: [
      {
        question: "Which allied health professions do you support in New Zealand?",
        answer:
          "Physiotherapists (PBNZ), occupational therapists (OTBNZ), radiographers and sonographers (MRTB), medical laboratory scientists (MSC), psychologists (NZPB), paramedics (Paramedic Council), dietitians (Dietitians Board), podiatrists (Podiatrists Board) and speech and language therapists (NZSTA).",
      },
      {
        question: "Is the support really free?",
        answer:
          "Yes. Registration support and recruitment are free for candidates. We are listed on the NHS Employers Ethical Recruiters List and we never charge candidates for recruitment.",
      },
      {
        question: "I am registered with the HCPC. Does that help?",
        answer:
          "Your HCPC registration and UK practice history are useful evidence, but each New Zealand board makes its own assessment. We use your existing registration to prepare the strongest possible application.",
      },
      {
        question: "Do you help with New Zealand visas?",
        answer:
          "No. We provide registration and recruitment support only, and do not give New Zealand immigration advice. For visa questions, use Immigration New Zealand or a licensed immigration adviser.",
      },
    ],
    ctaHeadline: "Find your New Zealand board, free",
    ctaSubheadline:
      "Tell us your profession and qualification. We will confirm your registration route and start introducing you to New Zealand employers.",
    related: ["nz-physiotherapist-registration", "nz-radiographer-registration", "new-zealand-healthcare-recruitment"],
  },

  // ---------------------------------------------------------- NZ recruitment
  {
    slug: "new-zealand-healthcare-recruitment",
    category: "new-zealand",
    region: "New Zealand",
    icon: "Briefcase",
    badge: "Free",
    title: "New Zealand Healthcare Jobs",
    shortDescription:
      "Free, ethical recruitment into New Zealand allied health roles: physiotherapy, OT, radiography, sonography and lab science, plus nursing and medicine.",
    seoTitle: "New Zealand Healthcare Jobs, Free Recruitment",
    seoDescription:
      "Nursing, doctor and allied health jobs in New Zealand. Free ethical recruitment and free NZ registration support for UK, Irish, US, Canadian and SA graduates.",
    keywords: [
      "healthcare jobs New Zealand",
      "nursing jobs New Zealand",
      "work in New Zealand as a nurse",
      "allied health jobs New Zealand",
      "doctor jobs New Zealand",
      "healthcare recruitment agency New Zealand",
      "free healthcare recruitment",
      "move to New Zealand healthcare",
      "jobs in New Zealand for UK nurses",
    ],
    heroEyebrow: "New Zealand Recruitment · Free",
    heroHeadline: "Allied health careers in New Zealand start here",
    heroSubheadline:
      "Free recruitment and free registration support for nurses, doctors and allied health professionals. No candidate fees, ever, from a recruiter listed on the NHS Employers Ethical Recruiters List.",
    overviewHeading: "Ethical recruitment into New Zealand healthcare",
    overview: [
      "We recruit registered nurses, doctors and allied health professionals into roles with New Zealand healthcare employers. Candidates never pay us: recruitment is free, and so is our New Zealand registration support.",
      "We welcome graduates and experienced professionals from the UK, Ireland, the USA, Canada, South Africa and Australia. Registration and recruitment run in parallel, so you can be talking to employers while your registration progresses.",
      "Every opportunity comes with the employer, location and terms set out before you commit. If you are shortlisted, we prepare you for the interview format the employer actually uses.",
    ],
    benefits: [
      {
        title: "£0 to candidates",
        description:
          "No registration support fees, no placement fees, no hidden charges. We are paid by employers, never by you.",
      },
      {
        title: "Free NZ registration support",
        description:
          "NCNZ, MCNZ and the allied health boards, prepared properly alongside your job search.",
      },
      {
        title: "Interview preparation if shortlisted",
        description:
          "Practice for the panel, competency and values-based questions New Zealand employers use, with direct feedback.",
      },
      {
        title: "Ethical by design",
        description:
          "Listed on the NHS Employers Ethical Recruiters List. We follow the UK Code of Practice and never pressure you to decide.",
      },
    ],
    process: [
      {
        title: "Free consultation",
        description:
          "Tell us your profession, experience and where in New Zealand you would like to work.",
      },
      {
        title: "Registration started",
        description:
          "We begin your free NCNZ, MCNZ or allied health board registration support.",
      },
      {
        title: "Matched with employers",
        description:
          "Roles that fit your registration, specialism and preferred region, with the employer named before you decide.",
      },
      {
        title: "Interview preparation",
        description:
          "If you are shortlisted, we prepare you thoroughly for the employer's interview format.",
      },
      {
        title: "Offer and onboarding",
        description:
          "Support through your offer and into your first weeks. Visa questions go to Immigration New Zealand or a licensed adviser.",
      },
    ],
    requirements: [
      "A qualification in nursing, medicine or an allied health profession",
      "Registration in your home country, or a clear pathway to it",
      "An up-to-date CV and professional references",
    ],
    faq: [
      {
        question: "How much does your New Zealand recruitment cost?",
        answer:
          "Nothing. Recruitment and New Zealand registration support are free for candidates. We are paid by employers, and we never charge candidates for recruitment.",
      },
      {
        question: "Which professions do you recruit for in New Zealand?",
        answer:
          "Registered nurses, doctors, physiotherapists, occupational therapists, radiographers, sonographers, medical laboratory scientists, psychologists, paramedics, dietitians, podiatrists and speech and language therapists.",
      },
      {
        question: "Which countries do you recruit from?",
        answer:
          "We welcome graduates and experienced professionals from the UK, Ireland, the USA, Canada, South Africa and Australia.",
      },
      {
        question: "Will I definitely get an interview?",
        answer:
          "No recruiter can promise that, and we will not. Employers decide who to shortlist. If you are shortlisted, we prepare you thoroughly for the interview.",
      },
      {
        question: "Do you arrange New Zealand visas?",
        answer:
          "No. We provide registration and recruitment support only, and do not give New Zealand immigration advice. Immigration New Zealand or a licensed immigration adviser can help with visas.",
      },
    ],
    ctaHeadline: "Start your move to New Zealand, free",
    ctaSubheadline:
      "Tell us your profession and experience. Registration support and recruitment cost you nothing.",
    related: ["nz-physiotherapist-registration", "nz-occupational-therapist-registration", "nz-radiographer-registration"],
  },
];

/** Allied health first: the five in-demand professions, then NZ recruitment. */
export const nzServices: Service[] = [
  ...nzAlliedServices,
  ...nzSupportServices.filter((service) => service.slug === "new-zealand-healthcare-recruitment"),
  ...nzSupportServices.filter((service) => service.slug !== "new-zealand-healthcare-recruitment"),
];
