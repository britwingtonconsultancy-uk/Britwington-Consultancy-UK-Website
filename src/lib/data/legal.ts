import { company } from "@/lib/data/company";

/**
 * Legal and policy pages.
 *
 * IMPORTANT: These are drafted as a substantive, good-faith starting point, not
 * as legal advice, and they have not been reviewed by a solicitor. The privacy
 * policy in particular must be checked against the business's actual data
 * handling — the processors listed, retention periods and lawful bases all need
 * confirming before launch. See docs/CONTENT-REVIEW.md.
 */

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export type LegalPage = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  intro: string;
  lastUpdated: string;
  sections: LegalSection[];
};

export const legalPages: LegalPage[] = [
  // -------------------------------------------------------------- privacy
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    seoTitle: "Privacy Policy",
    description: `How ${company.legalName} collects, uses, stores and protects your personal information.`,
    intro: `This policy explains what personal information ${company.legalName} collects when you use this website or enquire about our services, why we collect it, how we look after it, and the rights you have over it.`,
    lastUpdated: "2026-08-01",
    sections: [
      {
        heading: "Who we are",
        paragraphs: [
          `${company.legalName} is registered in England and Wales under company number ${company.registrationNumber}, with a registered office at ${company.addressSingleLine}. For the purposes of UK data protection law, we are the data controller for the information described in this policy.`,
          `If you have any question about this policy or about how your information is handled, contact us at ${company.email} or on ${company.phoneDisplay}.`,
        ],
      },
      {
        heading: "Information we collect",
        paragraphs: [
          "We collect only what we need in order to respond to you and advise on your route. When you submit an enquiry through this website, that includes:",
        ],
        list: [
          "Your name and email address",
          "Your phone or WhatsApp number, where you choose to provide it",
          "Your profession and intended destination country",
          "The service your enquiry relates to",
          "Whatever you choose to tell us in your message, which may include details of your qualifications and professional experience",
          "Your email address alone, if you subscribe to our newsletter",
        ],
      },
      {
        heading: "Sensitive information",
        paragraphs: [
          "Please do not send us health information, immigration status documents, passport scans or other sensitive personal data through the website contact form. If information of that kind is genuinely needed at a later stage, we will tell you and agree a secure way to share it.",
        ],
      },
      {
        heading: "Why we use your information",
        paragraphs: ["We use the information you provide in order to:"],
        list: [
          "Respond to your enquiry and advise on the routes available to you",
          "Provide the registration, recruitment, visa and career services you ask us for",
          "Introduce you to prospective employers, where you have asked us to and with your knowledge",
          "Send you newsletter updates, where you have subscribed",
          "Keep records required for our own legal and accounting obligations",
        ],
      },
      {
        heading: "Our lawful basis for using it",
        paragraphs: [
          "Where you have submitted an enquiry, we process your information because it is necessary to take steps at your request before entering into a contract, and because we have a legitimate interest in responding to people who contact us.",
          "Where you have subscribed to our newsletter, we process your email address on the basis of your consent, which you can withdraw at any time.",
          "Where we are required to retain records for legal, tax or accounting purposes, we process your information to comply with those legal obligations.",
        ],
      },
      {
        heading: "Who we share it with",
        paragraphs: [
          "We do not sell your personal information, and we do not share it with third parties for their own marketing purposes.",
          "We share your information with prospective employers only where you have asked us to represent you, and you will know which employer before we do so.",
          "We use service providers to operate this website and to send email — for example hosting and email delivery providers — who process information on our instructions and under contract. Where any provider is located outside the UK, appropriate safeguards are applied to that transfer.",
        ],
      },
      {
        heading: "How long we keep it",
        paragraphs: [
          "We keep enquiry information for as long as needed to respond and to provide any services you go on to ask for, and then for a reasonable period afterwards in case you return to us. Newsletter subscriptions are kept until you unsubscribe. Records we are legally required to retain are kept for the period the law requires.",
          "If you would like your information deleted sooner, ask us and we will do so unless we are required to keep it.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "Under UK data protection law you have the right to ask for a copy of the personal information we hold about you, to have inaccurate information corrected, to ask us to delete it, to object to or restrict how we use it, and to ask us to transfer it to another provider. Where we rely on your consent, you may withdraw it at any time.",
          `To exercise any of these rights, contact us at ${company.email}. You also have the right to complain to the Information Commissioner's Office, the UK's data protection regulator, if you are unhappy with how we have handled your information.`,
        ],
      },
      {
        heading: "Cookies and analytics",
        paragraphs: [
          "This website does not set advertising or tracking cookies. Your theme preference (light or dark) is stored in your browser's local storage so the site remembers it between visits; that information stays on your device and is never sent to us.",
          "PLACEHOLDER — if analytics or marketing tools are added to this site, this section and a cookie consent mechanism must be added before they are enabled.",
        ],
      },
      {
        heading: "Security",
        paragraphs: [
          "This website is served over an encrypted connection, and we apply appropriate technical and organisational measures to protect the information you send us. No transmission over the internet can be guaranteed completely secure, which is why we ask you not to send sensitive documents through the contact form.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "We may update this policy from time to time. The date at the top of this page shows when it was last revised.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- terms
  {
    slug: "terms",
    title: "Terms of Use",
    seoTitle: "Terms of Use",
    description: `The terms on which you may use the ${company.legalName} website.`,
    intro: `These terms apply to your use of this website. By using the site you accept them. If you do not accept them, please do not use the site.`,
    lastUpdated: "2026-08-01",
    sections: [
      {
        heading: "About us",
        paragraphs: [
          `This website is operated by ${company.legalName}, registered in England and Wales under company number ${company.registrationNumber}, with a registered office at ${company.addressSingleLine}. You can contact us at ${company.email}.`,
        ],
      },
      {
        heading: "The information on this site is general guidance",
        paragraphs: [
          "The content of this website describes registration, recruitment and immigration processes in general terms. It is provided for information only and does not constitute legal advice, immigration advice, or professional advice on your individual circumstances.",
          "Requirements set by regulators such as the HCPC, NMC, GMC and CORU, and by the immigration authorities of the United Kingdom and Ireland, change over time. Always confirm the current position with the relevant body before acting, and do not rely on this website as your only source.",
        ],
      },
      {
        heading: "We cannot guarantee outcomes",
        paragraphs: [
          "Decisions on professional registration rest entirely with the relevant regulator. Decisions on visas and employment permits rest entirely with the relevant immigration authority. Decisions on employment rest with the employer.",
          "Nothing on this website should be read as a promise or guarantee that any application will succeed, or that it will be decided within any particular period.",
        ],
      },
      {
        heading: "Using this website",
        paragraphs: [
          "You may use this site for your own personal, non-commercial purposes. You may not use it in any way that is unlawful, that could damage or impair the site, or that interferes with anyone else's use of it. You may not attempt to gain unauthorised access to the site or any system connected to it.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          `The content, design and branding of this website are owned by ${company.legalName} or used under licence, and are protected by copyright and other intellectual property rights. You may not reproduce, distribute or adapt any part of the site without our written permission, other than incidental copying in the ordinary course of browsing.`,
        ],
      },
      {
        heading: "Links to other websites",
        paragraphs: [
          "This site may link to external websites, including those of regulators and government bodies. Those links are provided for convenience and we are not responsible for the content, availability or accuracy of external sites.",
        ],
      },
      {
        heading: "Our liability",
        paragraphs: [
          "We take reasonable care to keep the information on this site accurate and current, but we do not warrant that it is complete, accurate or up to date at any given moment.",
          "To the extent permitted by law, we exclude liability for loss arising from reliance on the content of this website. Nothing in these terms excludes or limits our liability for death or personal injury caused by negligence, for fraud, or for any other liability that cannot lawfully be excluded.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: [
          "These terms are governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction over any dispute arising from them.",
        ],
      },
      {
        heading: "Changes to these terms",
        paragraphs: [
          "We may revise these terms from time to time. The date at the top of this page shows when they were last updated, and the version in force is the one published here when you use the site.",
        ],
      },
    ],
  },

  // ------------------------------------------------- ethical recruitment
  {
    slug: "ethical-recruitment-policy",
    title: "Ethical Recruitment Policy",
    seoTitle: "Ethical Recruitment Policy",
    description: `The commitments ${company.legalName} makes to every healthcare professional it works with.`,
    intro: `International healthcare professionals are among the most frequently exploited groups in global recruitment. This policy sets out how we recruit, what we will never ask of you, and how to challenge us if we fall short.`,
    lastUpdated: "2026-08-01",
    sections: [
      {
        heading: "Why we publish this",
        paragraphs: [
          "Claiming to be ethical costs nothing. What is worth something is being specific enough that you can hold us to it, which is what this page attempts to be.",
          "Every commitment below is written so that you can tell whether we have met it. If we have not, we would rather you challenged us than quietly walked away.",
        ],
      },
      {
        heading: "What we commit to",
        list: [
          "We tell you what we can and cannot influence, including that no consultancy can guarantee a regulator's or an immigration authority's decision.",
          "We give you an honest assessment of your prospects at the outset, including when a route is a poor fit for your background.",
          "We set out the role, employer, location and contract terms in writing before you are asked to commit to anything.",
          "We disclose that we are engaged by employers, so you always know who is paying us and for what.",
          "We explain any costs that apply to you before you incur them.",
          "We give you time to take advice and compare options, and we do not create artificial deadlines.",
          "We never retain your passport or original certificates.",
          "We support you after placement, through onboarding and arrival.",
        ],
      },
      {
        heading: "What we will never do",
        list: [
          "Ask you to sign terms you have not had a reasonable opportunity to read and understand.",
          "Ask you to commit to a role before you have seen the employer, location and terms in full.",
          "Hold your original documents as a condition of continuing.",
          "Apply pressure, manufactured urgency, or penalties for changing your mind.",
          "Describe a role in terms that differ from the contract you are ultimately offered.",
          "Share your personal information with an employer without your knowledge.",
        ],
      },
      {
        heading: "Your right to walk away",
        paragraphs: [
          "You can end your engagement with us at any point, for any reason or none, without penalty. Relocating internationally is one of the most significant decisions a person makes, and a process that punishes you for reconsidering is not one worth being in.",
        ],
      },
      {
        heading: "How to hold us to this",
        paragraphs: [
          `If anything in your experience of working with us does not match this policy, tell us in writing at ${company.email}. Set out what happened and when. We will look into it and respond to you directly.`,
          "Raise concerns as early as you can. An ethical process depends on candidates feeling able to challenge it, and a concern raised early is far easier to put right than one raised after the fact.",
        ],
      },
      {
        heading: "Verifying us",
        paragraphs: [
          `You are entitled to verify who you are dealing with, and we encourage it. ${company.legalName} is registered in England and Wales under company number ${company.registrationNumber} — you can check that on the public register yourself rather than taking our word for it.`,
          "Apply the same scrutiny to us that you would apply to any other recruiter. A consultancy that treats reasonable verification as an insult has told you something important about itself.",
        ],
      },
    ],
  },

  // -------------------------------------------------------- accessibility
  {
    slug: "accessibility",
    title: "Accessibility Statement",
    seoTitle: "Accessibility Statement",
    description: `How ${company.legalName} approaches accessibility on this website, and how to report a problem.`,
    intro: `We want this website to be usable by as many people as possible, including those using screen readers, keyboard navigation, magnification or other assistive technology.`,
    lastUpdated: "2026-08-01",
    sections: [
      {
        heading: "The standard we aim for",
        paragraphs: [
          "This website has been built to conform to the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. That standard covers how content is presented, how it can be operated without a mouse, and how it behaves with assistive technology.",
        ],
      },
      {
        heading: "What we have done",
        list: [
          "Semantic HTML throughout, with a single H1 per page and a logical heading order.",
          "A skip link so keyboard users can bypass the navigation and reach the main content directly.",
          "Visible focus indicators on every interactive element.",
          "Full keyboard operability, including the navigation menus, accordions and forms.",
          "Form fields with associated labels, clear error messages linked to their inputs, and errors announced to screen readers.",
          "Colour contrast tested against WCAG AA thresholds in both the light and dark themes.",
          "Respect for the operating system's reduced-motion setting — when it is enabled, animations are removed rather than merely shortened.",
          "Text that reflows without loss of content or function at 200% zoom and on small screens.",
          "Descriptive link text, and decorative graphics hidden from assistive technology.",
        ],
      },
      {
        heading: "Known limitations",
        paragraphs: [
          "Accessibility is an ongoing commitment rather than a fixed state, and automated testing does not catch everything. We are not aware of significant barriers at present, but real-world use by people with access needs is the most reliable test there is.",
          "If you encounter something that does not work for you, we would genuinely like to know.",
        ],
      },
      {
        heading: "Reporting a problem",
        paragraphs: [
          `If you have difficulty using any part of this website, contact us at ${company.email} or on ${company.phoneDisplay}. Please tell us the page and what happened, and we will respond and put it right.`,
          "If you need information from this site in a different format, ask us and we will provide it.",
        ],
      },
    ],
  },
];

export function getLegalPageBySlug(slug: string): LegalPage | undefined {
  return legalPages.find((page) => page.slug === slug);
}
