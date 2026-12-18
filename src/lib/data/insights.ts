import type { Insight } from "@/lib/types";
import { nzInsights } from "@/lib/data/insights-nz";

/**
 * Editorial content.
 *
 * Articles are typed data rather than MDX so the blog ships with zero extra
 * build tooling and every post is guaranteed to have the fields the templates
 * and structured data depend on. Swapping in a CMS later means replacing this
 * module's exports — see the "Content lives in src/lib/data/" section of README.md.
 *
 * Content covers process and requirements at a general level only. Nothing here
 * states fees, processing times or regulator policy, all of which change; always
 * point readers to the regulator or immigration authority for current detail.
 */
const coreInsights: Insight[] = [
  {
    slug: "choosing-between-the-uk-and-ireland",
    title: "UK or Ireland? How to choose your destination as a healthcare professional",
    seoTitle: "UK or Ireland? Choosing Your Destination",
    description:
      "The trade-offs that actually matter when deciding between a healthcare career in the United Kingdom and one in Ireland.",
    category: "Careers",
    publishedAt: "2026-01-14",
    readingMinutes: 7,
    excerpt:
      "Most people choose a destination before they understand what the choice involves. Here is what genuinely differs between the two systems, and how to weigh it against your own qualification and circumstances.",
    sections: [
      {
        heading: "Start with your regulator, not the country",
        paragraphs: [
          "The most common mistake is choosing a country first and discovering the regulatory implications afterwards. It is worth inverting that. Your profession determines which regulator assesses you, and the regulator determines almost everything about your timeline, your evidence requirements and your cost.",
          "In the United Kingdom, three bodies divide the field: the Nursing and Midwifery Council for nurses and midwives, the General Medical Council for doctors, and the Health and Care Professions Council for allied health and science professions. Ireland consolidates health and social care regulation under CORU, organised into profession-specific registration boards.",
          "If your profession is regulated in one country and not the other, the decision has effectively been made for you. Check this first. It takes an afternoon and can save a year.",
        ],
      },
      {
        heading: "English language requirements differ meaningfully",
        paragraphs: [
          "This is one of the clearest practical differences between the two systems. The HCPC requires evidence of English proficiency in most cases, typically through IELTS, unless you qualify for an exemption based on your training history. CORU does not apply a universal language testing requirement. Whether one applies to you depends on your specific registration board and your qualification background.",
          "For a professional whose training was not delivered in English and who has not yet sat a test, this difference can reshape the entire timeline. Test availability, preparation time and score validity periods all sit on the critical path.",
        ],
      },
      {
        heading: "The immigration routes are structured differently",
        paragraphs: [
          "The UK's Health and Care Worker visa is a route created specifically for the healthcare sector. It requires a job offer and a Certificate of Sponsorship from a licensed employer, which means your employer must hold a sponsor licence and must be willing to sponsor you.",
          "Ireland's Critical Skills Employment Permit works from a different starting point: it is built around occupations the state has identified as being in demand, published on the Critical Skills Occupations List. It is also employer-linked, so a confirmed job offer must be in place first.",
          "Both are employer-dependent, but the qualifying condition differs. The UK asks whether your employer can sponsor. Ireland asks whether your occupation is on the list. Which question is easier to answer depends entirely on your specific role.",
        ],
      },
      {
        heading: "Sequencing matters more than either choice",
        paragraphs: [
          "Whichever destination you choose, registration and employment have to be sequenced deliberately. Most healthcare employers in both countries want your professional registration in place, or demonstrably in progress, before committing to sponsorship. That means registration usually leads, with recruitment running alongside rather than after it.",
          "Professionals who treat these as sequential steps (complete registration entirely, then begin looking for work) often add months to their timeline unnecessarily. Professionals who treat them as fully parallel sometimes find themselves with an offer they cannot yet act on. The right balance is specific to your route.",
        ],
      },
      {
        heading: "Questions worth answering before you commit",
        paragraphs: [
          "Before choosing, get clear answers to the following. If you cannot answer them yet, that is itself useful information about where to focus.",
        ],
        list: [
          "Which regulator covers my profession in each country, and is my profession regulated in both?",
          "Does my occupation appear on Ireland's Critical Skills Occupations List?",
          "Do I need an English language test for my route, and if so which test and what score?",
          "How recently have I practised, and does that affect my eligibility?",
          "Will my qualification be assessed as equivalent, or should I expect a request for further evidence?",
          "Am I moving alone or with dependants, and how does each route treat that?",
        ],
      },
      {
        heading: "There is no universally better answer",
        paragraphs: [
          "For some professions one country is clearly faster. For others the practical difference is small and the decision comes down to where you would rather build a life. What matters is that the choice is made with the relevant facts in front of you rather than on general impressions.",
          "If you would like to talk through how these considerations apply to your specific qualification and circumstances, that is what our career guidance conversation is for.",
        ],
      },
    ],
    related: [
      "what-ethical-recruitment-should-look-like",
      "preparing-for-a-values-based-interview",
    ],
  },

  {
    slug: "what-ethical-recruitment-should-look-like",
    title: "What ethical recruitment should look like, and the warning signs it does not",
    seoTitle: "Ethical Recruitment: What Good Looks Like",
    description:
      "How to tell a legitimate international healthcare recruiter from one that will cost you, using questions you can ask before you commit to anything.",
    category: "Recruitment",
    publishedAt: "2026-02-04",
    readingMinutes: 6,
    excerpt:
      "International healthcare professionals are among the most frequently exploited groups in global recruitment. These are the questions that separate a legitimate recruiter from one that will cost you.",
    sections: [
      {
        heading: "Why this matters more in healthcare than most sectors",
        paragraphs: [
          "International healthcare recruitment involves people making a decision with enormous personal stakes, often from a country where they cannot easily verify claims about employers thousands of miles away, and frequently under financial pressure. That combination attracts bad actors.",
          "The consequences are not abstract. Professionals have arrived to find the role different from what was described, the salary lower, or the employer unaware of commitments made on their behalf. Others have paid substantial sums for introductions that never materialised.",
        ],
      },
      {
        heading: "The questions worth asking every recruiter",
        paragraphs: [
          "You are entitled to clear answers to all of the following before you commit to anything. A recruiter who deflects, delays or treats these as unreasonable is telling you something important.",
        ],
        list: [
          "Who pays you, and for what? A recruiter's income should never depend on a payment from the candidate.",
          "What is the company registration number? Verify it on the public register yourself, do not accept a screenshot.",
          "Which employer is this, by name? Vagueness about the employer's identity this late in a conversation is a warning sign.",
          "What exactly is the role, the location and the salary? Get it in writing before you decide anything.",
          "What happens if I withdraw? A legitimate process has no penalty for changing your mind.",
          "Will you hold any of my original documents? The answer should be no.",
        ],
      },
      {
        heading: "Specific warning signs",
        paragraphs: [
          "Some patterns recur often enough to be worth naming directly.",
        ],
        list: [
          "Any request for payment in exchange for a job introduction, placement, or 'processing' of an opportunity.",
          "Pressure to decide quickly, or a deadline that appears without explanation.",
          "A request to hand over your passport or original certificates for safekeeping.",
          "Reluctance to name the employer until after you have signed something.",
          "Terms that change between conversation and contract.",
          "Communication only through personal messaging accounts, with no verifiable company presence.",
        ],
      },
      {
        heading: "Verify independently, always",
        paragraphs: [
          "The single most useful habit is checking claims yourself rather than accepting documentation provided to you. Company registration numbers can be verified on the public register for the relevant jurisdiction. Regulator registration can be checked directly with the regulator. Employers can usually be contacted through their own published channels.",
          "This is not cynicism. It is the ordinary due diligence any significant decision deserves. A legitimate recruiter expects it and will make verification easy.",
        ],
      },
      {
        heading: "What to do if something feels wrong",
        paragraphs: [
          "Raise it directly and in writing, as early as you can. Keep a record of what you were told and when. If the answers do not resolve your concern, step back. The cost of pausing is almost always lower than the cost of proceeding on terms you do not fully understand.",
          "An ethical process depends on candidates feeling able to challenge it. If asking a reasonable question changes how you are treated, you have learned what you needed to know.",
        ],
      },
    ],
    related: [
      "choosing-between-the-uk-and-ireland",
      "documents-that-delay-registration-applications",
    ],
  },

  {
    slug: "documents-that-delay-registration-applications",
    title: "The documentation gaps that delay registration applications most often",
    seoTitle: "Why Registration Applications Get Delayed",
    description:
      "Most registration delays are caused by a small number of avoidable documentation problems. Here is what they are and how to get ahead of them.",
    category: "Registration",
    publishedAt: "2026-03-11",
    readingMinutes: 6,
    excerpt:
      "Regulators rarely reject strong applications outright. Far more often they pause them and request further information, and the reasons cluster around a handful of predictable gaps.",
    sections: [
      {
        heading: "Delay is more common than refusal",
        paragraphs: [
          "For well-qualified international applicants, outright refusal is comparatively unusual. What happens far more often is a request for further information: the assessor cannot confirm something from what was submitted, so the application pauses while they ask.",
          "Each of those pauses costs weeks. The good news is that the causes cluster around a small number of predictable gaps, most of which can be closed before submission.",
        ],
      },
      {
        heading: "Verification that depends on someone else",
        paragraphs: [
          "Regulators generally verify qualifications directly with the awarding institution rather than accepting your copies. This puts a step on your critical path that you do not control, and institutions vary enormously in how quickly they respond, particularly for graduates from many years ago.",
          "Contact your institution early, before you submit, and confirm who handles verification requests and what they need. Establishing that relationship in advance is one of the highest-value things you can do.",
        ],
      },
      {
        heading: "Evidence of recent practice",
        paragraphs: [
          "Regulators look at how recently you have practised, not only what you originally qualified in. Gaps in practice are not disqualifying, but they usually attract questions, and vague employer references make those questions harder to answer.",
          "References that state your role, your dates of employment and the nature of your clinical work in specific terms are considerably more useful than general character references. Ask for what you actually need rather than accepting whatever is offered.",
        ],
      },
      {
        heading: "Names that do not match across documents",
        paragraphs: [
          "This is more common than people expect and causes real delay. A name that appears differently across your passport, degree certificate, marriage certificate and professional references creates an identity question that has to be resolved before assessment continues.",
          "If your documents are inconsistent (through marriage, transliteration, or a change in naming convention) gather the evidence that links them together and submit it up front rather than waiting to be asked.",
        ],
      },
      {
        heading: "Personal statements written against the wrong standard",
        paragraphs: [
          "Where a personal statement is required, it is assessed against profession-specific standards of proficiency. A statement written in general terms about your experience, without connecting it to the standards your assessor is actually working from, gives them nothing to assess against.",
          "Read the standards for your specific profession, then write against them explicitly. This is the difference between a statement that describes your career and one that evidences your competence.",
        ],
      },
      {
        heading: "Language test timing",
        paragraphs: [
          "Where a language test is required, scores have validity periods and test dates are not always available when you want them. A test sat too early can expire before your application concludes; a test left too late holds up everything behind it.",
          "Confirm the requirement that applies to your route early, then plan the test date around your intended submission rather than treating it as something to arrange later.",
        ],
      },
      {
        heading: "The general principle",
        paragraphs: [
          "Assessors are not looking for reasons to refuse you. They are trying to confirm specific things, and a delay usually means something they needed to confirm was not evidenced clearly enough. Preparing an application as though the assessor has no context beyond what you have provided is the most reliable way to avoid this.",
          "Requirements differ by regulator and by profession, and they are revised over time. Always confirm the current requirements with the relevant regulator before you submit.",
        ],
      },
    ],
    related: [
      "choosing-between-the-uk-and-ireland",
      "preparing-for-a-values-based-interview",
    ],
  },

  {
    slug: "preparing-for-a-values-based-interview",
    title: "How to prepare for a values-based healthcare interview",
    seoTitle: "Preparing for a Values-Based Interview",
    description:
      "Values-based questions catch out strong clinicians who prepared only for clinical ones. Here is how the format works and how to prepare for it.",
    category: "Careers",
    publishedAt: "2026-04-08",
    readingMinutes: 5,
    excerpt:
      "Strong clinicians often underperform in UK and Ireland healthcare interviews for a reason that has nothing to do with clinical ability: they prepared for the wrong kind of question.",
    sections: [
      {
        heading: "What a values-based question is actually testing",
        paragraphs: [
          "Healthcare interviews in the UK and Ireland commonly combine three things: clinical scenarios, competency questions, and values-based questions. The third is the one international candidates most often have no prior experience of.",
          "A values-based question asks how you behaved in a situation that tested your judgement, your integrity or your treatment of others. It is not testing clinical knowledge. It is testing whether the way you work matches the way the organisation expects its staff to work.",
        ],
      },
      {
        heading: "Why strong candidates underperform",
        paragraphs: [
          "The usual failure is answering a values question as though it were a clinical one. Asked about a time you disagreed with a colleague's decision, a candidate describes the clinical reasoning in detail and never addresses how they handled the disagreement itself, which was the entire question.",
          "The second failure is abstraction. 'I always put the patient first' is not an answer. It describes an intention rather than a behaviour, and gives the panel nothing to assess.",
        ],
      },
      {
        heading: "Prepare examples, not answers",
        paragraphs: [
          "Trying to predict specific questions does not work well. Preparing a bank of real situations from your own practice works much better, because a single well-understood example can answer several different questions.",
          "Aim for six to eight situations covering a spread: a conflict with a colleague, a mistake you made, a time you raised a concern, a time you supported someone struggling, a time you had to prioritise under pressure, a time you dealt with a distressed patient or family.",
        ],
      },
      {
        heading: "Structure each example the same way",
        paragraphs: [
          "For each situation, be able to state clearly and briefly: the context, what specifically was at stake, what you personally did, why you chose that action, and what happened as a result. Structures such as STAR exist to enforce exactly this discipline.",
          "The part candidates most often omit is why they chose that action. That reasoning is usually what the values question was asking about in the first place.",
        ],
      },
      {
        heading: "Say 'I', and be willing to describe a mistake",
        paragraphs: [
          "Panels need to hear what you did, not what the team did. Describing collective action is a common habit in many working cultures, and it makes your individual contribution impossible to assess. Be specific about your own role.",
          "Equally, a question about a mistake is not a trap. Answering it with a non-mistake reads as evasion. A real error, honestly described, followed by what you changed afterwards, is a strong answer. It demonstrates exactly the reflective practice the question is testing for.",
        ],
      },
      {
        heading: "Practise aloud, under conditions",
        paragraphs: [
          "Rehearsing in your head is not the same skill as answering aloud to a panel. The gap between the two is where most preparation fails, and it is why structured mock interviews with direct feedback make such a disproportionate difference.",
          "If you have an interview coming up and would like to practise properly, our interview preparation service exists for precisely this.",
        ],
      },
    ],
    related: [
      "what-ethical-recruitment-should-look-like",
      "documents-that-delay-registration-applications",
    ],
  },
];

export const insights: Insight[] = [...nzInsights, ...coreInsights];

export function getInsightBySlug(slug: string): Insight | undefined {
  return insights.find((insight) => insight.slug === slug);
}

export function getSortedInsights(): Insight[] {
  return [...insights].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getRelatedInsights(insight: Insight, limit = 2): Insight[] {
  const explicit = insight.related
    .map(getInsightBySlug)
    .filter((item): item is Insight => Boolean(item));

  if (explicit.length >= limit) return explicit.slice(0, limit);

  const fallback = getSortedInsights().filter(
    (candidate) =>
      candidate.slug !== insight.slug &&
      !explicit.some((item) => item.slug === candidate.slug)
  );

  return [...explicit, ...fallback].slice(0, limit);
}

export const insightCategories = [
  "Registration",
  "Recruitment",
  "Visas",
  "Careers",
] as const;
