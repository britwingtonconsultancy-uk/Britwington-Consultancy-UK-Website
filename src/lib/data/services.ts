import type { Service } from "@/lib/types";
import { nzServices } from "@/lib/data/services-nz";

const coreServices: Service[] = [
  // ---------------------------------------------------------------- HCPC
  {
    slug: "hcpc-registration",
    category: "registration",
    icon: "ClipboardCheck",
    title: "HCPC Registration",
    shortDescription:
      "End-to-end guidance for physiotherapists, radiographers, biomedical scientists, paramedics and other allied health professionals seeking HCPC registration.",
    seoTitle: "HCPC Registration Support for the UK",
    seoDescription:
      "HCPC registration support for physiotherapists, radiographers, biomedical scientists and paramedics: eligibility, documents and application guidance.",
    heroEyebrow: "UK Registration",
    heroHeadline: "HCPC registration, handled with precision",
    heroSubheadline:
      "HCPC registration is a legal precondition for practising in the UK across the allied health and science professions it regulates. We guide you through every stage, from eligibility to approval.",
    overviewHeading: "What is HCPC registration?",
    overview: [
      "The Health and Care Professions Council (HCPC) is the UK's statutory regulator for a wide range of allied health and science professions. Registration confirms that a professional meets the HCPC's standards of proficiency, education, training and conduct.",
      "For international applicants, the process involves demonstrating that your qualification and clinical experience are equivalent to UK training standards, alongside proof of English language proficiency. Because requirements differ by profession, a well-prepared application materially reduces delays and requests for further information.",
    ],
    benefits: [
      {
        title: "Profession-specific expertise",
        description:
          "HCPC assesses each profession against its own standards of proficiency. We prepare your evidence against yours, from physiotherapy to biomedical science.",
      },
      {
        title: "Documentation done right the first time",
        description:
          "Careful preparation and verification of certificates, transcripts and references to avoid the delays that come with incomplete applications.",
      },
      {
        title: "Personal statement & portfolio support",
        description:
          "Guidance on presenting your training and clinical experience clearly against HCPC's standards of proficiency.",
      },
      {
        title: "Support until you're registered",
        description:
          "We stay engaged through HCPC correspondence, status checks and any further-information requests until a decision is reached.",
      },
    ],
    process: [
      {
        title: "Eligibility review",
        description:
          "We assess your qualification, profession and clinical background against HCPC's standards to confirm your registration route.",
      },
      {
        title: "Documentation preparation",
        description:
          "We help you gather and organise certificates, transcripts, references and identity documents to HCPC's exact specification.",
      },
      {
        title: "Application submission",
        description:
          "Your application is completed and submitted through HCPC's online system, including your personal statement where required.",
      },
      {
        title: "HCPC liaison",
        description:
          "We monitor your application and communicate with HCPC on your behalf if further evidence or clarification is requested.",
      },
      {
        title: "Registration confirmation",
        description:
          "Once approved, you receive your HCPC registration number and are legally able to practise in your profession in the UK.",
      },
    ],
    requirements: [
      "A recognised qualification in a profession regulated by HCPC",
      "Evidence of relevant clinical training or experience",
      "Proof of English language proficiency (typically IELTS)",
      "Valid identity documentation and references",
    ],
    faq: [
      {
        question: "Which professions need HCPC registration?",
        answer:
          "HCPC regulates a range of allied health and science professions including physiotherapists, radiographers, biomedical scientists, occupational therapists, dietitians, speech and language therapists, operating department practitioners, practitioner psychologists, orthotists, prosthetists and paramedics. The professions covered are reviewed over time, so check the current HCPC register for the definitive list.",
      },
      {
        question: "Do I need to sit an English language test?",
        answer:
          "In most cases, yes. HCPC requires evidence of English proficiency, most commonly through IELTS, unless you qualify for an exemption based on your training history.",
      },
      {
        question: "How long does the process take?",
        answer:
          "Timelines vary by profession and application volume at HCPC. We help you avoid the most common causes of delay (incomplete documentation and unclear personal statements), so your application moves as smoothly as possible.",
      },
      {
        question: "Can Britwington Consultancy UK LTD guarantee approval?",
        answer:
          "No consultancy can guarantee a regulator's decision. What we guarantee is a complete, well-evidenced application and dedicated support at every step to give you the strongest possible submission.",
      },
    ],
    ctaHeadline: "Start your HCPC registration with confidence",
    ctaSubheadline:
      "Tell us about your profession and background, we'll map out exactly what your application needs.",
  },

  // ---------------------------------------------------------------- CORU
  {
    slug: "coru-registration",
    category: "registration",
    icon: "FileCheck2",
    title: "CORU Registration",
    shortDescription:
      "Comprehensive support for health and social care professionals seeking CORU registration to practise in Ireland.",
    seoTitle: "CORU Registration Support for Ireland",
    seoDescription:
      "CORU registration support for Ireland, covering eligibility, documentation, application and qualification verification for health and social care professionals.",
    heroEyebrow: "Ireland Registration",
    heroHeadline: "CORU registration, guided step by step",
    heroSubheadline:
      "CORU is Ireland's regulator for health and social care professions. We help you navigate eligibility, documentation and verification so you can practise with confidence in Ireland.",
    overviewHeading: "What is CORU registration?",
    overview: [
      "CORU is the multi-profession health and social care regulator in Ireland, overseeing standards across professions including physiotherapy, occupational therapy, speech and language therapy, and social work, among others.",
      "Registration requires demonstrating recognised qualifications, relevant professional experience and competence in your field. Applications are assessed against profession-specific criteria, and supporting documents must be verified through the awarding institution.",
    ],
    benefits: [
      {
        title: "Clear eligibility assessment",
        description:
          "We review your qualifications and experience against CORU's profession-specific registration boards before you apply.",
      },
      {
        title: "Accurate application preparation",
        description:
          "Support completing CORU's registration forms and compiling the supporting evidence each board requires.",
      },
      {
        title: "Verification guidance",
        description:
          "We help coordinate the verification of your qualifications with your awarding institution, a step that often causes delays if left unmanaged.",
      },
      {
        title: "Ongoing advice",
        description:
          "Straightforward answers to your questions throughout the process, from fees to what happens after approval.",
      },
    ],
    process: [
      {
        title: "Eligibility check",
        description:
          "Confirm your qualifications, experience and competence align with the relevant CORU registration board.",
      },
      {
        title: "Application submission",
        description:
          "Complete CORU's registration form and gather supporting documents, including identification and academic records.",
      },
      {
        title: "Documentation verification",
        description:
          "CORU verifies your qualifications directly with your awarding institution. We help you prepare for this step in advance.",
      },
      {
        title: "Fee payment",
        description:
          "Pay the registration fee applicable to your profession and application category via CORU's official channels.",
      },
      {
        title: "Registration granted",
        description:
          "Once approved, you are entered onto the relevant CORU register and legally able to use your protected title in Ireland.",
      },
    ],
    requirements: [
      "A recognised qualification in a CORU-regulated profession",
      "Evidence of relevant professional experience",
      "Proof of professional competency",
      "Valid identification and academic transcripts",
    ],
    faq: [
      {
        question: "Is IELTS required for CORU registration?",
        answer:
          "Unlike HCPC, CORU does not universally require an English language test, requirements depend on your specific registration board and qualification background.",
      },
      {
        question: "Which professions does CORU regulate?",
        answer:
          "CORU regulates a growing number of health and social care professions in Ireland, including physiotherapy, occupational therapy, speech and language therapy, dietetics, social work and radiography.",
      },
      {
        question: "What happens if my qualification isn't fully equivalent?",
        answer:
          "CORU's boards can request additional evidence, an adaptation period, or further assessment. We help you understand what's being asked and prepare a clear response.",
      },
    ],
    ctaHeadline: "Begin your CORU registration journey",
    ctaSubheadline:
      "Share your profession and qualification details and we'll outline your registration pathway.",
  },

  // ---------------------------------------------------------------- GMC
  {
    slug: "gmc-registration",
    category: "registration",
    icon: "Stethoscope",
    title: "GMC Registration",
    shortDescription:
      "Guidance through General Medical Council registration and licensing for international physicians seeking to practise medicine in the UK.",
    seoTitle: "GMC Registration for International Doctors",
    seoDescription:
      "Support for international medical graduates pursuing GMC registration in the UK, covering eligibility, English testing, documentation and application guidance.",
    heroEyebrow: "UK Registration",
    heroHeadline: "GMC registration for international doctors",
    heroSubheadline:
      "The General Medical Council (GMC) protects patients by setting the standards doctors must meet to practise in the UK. We help international medical graduates prepare a complete, credible application.",
    overviewHeading: "What is GMC registration?",
    overview: [
      "The General Medical Council is the UK's regulator for doctors, responsible for setting standards of medical education, training and practice, and for maintaining the register of licensed physicians.",
      "International medical graduates typically need to demonstrate a recognised primary medical qualification, evidence of English proficiency, and completion of the required internship or postgraduate foundation training, alongside passing relevant assessments where applicable.",
    ],
    benefits: [
      {
        title: "Pathway clarity",
        description:
          "We help you understand which GMC registration route applies to your qualification and career stage.",
      },
      {
        title: "Document and evidence preparation",
        description:
          "Support compiling primary medical qualification certificates, language test scores and internship evidence.",
      },
      {
        title: "Verification support",
        description:
          "Guidance coordinating qualification and employment verification between GMC, your medical school and past employers.",
      },
      {
        title: "Ongoing compliance advice",
        description:
          "Clear, plain-English answers about GMC's requirements at every stage of a complex process.",
      },
    ],
    process: [
      {
        title: "Eligibility verification",
        description:
          "Confirm your medical qualification is recognised, and that you meet English proficiency and internship requirements.",
      },
      {
        title: "Online application",
        description:
          "Complete the GMC's registration application with your personal, educational and professional details.",
      },
      {
        title: "Documentation submission",
        description:
          "Submit qualification certificates, IELTS/OET scores and internship completion certificates as required.",
      },
      {
        title: "Credential verification",
        description:
          "GMC verifies your qualifications and employment history directly with your medical school and former employers.",
      },
      {
        title: "Fee payment",
        description:
          "Pay the applicable GMC application and registration fees through their official portal.",
      },
      {
        title: "Registration confirmed",
        description:
          "Once approved, you receive GMC registration and a licence to practise medicine in the UK.",
      },
    ],
    requirements: [
      "A recognised primary medical qualification",
      "Evidence of English language proficiency (IELTS or OET)",
      "Completed internship or foundation training certification",
      "Supporting educational and employment records",
    ],
    faq: [
      {
        question: "Do I need to sit PLAB?",
        answer:
          "Many international medical graduates register via the PLAB (Professional and Linguistic Assessments Board) route, though some qualify through other recognised pathways. We help you identify which route fits your background.",
      },
      {
        question: "Is a postgraduate degree required?",
        answer:
          "No. A postgraduate qualification is not a mandatory requirement for GMC registration itself, though it may strengthen certain job applications.",
      },
      {
        question: "What English tests does GMC accept?",
        answer:
          "GMC generally accepts IELTS Academic and OET, each with defined minimum scores. We help you confirm which is the better fit for your situation.",
      },
    ],
    ctaHeadline: "Get expert guidance on your GMC registration",
    ctaSubheadline:
      "Tell us about your medical qualification and we'll map your route to UK registration.",
  },

  // ---------------------------------------------------------------- NMC
  {
    slug: "nmc-registration",
    category: "registration",
    icon: "HeartPulse",
    title: "NMC Registration",
    shortDescription:
      "Support for nurses and midwives seeking Nursing and Midwifery Council registration to practise across the UK.",
    seoTitle: "NMC Registration Support for Nurses & Midwives",
    seoDescription:
      "Guidance through NMC registration for international nurses and midwives, covering eligibility, documentation, competence testing and application support.",
    heroEyebrow: "UK Registration",
    heroHeadline: "NMC registration for nurses and midwives",
    heroSubheadline:
      "The Nursing and Midwifery Council (NMC) sets the standards nurses and midwives must meet to practise in the UK. We support you through every stage of a detailed, multi-part process.",
    overviewHeading: "What is NMC registration?",
    overview: [
      "The NMC is the regulatory body for nurses, midwives and nursing associates across the UK, responsible for setting education standards and maintaining the professional register.",
      "International applicants generally need to evidence their nursing or midwifery qualification, clinical experience, English language proficiency, and (depending on route) pass computer-based and clinical competency assessments before being admitted to the register.",
    ],
    benefits: [
      {
        title: "Full-process guidance",
        description:
          "Support across every stage, from initial eligibility through to computer-based and clinical assessments.",
      },
      {
        title: "Document preparation",
        description:
          "Help compiling qualification evidence, clinical experience records and English test scores to NMC's specification.",
      },
      {
        title: "Assessment readiness",
        description:
          "Guidance on what to expect from NMC's Test of Competence, where applicable to your route.",
      },
      {
        title: "Continuous support",
        description:
          "We stay with you from application through to your final registration decision.",
      },
    ],
    process: [
      {
        title: "Eligibility verification",
        description:
          "Confirm your nursing or midwifery qualification, clinical experience and English proficiency meet NMC's requirements.",
      },
      {
        title: "Online application",
        description:
          "Complete NMC's application with your personal and professional details.",
      },
      {
        title: "Documentation submission",
        description:
          "Submit qualification verification, clinical experience evidence and English language proof.",
      },
      {
        title: "Fee payment",
        description:
          "Pay the required NMC registration fee.",
      },
      {
        title: "Health and character assessment",
        description:
          "Complete NMC's required health and good character declarations and checks.",
      },
      {
        title: "Competence testing",
        description:
          "Where applicable, complete computer-based and clinical examinations as part of NMC's Test of Competence.",
      },
      {
        title: "Registration decision",
        description:
          "On approval, you're admitted to the NMC register and able to practise as a nurse or midwife in the UK.",
      },
    ],
    requirements: [
      "A recognised nursing or midwifery qualification",
      "Evidence of relevant clinical experience",
      "English language proficiency (IELTS or OET)",
      "A recent photograph and valid identification",
    ],
    faq: [
      {
        question: "What is the NMC Test of Competence?",
        answer:
          "It's a two-part assessment, a computer-based test plus an objective structured clinical examination (OSCE), required for many overseas-trained nurses and midwives as part of registration.",
      },
      {
        question: "Do all applicants need to sit the OSCE?",
        answer:
          "Not necessarily. This depends on your qualification, training country and chosen registration route. We help you confirm which requirements apply to you.",
      },
      {
        question: "How is clinical experience evidenced?",
        answer:
          "Typically through employer references and structured evidence of recent practice hours, which NMC assesses as part of your application.",
      },
    ],
    ctaHeadline: "Start your NMC registration the right way",
    ctaSubheadline:
      "Tell us about your nursing or midwifery background and we'll guide your next steps.",
  },

  // ---------------------------------------------------------------- Recruitment
  {
    slug: "healthcare-recruitment",
    category: "recruitment",
    icon: "Users",
    title: "UK & Ireland Healthcare Recruitment",
    badge: "Free",
    shortDescription:
      "Free, ethical recruitment connecting nurses, doctors and allied health professionals with employers across the United Kingdom and Ireland.",
    seoTitle: "Free Healthcare Recruitment, UK & Ireland",
    seoDescription:
      "Free, ethical healthcare recruitment in the UK and Ireland for nurses, doctors and allied health professionals. Listed on the NHS Ethical Recruiters List.",
    keywords: [
      "healthcare recruitment UK",
      "nursing jobs UK for international nurses",
      "NHS jobs for overseas nurses",
      "healthcare jobs Ireland",
      "ethical healthcare recruitment agency",
      "free healthcare recruitment",
      "allied health jobs UK",
      "doctor jobs UK international",
    ],
    heroEyebrow: "Recruitment",
    heroHeadline: "Healthcare careers, placed ethically and free of charge",
    heroSubheadline:
      "We connect healthcare professionals with employers across the UK and Ireland. Recruitment is free for candidates, and the role, the employer and the terms are set out in writing before you commit to anything.",
    overviewHeading: "How our recruitment service works",
    overview: [
      "Britwington Consultancy UK LTD is engaged by healthcare employers across the United Kingdom and Ireland to find qualified, registered professionals. That relationship is disclosed to you at the outset rather than left implicit, so you always know who is paying us and for what.",
      "Recruitment sits alongside registration and visa support rather than separately from it. Most placements depend on a registration being in place or clearly in progress, and on a visa route that matches the offer, which is why we sequence all three together.",
    ],
    benefits: [
      {
        title: "Free for candidates",
        description:
          "We never charge candidates for recruitment. Listed on the NHS Employers Ethical Recruiters List.",
      },
      {
        title: "Terms before commitment",
        description:
          "Role, employer, location and contract terms are set out in writing before you are asked to decide anything.",
      },
      {
        title: "Matched to the right role",
        description:
          "We take time to understand your registration status, specialism and career goals before proposing opportunities.",
      },
      {
        title: "Support beyond placement",
        description:
          "Our involvement doesn't end at your offer letter. We stay available through onboarding and beyond.",
      },
      {
        title: "Ethical, code-aligned practice",
        description:
          "We are specific about how we work and what we will never ask of you, see our Ethical Recruitment commitments in full.",
      },
    ],
    process: [
      {
        title: "Profile & registration review",
        description:
          "We review your professional registration status, specialism, and experience to understand where you're a strong fit.",
      },
      {
        title: "Opportunity matching",
        description:
          "We identify suitable roles with healthcare employers across the United Kingdom and Ireland, and name the employer before you decide.",
      },
      {
        title: "Application support",
        description:
          "We help you prepare a strong application and CV tailored to each opportunity.",
      },
      {
        title: "Interview coordination",
        description:
          "We arrange interviews and prepare you thoroughly, see our Interview Preparation service for more detail.",
      },
      {
        title: "Offer & onboarding support",
        description:
          "Once you receive an offer, we support you through onboarding, right up to your first day.",
      },
    ],
    requirements: [
      "Valid professional registration (HCPC, CORU, GMC or NMC) or a clear pathway toward it",
      "Up-to-date CV and professional references",
      "Right-to-work documentation appropriate to your route",
    ],
    faq: [
      {
        question: "What will this cost me?",
        answer:
          "Nothing. Recruitment is free for candidates. We are listed on the NHS Employers Ethical Recruiters List, we follow the UK Code of Practice for international recruitment, and we never charge candidates for recruitment. We are paid by employers.",
      },
      {
        question: "Do I need to already be registered with HCPC, CORU, GMC or NMC?",
        answer:
          "Not necessarily. We can support your registration application first, then move into recruitment once you're eligible to practise. In most cases the two run in parallel, with registration leading.",
      },
      {
        question: "Which employers do you work with?",
        answer:
          "Healthcare employers across the United Kingdom and Ireland, matched to your registration status and clinical specialism. The employer is named to you before you are asked to commit to any opportunity.",
      },
      {
        question: "What happens if I change my mind?",
        answer:
          "You can withdraw at any stage. Relocating is a significant decision, and there is no penalty for deciding a role is not right for you.",
      },
    ],
    ctaHeadline: "Find your next healthcare role",
    ctaSubheadline:
      "Tell us about your registration status and specialism and we'll get in touch about live opportunities.",
  },

  // ---------------------------------------------------------------- Interview prep
  {
    slug: "interview-preparation",
    category: "recruitment",
    icon: "MessagesSquare",
    title: "Interview Preparation",
    shortDescription:
      "Focused coaching to help healthcare professionals present their skills and experience with confidence for UK and Ireland interviews.",
    seoTitle: "Healthcare Interview Preparation",
    seoDescription:
      "Interview coaching for healthcare roles in the UK and Ireland, mock interviews, clinical scenarios and values-based question practice.",
    heroEyebrow: "Recruitment",
    heroHeadline: "Walk into your interview prepared",
    heroSubheadline:
      "A strong CV opens the door. A confident interview gets you through it. We help healthcare professionals prepare for UK and Ireland interviews with clarity and confidence.",
    overviewHeading: "What our interview preparation covers",
    overview: [
      "Healthcare interviews in the UK and Ireland often combine competency-based questions, clinical scenarios and values-based assessment specific to the NHS or HSE. Many strong candidates underperform simply because they haven't prepared for this particular format.",
      "We work with you before your interview to build familiarity with what to expect, how to structure your answers, and how to speak confidently about your clinical experience, so your interview reflects your true capability.",
    ],
    benefits: [
      {
        title: "Format familiarity",
        description:
          "Understand how NHS and HSE panel interviews are typically structured, so nothing catches you off guard.",
      },
      {
        title: "Structured answer coaching",
        description:
          "Learn to frame your clinical experience using clear, evidence-based answer structures interviewers expect.",
      },
      {
        title: "Mock interview practice",
        description:
          "Practice with realistic sample questions relevant to your profession and target role.",
      },
      {
        title: "Confidence, not just content",
        description:
          "We help you manage nerves and communicate clearly under pressure, as important as what you say.",
      },
    ],
    process: [
      {
        title: "Role & profession review",
        description:
          "We understand the specific role, employer and profession you're interviewing for.",
      },
      {
        title: "Question preparation",
        description:
          "We prepare likely competency, values-based and clinical scenario questions relevant to your interview.",
      },
      {
        title: "Mock interview session",
        description:
          "Practice answering under realistic conditions, with direct feedback on structure, clarity and delivery.",
      },
      {
        title: "Refinement",
        description:
          "We refine your weaker answers together until you feel genuinely confident, not just rehearsed.",
      },
      {
        title: "Final readiness check",
        description:
          "A last review ahead of your interview date, covering logistics, expectations and any final questions.",
      },
    ],
    requirements: [
      "An upcoming interview with a UK or Ireland healthcare employer",
      "Your job description or role details, where available",
    ],
    faq: [
      {
        question: "Is this only for doctors and nurses?",
        answer:
          "No. We support interview preparation across all the professions we work with, including allied health roles such as physiotherapy, radiography and occupational therapy.",
      },
      {
        question: "Can you help with values-based interview questions?",
        answer:
          "Yes, values-based questions are common in NHS and HSE interviews, and we specifically coach how to answer them using real examples from your experience.",
      },
      {
        question: "How soon before my interview should I start preparing?",
        answer:
          "The earlier the better, but focused preparation can still make a meaningful difference even with short notice, get in touch and we'll work with your timeline.",
      },
    ],
    ctaHeadline: "Prepare for your interview with expert support",
    ctaSubheadline:
      "Tell us about your upcoming interview and we'll help you get ready.",
  },

  // ---------------------------------------------------------------- Ireland Critical Skills Visa
  {
    slug: "ireland-critical-skills-visa",
    category: "visa",
    icon: "Plane",
    title: "Ireland Critical Skills Employment Visa",
    shortDescription:
      "Support for healthcare professionals with a confirmed job offer from an Irish employer, applying for Ireland's Critical Skills Employment Permit.",
    seoTitle: "Ireland Critical Skills Employment Permit",
    seoDescription:
      "Guidance applying for Ireland's Critical Skills Employment Permit for healthcare professionals with a confirmed Irish job offer.",
    heroEyebrow: "Ireland Visa",
    heroHeadline: "Critical Skills Employment Permit, made straightforward",
    heroSubheadline:
      "If you have a job offer from an Irish employer, we help you prepare and submit a complete Critical Skills Employment Permit application.",
    overviewHeading: "About the Critical Skills Employment Permit",
    overview: [
      "Ireland's Critical Skills Employment Permit is designed for roles on the state's Critical Skills Occupations List, including many healthcare professions in demand across the Irish health system.",
      "The permit application is employer-linked (you'll need a confirmed job offer before applying) and requires accurate supporting documentation covering your qualifications, contract terms and identity.",
    ],
    benefits: [
      {
        title: "Application accuracy",
        description:
          "We help ensure your permit application is complete and consistent with your job offer and contract details.",
      },
      {
        title: "Document preparation",
        description:
          "Support gathering the qualification, identity and employment documents the application requires.",
      },
      {
        title: "Clear process guidance",
        description:
          "Plain-English explanations of each stage, so you always know what's happening and what's next.",
      },
      {
        title: "Coordinated with your job offer",
        description:
          "We work alongside your recruitment process so your visa and job start date stay aligned.",
      },
    ],
    process: [
      {
        title: "Job offer confirmation",
        description:
          "Confirm you hold a valid job offer and contract from an Irish employer for an eligible role.",
      },
      {
        title: "Eligibility check",
        description:
          "Verify the role and salary meet Critical Skills Employment Permit criteria.",
      },
      {
        title: "Documentation preparation",
        description:
          "Gather qualification certificates, contract details, identity documents and any required supporting evidence.",
      },
      {
        title: "Application submission",
        description:
          "Submit your permit application through the official Irish employment permits system.",
      },
      {
        title: "Permit decision & travel preparation",
        description:
          "Once approved, we help you understand next steps for travel and starting work in Ireland.",
      },
    ],
    requirements: [
      "A confirmed job offer from an Irish-registered employer",
      "A role that meets Critical Skills Occupations criteria",
      "Valid passport and identity documentation",
      "Evidence of relevant qualifications",
    ],
    faq: [
      {
        question: "Do I need a job offer before applying?",
        answer:
          "Yes. The Critical Skills Employment Permit is employer-linked, meaning you must have a confirmed job offer from an Irish employer before an application can be submitted.",
      },
      {
        question: "Can Britwington Consultancy UK LTD help me find the job offer first?",
        answer:
          "Yes. Our UK & Ireland Healthcare Recruitment service can help connect you with employers, after which we support your permit application.",
      },
      {
        question: "Does this apply to all healthcare roles?",
        answer:
          "Eligibility depends on whether your specific role appears on the Critical Skills Occupations List. We'll confirm this as part of your eligibility check.",
      },
    ],
    ctaHeadline: "Ready to apply for your Critical Skills permit?",
    ctaSubheadline:
      "Tell us about your Irish job offer and we'll guide your application.",
  },

  // ---------------------------------------------------------------- UK Health and Care Worker Visa
  {
    slug: "uk-health-care-worker-visa",
    category: "visa",
    icon: "BadgeCheck",
    title: "UK Health & Care Worker Visa",
    shortDescription:
      "Support for healthcare professionals with a job offer and Certificate of Sponsorship, applying for the UK Health and Care Worker visa.",
    seoTitle: "UK Health & Care Worker Visa Support",
    seoDescription:
      "Guidance applying for the UK Health and Care Worker visa for healthcare professionals with a confirmed job offer and Certificate of Sponsorship.",
    heroEyebrow: "UK Visa",
    heroHeadline: "Your route to working in UK healthcare",
    heroSubheadline:
      "If you have a job offer and Certificate of Sponsorship from a UK employer, we help you prepare a complete Health and Care Worker visa application.",
    overviewHeading: "About the Health and Care Worker visa",
    overview: [
      "The Health and Care Worker visa is a dedicated route for eligible healthcare professionals coming to work for the NHS, an NHS-commissioned service, or an eligible adult social care provider in the UK.",
      "The application requires a job offer and Certificate of Sponsorship (CoS) from a licensed UK employer, along with evidence of your qualifications, English proficiency and identity.",
    ],
    benefits: [
      {
        title: "Application built around your CoS",
        description:
          "We ensure your visa application matches the details on your Certificate of Sponsorship precisely.",
      },
      {
        title: "Documentation support",
        description:
          "Guidance compiling qualification evidence, financial and identity documents required by UK Visas and Immigration.",
      },
      {
        title: "Timeline coordination",
        description:
          "We help align your visa application with your intended UK start date.",
      },
      {
        title: "Clear, ongoing communication",
        description:
          "Straightforward updates and answers throughout, so the process never feels opaque.",
      },
    ],
    process: [
      {
        title: "Job offer & CoS confirmation",
        description:
          "Confirm you have a valid job offer and Certificate of Sponsorship from a licensed UK healthcare employer.",
      },
      {
        title: "Eligibility check",
        description:
          "Verify your role, salary and employer meet Health and Care Worker visa requirements.",
      },
      {
        title: "Documentation preparation",
        description:
          "Gather your CoS reference, qualification evidence, English proficiency proof and identity documents.",
      },
      {
        title: "Online application",
        description:
          "Complete your visa application through the UK government's official online system.",
      },
      {
        title: "Biometrics & decision",
        description:
          "Attend any required biometric appointment, then await your visa decision ahead of travel.",
      },
    ],
    requirements: [
      "A job offer and valid Certificate of Sponsorship from a licensed UK employer",
      "A role on the eligible health or social care occupation list",
      "Evidence of English language proficiency",
      "Valid passport and required identity documentation",
    ],
    faq: [
      {
        question: "What is a Certificate of Sponsorship?",
        answer:
          "It's a digital reference issued by your UK employer, confirming the details of your job offer, which is required to apply for the Health and Care Worker visa.",
      },
      {
        question: "Can my family come with me?",
        answer:
          "The Health and Care Worker visa route generally allows eligible dependants to apply alongside you. We can talk through what this means for your specific situation.",
      },
      {
        question: "Do I need my professional registration first?",
        answer:
          "Typically, yes. Most UK health and social care employers require your relevant registration (such as NMC, HCPC or GMC) to be in place, or clearly in progress, before issuing a Certificate of Sponsorship.",
      },
    ],
    ctaHeadline: "Ready to apply for your Health and Care Worker visa?",
    ctaSubheadline:
      "Tell us about your job offer and Certificate of Sponsorship and we'll guide your application.",
  },

  // ---------------------------------------------------------------- UK Student Visa
  {
    slug: "uk-student-visa",
    category: "visa",
    icon: "GraduationCap",
    title: "UK Student Visa",
    shortDescription:
      "Comprehensive guidance through the UK Student visa application process for healthcare-related study in the UK.",
    seoTitle: "UK Student Visa Support",
    seoDescription:
      "Guidance through the UK Student visa application process, course confirmation, financial evidence, documentation and application support.",
    heroEyebrow: "UK Visa",
    heroHeadline: "Your path to studying in the UK",
    heroSubheadline:
      "From course confirmation to financial evidence, we guide you through every requirement of the UK Student visa application.",
    overviewHeading: "About the UK Student visa",
    overview: [
      "The UK Student visa allows international students to study at a licensed UK education provider. Applicants need a Confirmation of Acceptance for Studies (CAS) from their institution, alongside evidence of financial means and English proficiency.",
      "For prospective healthcare students, choosing a course and institution that supports a clear pathway toward future professional registration is an important early decision. One we're happy to talk through with you.",
    ],
    benefits: [
      {
        title: "CAS-aligned application",
        description:
          "We ensure your visa application matches the details on your Confirmation of Acceptance for Studies precisely.",
      },
      {
        title: "Financial evidence guidance",
        description:
          "Clear guidance on the financial documentation the Student visa route requires.",
      },
      {
        title: "Full documentation support",
        description:
          "Help compiling academic, financial and identity documents to the Home Office's specification.",
      },
      {
        title: "Career-pathway awareness",
        description:
          "Advice that considers your longer-term goal of professional registration and employment in UK healthcare.",
      },
    ],
    process: [
      {
        title: "Course & CAS confirmation",
        description:
          "Confirm your offer and Confirmation of Acceptance for Studies (CAS) from a licensed UK education provider.",
      },
      {
        title: "Financial evidence preparation",
        description:
          "Gather bank statements or sponsorship evidence that meet the Student visa's financial requirements.",
      },
      {
        title: "Documentation preparation",
        description:
          "Compile academic transcripts, English proficiency evidence and identity documents.",
      },
      {
        title: "Online application",
        description:
          "Complete your Student visa application through the UK government's official online system.",
      },
      {
        title: "Biometrics & decision",
        description:
          "Attend any required biometric appointment, then await your visa decision ahead of your course start date.",
      },
    ],
    requirements: [
      "A Confirmation of Acceptance for Studies (CAS) from a licensed UK institution",
      "Evidence of sufficient funds for tuition and living costs",
      "Evidence of English language proficiency",
      "Valid passport and required identity documentation",
    ],
    faq: [
      {
        question: "Can I work while studying on a Student visa?",
        answer:
          "Most Student visa holders can work part-time during term and full-time during holidays, subject to conditions set by the Home Office and your specific course level.",
      },
      {
        question: "Can I switch to a work visa after graduating?",
        answer:
          "Many healthcare graduates are able to transition to a work-related visa route once they have a qualifying job offer. We're happy to talk through what this could look like for you.",
      },
      {
        question: "Do I need a CAS before applying for the visa?",
        answer:
          "Yes. A CAS from your UK education provider is a required part of the Student visa application.",
      },
    ],
    ctaHeadline: "Ready to start your UK study journey?",
    ctaSubheadline:
      "Tell us about your course offer and we'll guide your Student visa application.",
  },

  // ---------------------------------------------------------------- Ireland Student Visa
  {
    slug: "ireland-student-visa",
    category: "visa",
    icon: "Globe2",
    title: "Ireland Student Visa",
    shortDescription:
      "Guidance through the Irish student immigration permission process for those pursuing healthcare-related study in Ireland.",
    seoTitle: "Ireland Student Visa Support",
    seoDescription:
      "Support applying for Irish student immigration permission, course confirmation, financial evidence, documentation and application guidance.",
    heroEyebrow: "Ireland Visa",
    heroHeadline: "Your path to studying in Ireland",
    heroSubheadline:
      "We help prospective students prepare a complete, accurate application for Irish student immigration permission.",
    overviewHeading: "About Irish student permission",
    overview: [
      "International students studying in Ireland on a course of more than 90 days generally need to register their immigration permission after arrival, alongside meeting entry requirements such as proof of enrolment, financial capacity and medical insurance.",
      "As with the UK route, we encourage prospective healthcare students to think ahead to how their chosen course supports a future CORU registration or employment pathway in Ireland.",
    ],
    benefits: [
      {
        title: "Requirement clarity",
        description:
          "Plain-English guidance on what Irish immigration authorities expect from student applicants.",
      },
      {
        title: "Documentation support",
        description:
          "Help compiling proof of enrolment, financial evidence, medical insurance and identity documents.",
      },
      {
        title: "Financial evidence guidance",
        description:
          "Clarity on the level and type of financial evidence typically expected for Irish student permission.",
      },
      {
        title: "Career-pathway awareness",
        description:
          "Advice that keeps your longer-term CORU registration or employment goals in Ireland in view.",
      },
    ],
    process: [
      {
        title: "Course confirmation",
        description:
          "Confirm your offer and enrolment from a recognised Irish education provider.",
      },
      {
        title: "Financial & insurance evidence",
        description:
          "Gather evidence of sufficient funds and the required private medical insurance cover.",
      },
      {
        title: "Documentation preparation",
        description:
          "Compile academic, financial and identity documents to the required specification.",
      },
      {
        title: "Entry & registration",
        description:
          "Apply for entry permission where required, then register your immigration status after arrival in Ireland.",
      },
      {
        title: "Ongoing compliance",
        description:
          "Guidance on maintaining your permission conditions throughout your studies.",
      },
    ],
    requirements: [
      "Confirmed enrolment on a full-time course with a recognised Irish institution",
      "Evidence of sufficient funds for tuition and living costs",
      "Private medical insurance valid for Ireland",
      "Valid passport and required identity documentation",
    ],
    faq: [
      {
        question: "Do I need to register after I arrive in Ireland?",
        answer:
          "Students on longer courses typically need to register their immigration permission with the relevant Irish authorities shortly after arrival. We'll walk you through this step.",
      },
      {
        question: "Is medical insurance mandatory?",
        answer:
          "Yes, private medical insurance valid in Ireland is generally a requirement for international students.",
      },
      {
        question: "Can I work part-time while studying?",
        answer:
          "Many student permission holders can work part-time during term, subject to conditions. We can clarify what applies to your specific course and permission type.",
      },
    ],
    ctaHeadline: "Planning to study healthcare in Ireland?",
    ctaSubheadline:
      "Tell us about your course offer and we'll guide your student permission application.",
  },
  // ------------------------------------------------------ Ethical recruitment
  {
    slug: "ethical-recruitment",
    category: "recruitment",
    icon: "Scale",
    title: "Ethical Recruitment",
    navLabel: "Ethical Recruitment",
    shortDescription:
      "How we recruit, what we will never ask of you, and the standards we hold ourselves to on every placement.",
    seoTitle: "Ethical Healthcare Recruitment",
    seoDescription:
      "Ethical recruitment for international healthcare professionals moving to the UK and Ireland. The commitments we make to every candidate, in full.",
    heroEyebrow: "Our commitment",
    heroHeadline: "Ethical recruitment, stated plainly",
    heroSubheadline:
      "International healthcare recruitment has a reputation problem. Our answer is to be specific about how we work, and about what we will never ask of you.",
    overviewHeading: "What ethical recruitment means to us",
    overview: [
      "International healthcare professionals are among the most frequently exploited groups in global recruitment. Unexpected charges, contracts that differ from what was discussed, and pressure to commit before the facts are clear are all common experiences, and they are the reason many capable professionals never make the move at all.",
      "Britwington Consultancy UK LTD provides ethical recruitment services. In practice that means the commitments below are not aspirations we work towards; they are conditions of how we operate, and you are entitled to hold us to every one of them.",
    ],
    benefits: [
      {
        title: "Transparency before commitment",
        description:
          "You get the full picture (role, employer, location, terms and process) before you are asked to decide anything.",
      },
      {
        title: "Honest assessment of your prospects",
        description:
          "If your qualification or experience makes a route difficult, we tell you that at the outset rather than after you have invested time and money.",
      },
      {
        title: "No pressure, no artificial deadlines",
        description:
          "Relocating is a life decision. We will not manufacture urgency to push you toward a placement that is not right for you.",
      },
      {
        title: "Your documents stay yours",
        description:
          "We never retain your passport or original certificates. You keep your documents, and you can end our engagement at any point.",
      },
    ],
    process: [
      {
        title: "We tell you what we can and cannot do",
        description:
          "An honest first reply about your profession, your qualification and the realistic routes available to you.",
      },
      {
        title: "You see the full terms",
        description:
          "Role, employer, location, contract terms and the process ahead, set out before you are asked to commit to anything.",
      },
      {
        title: "You decide at your own pace",
        description:
          "You are free to take advice, compare options, or step away. No deposits, no lock-ins, no pressure.",
      },
      {
        title: "We stay accountable after placement",
        description:
          "Our responsibility does not end at the offer letter. If something does not match what was described, we want to hear about it.",
      },
    ],
    requirements: [
      "A willingness to share accurate information about your qualifications and experience",
      "Questions, as many as you need answered before you commit to anything",
    ],
    faq: [
      {
        question: "What will Britwington Consultancy UK LTD never ask me to do?",
        answer:
          "We will not ask you to hand over original documents for safekeeping, to sign terms you have not had time to read, or to commit to a role before you have seen the employer, location and contract terms in full.",
      },
      {
        question: "What should I do if something feels wrong?",
        answer:
          "Tell us directly, in writing, at admin@britwington.com. Raise it as early as you can. An ethical process depends on candidates feeling able to challenge it, and we would rather resolve a concern than have you carry it.",
      },
      {
        question: "How do I check a recruiter is legitimate?",
        answer:
          "Ask for the company registration number and verify it on the public register. Ours is 16913776, registered in England and Wales. Ask exactly who pays the recruiter and for what. Ask for the employer's name in writing. A recruiter who will not answer those questions plainly is telling you something.",
      },
      {
        question: "Do you work with employers as well as candidates?",
        answer:
          "Yes. We are engaged by healthcare employers across the UK and Ireland to find qualified, registered professionals. That relationship is disclosed to you from the outset rather than left implicit.",
      },
    ],
    ctaHeadline: "Ask us the hard questions",
    ctaSubheadline:
      "If you have been let down by a recruiter before, tell us what went wrong. We would rather earn your trust than assume it.",
    related: ["healthcare-recruitment", "interview-preparation", "career-guidance"],
  },

  // ---------------------------------------------------------- Career guidance
  {
    slug: "career-guidance",
    category: "recruitment",
    icon: "Compass",
    title: "Career Guidance",
    navLabel: "Career Guidance",
    shortDescription:
      "One-to-one guidance on which registration and recruitment route actually fits your profession, qualification and long-term goals.",
    seoTitle: "Healthcare Career Guidance",
    seoDescription:
      "Career guidance for healthcare professionals weighing the UK or Ireland, comparing registration routes, visa options and realistic timelines.",
    heroEyebrow: "Career strategy",
    heroHeadline: "Decide your route before you commit to it",
    heroSubheadline:
      "UK or Ireland. Registration first or job offer first. Work route or study route. These decisions shape years of your life, and they are much easier to get right at the start.",
    overviewHeading: "Why the first decision matters most",
    overview: [
      "Most of the difficulty international healthcare professionals experience is not caused by any single application. It is caused by choosing a route that was never the best fit, discovering months in that a different regulator, country or visa category would have been faster, cheaper or better matched to the qualification already held.",
      "Career guidance is the step that happens before any of that. We look at your profession, your qualification, your experience and what you actually want from the move, then set out the routes genuinely open to you, including the trade-offs and the ones we would advise against.",
    ],
    benefits: [
      {
        title: "UK and Ireland compared side by side",
        description:
          "Two countries, two regulators, two immigration systems. We set out how each would work for your specific profession and qualification.",
      },
      {
        title: "Sequencing that saves time",
        description:
          "Registration first or employment first? The right order depends on your route, and getting it wrong costs months.",
      },
      {
        title: "Realistic timelines and costs",
        description:
          "A clear view of what each route involves before you commit, including the stages people most often underestimate.",
      },
      {
        title: "Advice that includes the answer you may not want",
        description:
          "If a route is a poor fit for your background, we say so. Being told early is far less costly than finding out late.",
      },
    ],
    process: [
      {
        title: "Understanding your position",
        description:
          "Your qualification, where you trained, your clinical experience, your English language status and any applications already in progress.",
      },
      {
        title: "Understanding your goals",
        description:
          "Whether you are moving alone or with family, how quickly you need to move, and what you want your career to look like in five years.",
      },
      {
        title: "Mapping the viable routes",
        description:
          "We set out the registration, recruitment and visa combinations genuinely available to you, and the ones that are not.",
      },
      {
        title: "Recommending a sequence",
        description:
          "A specific order of steps, with the reasoning behind it, so you know not just what to do but why it comes in that order.",
      },
      {
        title: "Handing you a plan you own",
        description:
          "You leave with a clear route you understand well enough to explain to someone else, whether you continue with us or not.",
      },
    ],
    requirements: [
      "Details of your qualification and where you trained",
      "A summary of your clinical experience to date",
      "Your English language test status, if you have one",
      "An idea of your preferred timeline and destination, even a rough one",
    ],
    faq: [
      {
        question: "Should I choose the UK or Ireland?",
        answer:
          "It depends on your profession, where you trained, whether your role appears on Ireland's Critical Skills Occupations List, and how the two regulators treat your qualification. For some professions one country is clearly faster; for others the choice comes down to preference. That comparison is exactly what this service is for.",
      },
      {
        question: "Do I need registration before I look for a job?",
        answer:
          "Usually the two run in parallel rather than in sequence. Most employers want your registration in place or clearly in progress before issuing sponsorship. The right balance depends on your route, which is why sequencing is part of the guidance.",
      },
      {
        question: "Is this useful if I have already started an application?",
        answer:
          "Yes, and often more so. If an application has stalled, we can look at whether the issue is fixable or whether a different route would serve you better.",
      },
      {
        question: "Will you tell me if my plan is unrealistic?",
        answer:
          "Yes. That is the most valuable thing career guidance can do. An honest assessment early is worth considerably more than encouragement that costs you a year.",
      },
    ],
    ctaHeadline: "Talk through your options before you commit",
    ctaSubheadline:
      "Tell us your profession, your qualification and where you would like to end up. We'll map the routes genuinely open to you.",
    related: ["healthcare-recruitment", "interview-preparation", "ethical-recruitment"],
  },
];

/**
 * Visa & immigration services are hidden for now (business decision, December
 * 2026). Their content is kept above; set this to true to bring the pages,
 * listings and menu links back.
 */
export const SHOW_VISA_SERVICES = false;

export const services: Service[] = [
  ...nzServices,
  ...coreServices.filter((service) => SHOW_VISA_SERVICES || service.category !== "visa"),
];

/** Services shown in grids and listings (some pages exist but are not featured). */
export const listedServices: Service[] = services.filter((service) => !service.hidden);

/* ------------------------------------------------------------- accessors --- */

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServicesByCategory(category: Service["category"]): Service[] {
  return services.filter((service) => service.category === category);
}

/** Region is implied by the slug, so it does not need repeating in every entry. */
export function getServiceRegion(service: Service): NonNullable<Service["region"]> {
  if (service.region) return service.region;
  if (/(^|-)(nz|new-zealand)(-|$)/.test(service.slug)) return "New Zealand";
  if (/(^|-)(ireland|coru)/.test(service.slug)) return "Ireland";
  if (/(^|-)(uk|hcpc|gmc|nmc)/.test(service.slug)) return "United Kingdom";
  return "United Kingdom & Ireland";
}

/**
 * Related services for the onward-links rail.
 * Uses the explicit list where given, otherwise same-category siblings — so
 * every service page links onward regardless of how its entry was authored.
 */
export function getRelatedServices(service: Service, limit = 3): Service[] {
  const explicit = (service.related ?? [])
    .map(getServiceBySlug)
    .filter((item): item is Service => Boolean(item));

  if (explicit.length >= limit) return explicit.slice(0, limit);

  const siblings = services.filter(
    (candidate) =>
      candidate.slug !== service.slug &&
      candidate.category === service.category &&
      !explicit.some((item) => item.slug === candidate.slug)
  );

  const others = services.filter(
    (candidate) =>
      candidate.slug !== service.slug &&
      candidate.category !== service.category &&
      !explicit.some((item) => item.slug === candidate.slug)
  );

  return [...explicit, ...siblings, ...others].slice(0, limit);
}

const allServiceCategories = [
  {
    id: "new-zealand" as const,
    label: "New Zealand allied health",
    tagline: "Free registration · Free recruitment",
    description:
      "New Zealand's five most in-demand allied health professions: physiotherapists, occupational therapists, radiographers, sonographers and medical laboratory scientists. Free registration support and free recruitment, with no immigration advice.",
    icon: "Globe2",
  },
  {
    id: "registration" as const,
    label: "Professional registration",
    tagline: "HCPC · NMC · GMC · CORU",
    description:
      "Meeting the standards of the UK and Irish regulators is the gateway to everything else. We prepare applications that are complete, well-evidenced and ready for assessment.",
    icon: "ShieldCheck",
  },
  {
    id: "recruitment" as const,
    label: "Recruitment & career",
    tagline: "Placement · Interviews · Strategy",
    description:
      "Free, ethical recruitment across the UK and Ireland, plus the interview preparation and career guidance that turn a registration into an offer.",
    icon: "Users",
  },
  {
    id: "visa" as const,
    label: "Visa & immigration",
    tagline: "Work routes · Study routes",
    description:
      "Work and study routes into the UK and Ireland, prepared accurately and aligned to your job offer, sponsorship or course start date.",
    icon: "Plane",
  },
];

export const serviceCategories = allServiceCategories.filter(
  (category) => SHOW_VISA_SERVICES || category.id !== "visa"
);
