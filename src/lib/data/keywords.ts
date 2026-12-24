/**
 * Search keywords for every page, keyed by path. This is the only place to edit them.
 *
 * Rules: the first phrase is the page's main target, and no phrase appears on two
 * pages, so pages never compete with each other. New Zealand allied health is the
 * priority. Google ignores the keywords meta tag, so the main phrase also needs to
 * be covered by the page's title, heading and text.
 */
const PAGE_KEYWORDS: Record<string, string[]> = {
  // Main pages
  "/": ["free healthcare recruitment", "New Zealand healthcare recruitment from the UK", "healthcare recruitment UK Ireland New Zealand", "work abroad as an allied health professional", "Britwington", "Britwington Consultancy UK LTD"],
  "/services": ["healthcare registration and recruitment services", "health professional registration support", "HCPC NMC GMC CORU registration help", "New Zealand registration support services"],
  "/who-we-help": ["international healthcare professionals", "support for internationally qualified health professionals", "jobs abroad for healthcare graduates"],
  "/destinations": ["UK vs Ireland vs New Zealand healthcare jobs", "best country for allied health professionals", "healthcare jobs abroad", "compare healthcare careers abroad"],
  "/process": ["how healthcare registration works", "steps to work in New Zealand healthcare", "overseas registration process step by step", "health professional registration checklist"],
  "/about": ["about Britwington", "ethical healthcare recruiter London", "healthcare recruiter City Road London", "NHS Employers Ethical Recruiters List agency"],
  "/faq": ["healthcare registration questions", "is healthcare recruitment free for candidates", "New Zealand registration FAQ", "HCPC and CORU registration FAQ"],
  "/insights": ["healthcare career advice", "overseas registration guides", "New Zealand allied health guides"],
  "/contact": ["contact Britwington", "healthcare recruiter WhatsApp", "New Zealand registration help phone number", "healthcare recruitment agency contact London"],
  "/thank-you": ["Britwington enquiry received"],

  // New Zealand: the five priority professions
  "/services/nz-physiotherapist-registration": ["physiotherapist jobs New Zealand", "PBNZ registration", "physical therapist jobs New Zealand", "physio jobs NZ", "Physiotherapy Board of New Zealand registration", "UK physiotherapist moving to New Zealand", "South African physiotherapist New Zealand", "free PBNZ registration support"],
  "/services/nz-occupational-therapist-registration": ["occupational therapist jobs New Zealand", "OTBNZ registration", "OT jobs NZ", "Occupational Therapy Board of New Zealand registration", "UK occupational therapist moving to New Zealand", "South African occupational therapist New Zealand", "free OTBNZ registration support"],
  "/services/nz-radiographer-registration": ["radiographer jobs New Zealand", "medical imaging technologist jobs New Zealand", "MRTB registration for radiographers", "MIT jobs NZ", "radiologic technologist jobs New Zealand", "CT and MRI radiographer jobs New Zealand", "UK radiographer moving to New Zealand", "South African radiographer New Zealand"],
  "/services/nz-sonographer-registration": ["sonographer jobs New Zealand", "ultrasound jobs New Zealand", "MRTB sonographer registration", "ultrasound technician jobs New Zealand", "cardiac sonographer jobs New Zealand", "UK sonographer moving to New Zealand", "sonography jobs NZ"],
  "/services/nz-medical-laboratory-scientist-registration": ["medical laboratory scientist jobs New Zealand", "biomedical scientist jobs New Zealand", "Medical Sciences Council registration", "medical technologist jobs New Zealand", "lab scientist jobs NZ", "UK biomedical scientist moving to New Zealand", "free MSC registration support"],

  // New Zealand: wider pages
  "/services/nz-allied-health-registration": ["NZ allied health registration", "free New Zealand registration support", "psychologist registration New Zealand", "dietitian registration New Zealand", "podiatrist registration New Zealand", "paramedic registration New Zealand", "NZSTA membership speech and language therapist"],
  "/services/new-zealand-healthcare-recruitment": ["New Zealand healthcare jobs", "healthcare recruitment agency New Zealand", "free recruitment to New Zealand", "New Zealand hospital jobs for overseas applicants", "New Zealand health jobs for UK graduates"],
  "/destinations/new-zealand": ["allied health jobs in New Zealand", "working in New Zealand healthcare", "allied health careers New Zealand", "New Zealand jobs for South African health professionals", "New Zealand jobs for Canadian health professionals"],
  "/services/nz-nursing-registration": ["NCNZ registration", "Nursing Council of New Zealand registration support", "overseas nurse registration New Zealand", "nursing jobs New Zealand"],
  "/services/nz-medical-registration": ["MCNZ registration", "Medical Council of New Zealand registration support", "international medical graduate New Zealand", "doctor jobs New Zealand"],

  // UK and Ireland
  "/services/hcpc-registration": ["HCPC registration support", "HCPC international application", "HCPC registration for overseas physiotherapists", "HCPC registration for overseas radiographers", "HCPC registration for occupational therapists", "HCPC registration for biomedical scientists"],
  "/services/coru-registration": ["CORU registration support", "CORU recognition of international qualifications", "CORU registration for physiotherapists", "CORU registration for occupational therapists", "CORU registration for radiographers"],
  "/services/nmc-registration": ["NMC registration support", "NMC registration for overseas nurses", "NMC registration for overseas midwives", "NMC CBT and OSCE"],
  "/services/gmc-registration": ["GMC registration for international doctors", "GMC registration support", "PLAB route GMC registration", "GMC registration documents"],
  "/services/healthcare-recruitment": ["healthcare recruitment UK and Ireland", "NHS jobs for overseas applicants", "allied health jobs UK", "healthcare jobs in Ireland", "free healthcare recruitment agency UK"],
  "/services/interview-preparation": ["healthcare interview preparation", "NHS interview preparation", "HSE interview preparation", "allied health interview questions"],
  "/services/ethical-recruitment": ["ethical healthcare recruitment", "ethical recruitment agency healthcare", "UK Code of Practice for international recruitment", "no recruitment fees for candidates"],
  "/services/career-guidance": ["healthcare career guidance", "which country to register in", "allied health career options abroad", "overseas health professional career support"],
  "/destinations/united-kingdom": ["work in UK healthcare", "healthcare jobs UK for overseas professionals", "UK healthcare regulators", "allied health careers UK"],
  "/destinations/ireland": ["work in Irish healthcare", "healthcare careers Ireland", "physiotherapy jobs Ireland", "NMBI and CORU registration Ireland"],

  // Who we help
  "/who-we-help/allied-health-professionals": ["allied health jobs UK Ireland New Zealand", "allied health professionals recruitment", "AHP jobs abroad", "overseas allied health professionals"],
  "/who-we-help/nurses": ["nursing jobs UK Ireland New Zealand", "international nurse recruitment", "overseas nurse support", "midwife registration support"],
  "/who-we-help/doctors": ["doctor jobs UK and New Zealand", "international doctor recruitment", "overseas doctor registration support"],
  "/who-we-help/students": ["healthcare study routes", "healthcare courses that lead to registration", "healthcare student career support"],

  // Articles
  "/insights/how-to-register-as-a-nurse-in-new-zealand": ["how to register as a nurse in New Zealand", "NCNZ process for UK nurses", "New Zealand nurse registration steps"],
  "/insights/new-zealand-allied-health-registration-boards-explained": ["New Zealand allied health registration boards", "PBNZ OTBNZ MRTB MSC explained", "which board registers physiotherapists in New Zealand", "Medical Radiation Technologists Board explained"],
  "/insights/uk-ireland-or-new-zealand-for-healthcare-professionals": ["UK, Ireland or New Zealand for healthcare professionals", "New Zealand vs UK healthcare career", "Ireland vs New Zealand physiotherapy"],
  "/insights/choosing-between-the-uk-and-ireland": ["UK or Ireland for healthcare professionals", "HCPC vs CORU", "NMC vs NMBI"],
  "/insights/what-ethical-recruitment-should-look-like": ["what is ethical recruitment", "recruitment agency warning signs", "should candidates pay recruitment fees"],
  "/insights/documents-that-delay-registration-applications": ["registration application delays", "documents for overseas registration", "certificate of good standing healthcare"],
  "/insights/preparing-for-a-values-based-interview": ["values-based interview healthcare", "NHS values interview questions", "how to prepare for a values-based interview"],

  // Legal
  "/legal/privacy-policy": ["Britwington privacy policy"],
  "/legal/terms": ["Britwington terms of use"],
  "/legal/ethical-recruitment-policy": ["Britwington ethical recruitment policy", "candidate fee policy healthcare recruitment"],
  "/legal/accessibility": ["Britwington accessibility statement"],
};

export function keywordsFor(path: string): string[] {
  // A single comma-separated phrase list; commas inside a phrase would split it.
  return (PAGE_KEYWORDS[path] ?? PAGE_KEYWORDS["/"]).map((k) => k.replace(/,/g, ""));
}
