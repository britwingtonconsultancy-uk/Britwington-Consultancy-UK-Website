import type { FaqItem } from "@/lib/types";

/**
 * Site-wide FAQ.
 *
 * CONTENT RULE: answers here describe how we work and how the regulatory
 * processes are structured in general terms. They deliberately avoid stating
 * fees, processing times, accreditations or memberships, none of which are
 * confirmed business facts and all of which change. Items marked PLACEHOLDER
 * need the business to confirm wording before launch — see
 * docs/CONTENT-REVIEW.md for the full list.
 */
export type FaqCategory = {
  category: string;
  items: FaqItem[];
};

const allFaqCategories: FaqCategory[] = [
  {
    category: "Getting started",
    items: [
      {
        question: "What does Britwington Consultancy actually do?",
        answer:
          "We support healthcare professionals across three countries. In the UK and Ireland: professional registration with the HCPC, NMC, GMC, NMBI and CORU, and free ethical recruitment. In New Zealand: free registration support and free recruitment for in-demand allied health professions, led by physiotherapists, occupational therapists, radiographers, sonographers and medical laboratory scientists. Interview preparation and career guidance run alongside all of it.",
      },
      {
        question: "Do I need to be registered already to get help finding a job?",
        answer:
          "No. Many people come to us before registration. We can support your registration application first and move into recruitment once you are eligible to practise, in most cases the two run in parallel, with registration leading.",
      },
      {
        question: "Which countries do you cover?",
        answer:
          "The United Kingdom, Ireland and New Zealand. All three are English-speaking healthcare systems that recruit internationally, and each has its own regulators. We work across all three so the choice between them can be made on the facts rather than on which one a consultancy happens to handle. In New Zealand we provide registration and recruitment support only, not immigration advice.",
      },
      {
        question: "How do I get started?",
        answer:
          "Send us a short summary of your profession, your qualification and where you would like to work through our contact form. We will come back to you with the realistic routes available to you and what the sensible first step is.",
      },
      {
        question: "What if I am not sure which service I need?",
        answer:
          "That is common, and it is exactly what our career guidance conversation is for. Choose 'General enquiry' on the contact form and describe your situation, working out which route fits is part of the help, not something you need to have resolved beforehand.",
      },
    ],
  },
  {
    category: "Professional registration",
    items: [
      {
        question: "Which regulator applies to my profession?",
        answer:
          "In the UK: the NMC for nurses and midwives, the GMC for doctors, and the HCPC for allied health and science professions such as physiotherapy, radiography, biomedical science and paramedic practice. In Ireland, CORU regulates health and social care professions through profession-specific registration boards.",
      },
      {
        question: "Do I need an English language test?",
        answer:
          "It depends on your regulator and your training background. The HCPC generally requires evidence of English proficiency, most commonly IELTS, unless you qualify for an exemption. The GMC and NMC generally accept IELTS or OET at defined minimum scores. CORU does not apply a universal testing requirement. It depends on your registration board. Always confirm the current requirement directly with your regulator.",
      },
      {
        question: "Do I need a master's degree to register?",
        answer:
          "No. A postgraduate qualification is not a mandatory condition of registration with the HCPC, NMC, GMC or CORU. What is assessed is whether your qualification and clinical experience meet the specific standards each regulator sets for your profession.",
      },
      {
        question: "How long does registration take?",
        answer:
          "It varies by regulator, by profession, and by how quickly your awarding institution responds to verification requests, which is often the stage least within your control. We do not quote timelines, because doing so accurately is not possible. What we can do is remove the avoidable delays: incomplete evidence, inconsistent documents and personal statements written against the wrong standards.",
      },
      {
        question: "Can you guarantee my registration will be approved?",
        answer:
          "No, and you should be cautious of anyone who says otherwise. Registration decisions rest entirely with the regulator. What we can commit to is a complete, well-evidenced application and support at every stage of it.",
      },
      {
        question: "Why not just apply directly myself?",
        answer:
          "Many people do, and it is entirely possible. These processes have become detailed and document-heavy, and independent applications more often stall on incomplete evidence or verification steps that were not set up in advance. Our role is to reduce that risk. Not to do something you could not do yourself.",
      },
    ],
  },
  {
    category: "Recruitment",
    items: [
      {
        question: "How does your recruitment service work?",
        answer:
          "We are engaged by healthcare employers in the UK, Ireland and New Zealand to find qualified, registered professionals. We review your registration status, specialism and goals, match you to suitable roles, support your application and interview, and stay involved through onboarding.",
      },
      {
        question: "Will I be charged for your recruitment service?",
        answer:
          "No. Recruitment is free for candidates in the UK, Ireland and New Zealand, and our New Zealand registration support is free too. We are listed on the NHS Employers Ethical Recruiters List, we follow the UK Code of Practice for international recruitment, and we never charge candidates for recruitment.",
      },
      {
        question: "What kind of employers do you work with?",
        answer:
          "Healthcare employers across the United Kingdom and Ireland, matched to your registration status and clinical specialism. The employer is named to you before you are asked to commit to any opportunity.",
      },
      {
        question: "How do I know a recruiter is legitimate?",
        answer:
          "Ask for the company registration number and verify it yourself on the public register. Ours is 16913776, registered in England and Wales. Ask who pays the recruiter and for what. Ask for the employer's name in writing. A recruiter who will not answer those questions plainly has told you what you need to know.",
      },
      {
        question: "What happens if I change my mind?",
        answer:
          "You can withdraw at any stage. Relocating is a significant decision and there is no penalty for deciding a role is not right for you.",
      },
    ],
  },
  {
    category: "New Zealand",
    items: [
      {
        question: "Do you help healthcare professionals move to New Zealand?",
        answer:
          "Yes. Our New Zealand focus is allied health: free registration support with the Physiotherapy Board, Occupational Therapy Board, Medical Radiation Technologists Board and Medical Sciences Council, and free recruitment into New Zealand roles. We welcome graduates from the UK, Ireland, the USA, Canada, South Africa and Australia.",
      },
      {
        question: "Which professions can you support in New Zealand?",
        answer:
          "Our priority is the five most in-demand allied health professions: physiotherapists (PBNZ), occupational therapists (OTBNZ), radiographers and sonographers (MRTB) and medical laboratory scientists (MSC). We can also help registered nurses (NCNZ), doctors (MCNZ), psychologists (NZPB), paramedics (Paramedic Council), dietitians (Dietitians Board), podiatrists (Podiatrists Board) and speech and language therapists (NZSTA).",
      },
      {
        question: "Is New Zealand registration support really free?",
        answer:
          "Yes. Our New Zealand registration support and our recruitment service are both free for candidates. We never charge candidates for recruitment.",
      },
      {
        question: "Do you give New Zealand visa or immigration advice?",
        answer:
          "No. We provide registration and recruitment support only. New Zealand immigration advice can only be given by licensed immigration advisers or exempt people, so for visa questions please use Immigration New Zealand or a licensed adviser.",
      },
    ],
  },
  {
    category: "Visas & immigration",
    items: [
      {
        question: "Do I need a job offer before applying for a work visa?",
        answer:
          "Yes. Both the UK Health and Care Worker visa and Ireland's Critical Skills Employment Permit are employer-linked. The UK route additionally requires a Certificate of Sponsorship from an employer holding a valid sponsor licence.",
      },
      {
        question: "What is a Certificate of Sponsorship?",
        answer:
          "It is a digital reference issued by your UK employer confirming the details of your job offer. You cannot apply for the Health and Care Worker visa without one, and your visa application must match its details precisely.",
      },
      {
        question: "Can my family come with me?",
        answer:
          "Both the UK and Ireland generally allow eligible dependants to apply alongside the main applicant on the relevant routes. The requirements depend on your specific route and circumstances, so this is worth talking through directly.",
      },
      {
        question: "Can I apply for a student visa before completing registration?",
        answer:
          "Yes. A student visa is assessed on your course offer and your ability to meet the financial and documentary requirements, not on your professional registration status. Many people study first and pursue registration afterwards.",
      },
      {
        question: "Do you provide immigration advice?",
        answer:
          "We provide guidance on preparing and evidencing applications, and on how the routes fit together with registration and employment. Information on this website is general guidance rather than legal or immigration advice, and decisions rest with the relevant immigration authority. Where your circumstances call for regulated immigration advice, we will say so.",
      },
    ],
  },
  {
    category: "Working with us",
    items: [
      {
        question: "Where are you based?",
        answer:
          "Britwington Consultancy UK Ltd is registered in England and Wales, company number 16913776, with a registered office at 124–128 City Road, London, EC1V 2NX. We work with healthcare professionals internationally.",
      },
      {
        question: "How quickly will you respond to my enquiry?",
        answer:
          "We aim to respond to enquiries within one working day. If your matter is urgent, calling or messaging us directly is usually faster than the contact form.",
      },
      {
        question: "What happens to the information I send you?",
        answer:
          "It is used to respond to your enquiry and to advise on your route. We do not sell or share your details with third parties for marketing. Our Privacy Policy sets out how your information is handled and the rights you have over it.",
      },
      {
        question: "Can you help if my application has already stalled?",
        answer:
          "Yes, and this is a common reason people get in touch. We can look at whether the issue is fixable within your current route or whether a different route would serve you better. Either way, an honest assessment is more useful than encouragement.",
      },
    ],
  },
];

/** Visa questions are hidden while visa services are paused. */
export const faqCategories: FaqCategory[] = allFaqCategories.filter(
  (category) => category.category !== "Visas & immigration"
);

export const flatFaq: FaqItem[] = faqCategories.flatMap((category) => category.items);

/** A short, high-intent subset used for the homepage preview. */

export const featuredFaq: FaqItem[] = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[1].items[1],
  faqCategories[2].items[1],
  faqCategories[3].items[0],
  faqCategories[1].items[4],
];
