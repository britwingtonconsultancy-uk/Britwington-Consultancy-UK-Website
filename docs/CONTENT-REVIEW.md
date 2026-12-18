# Content review — required before launch

> **Update, December 2026.** The business has confirmed the following, and they
> are now published: Britwington is listed on the NHS Employers Ethical
> Recruiters List; follows the UK Code of Practice for international
> recruitment; never charges candidates for recruitment (UK, Ireland and New
> Zealand); and provides free New Zealand registration support. New Zealand
> content is registration and recruitment support only, with no New Zealand
> immigration advice (Immigration Advisers Licensing Act 2007). Irish nurses
> are now correctly shown as regulated by NMBI, not CORU.

This site was built strictly from the business information supplied by
Britwington Consultancy UK Ltd. Nothing was invented. This document lists every
place where a decision was made about content accuracy, so the business can
confirm or correct it before the site goes live.

**Read this before publishing.** Several items are commercially significant.

---

## 1. Claims that were removed

An earlier draft of the content in this repository contained assertions that
were **not** present in the supplied business information. They have been
removed or rewritten, because publishing an unverifiable claim about ethical
recruitment credentials is exactly the risk the site's positioning warns
candidates about.

| Removed claim | Where it appeared | Why |
|---|---|---|
| "Our application to the Ethical Recruiters List (ERL) is currently in progress" | Recruitment FAQ, recruitment service overview | Specific, externally verifiable claim about a third-party register. Not in the supplied information. |
| "Britwington never charges candidates recruitment or placement fees — ever" / "Zero candidate fees" / "£0" | Recruitment service, FAQ, meta descriptions | A firm policy commitment not stated in the supplied information. See item 2 — this one is worth reinstating if true. |
| "We operate in line with the UK Code of Practice for International Recruitment" | Recruitment service overview and benefits | Claims adherence to a named external standard. Not supplied. |
| "NHS-aligned and HSE-aligned employers" | Recruitment service, FAQ, homepage card | Implies a formal relationship with the NHS and HSE that was not stated. Replaced with "healthcare employers across the United Kingdom and Ireland". |
| "13 regulated professions" (HCPC) | HCPC service page ×3 | The number of professions the HCPC regulates changes over time; a hard number will date. Replaced with a descriptive list plus a pointer to the current register. |
| "commonly around six months" (internship requirement) | Registration FAQ | Specific requirement figure that varies by regulator and profession. |
| Named sample testimonials | `src/lib/data/testimonials.ts` | Retained but clearly marked as placeholder and **not rendered anywhere on the site**. See item 4. |

---

## 2. Decisions needed from the business

### 2.1 Candidate fees — highest priority

The single most valuable trust signal available to an ethical healthcare
recruiter is a plain statement that candidates are never charged. The site
currently says only that costs are explained in writing before you commit:

> "Any costs that apply to you are set out in writing before you commit to
> anything. You will never be asked to pay for something that has not been
> explained and agreed in advance."

**If Britwington does operate a zero-candidate-fee model, say so explicitly.**
It is a significant competitive differentiator and it directly answers the
question candidates are most anxious about.

Locations to update (each is marked with a `PLACEHOLDER` comment in the code):

- `src/lib/data/faq.ts` → "Recruitment" → "Will I be charged for your recruitment service?"
- `src/lib/data/services.ts` → `healthcare-recruitment` → `faq` → "What will this cost me?"
- Consider adding it to `src/lib/data/site-content.ts` → `valuePillars`

### 2.2 Accreditations and memberships

If Britwington holds — or is genuinely applying for — any of the following, they
should be added, with evidence:

- Ethical Recruiters List (ERL) status
- Adherence to the UK Code of Practice for International Recruitment
- REC, APSCo or similar trade body membership
- ICO registration number (relevant to the privacy policy)

### 2.3 Employer relationships

Confirm how employer relationships may be described. The site currently says
"healthcare employers across the United Kingdom and Ireland". If there are
specific NHS trusts, HSE bodies or private providers that have agreed to be
named, that is a strong trust signal.

### 2.4 Social media profiles

`src/lib/data/company.ts` → `social` is empty. Empty values are filtered out at
render time, so no dead links ship. Add real profile URLs when available — they
also feed the `sameAs` property in the Organization structured data.

### 2.5 Domain name

The site is configured for `https://www.britwington.com`
(`src/lib/data/company.ts` → `siteUrl`). This drives canonical URLs, the
sitemap, Open Graph URLs and all structured data. **Confirm this is correct
before launch** — a wrong value here undermines the entire SEO implementation.

---

## 3. Corrections applied to supplied information

| Supplied | Published as | Reason |
|---|---|---|
| Address: "124–128 City Road" | "124–128 City Road" | Correct as supplied. An earlier draft in this repo had truncated it to "124 City Road"; fixed. |
| Phone: "+44 07760 940401" | Displayed as "+44 7760 940401", linked as `tel:+447760940401` | The supplied string mixes the international prefix `+44` with the national trunk prefix `0`. These are mutually exclusive: in international format the leading `0` is dropped. **Same number**, standards-compliant formatting. If the intended number is different, correct `phoneDisplay` and `phoneHref` in `src/lib/data/company.ts`. |

Everything else — legal name, company number, email, services, target
audiences — is published exactly as supplied.

---

## 4. Placeholders in the codebase

| Item | File | Status |
|---|---|---|
| Testimonials | `src/lib/data/testimonials.ts` | Clearly marked placeholder. **Not rendered on any page.** Delete the file, or replace with real, consented quotes and build a testimonials section. |
| Logo | `src/components/common/logo.tsx` | Typographic wordmark built from the company name, not a supplied brand asset. Replace with the official logo when available. |
| Favicon / app icons | `src/app/icon.svg`, `src/app/apple-icon.svg` | Generated monogram matching the wordmark. Replace alongside the logo. |
| Open Graph image | `src/app/opengraph-image.tsx` | Generated at build time from brand colours and typography. Replace with a designed asset if preferred. |

---

## 5. Legal pages — require professional review

`src/lib/data/legal.ts` contains substantive drafts of four documents:

- Privacy Policy
- Terms of Use
- Ethical Recruitment Policy
- Accessibility Statement

**These are a good-faith starting point, not legal advice, and have not been
reviewed by a solicitor.** Before launch:

1. **Privacy Policy** — verify against actual data handling. Specifically: which
   processors are used (hosting, email delivery, any CRM), actual retention
   periods, whether an ICO registration number should be listed, and whether any
   data is transferred outside the UK.
2. **Terms of Use** — confirm the limitation of liability wording is acceptable.
3. **Ethical Recruitment Policy** — this makes concrete promises to candidates.
   Confirm the business can meet every one of them; remove any it cannot.
4. **Accessibility Statement** — the claims are accurate for the build as
   delivered. Re-verify after any significant content or design change.

The `lastUpdated` date on each is set to `2026-08-01`. Update on revision.

---

## 6. Regulatory content

All content describing HCPC, NMC, GMC, CORU and visa processes is written at a
general level and deliberately avoids stating fees, processing times or specific
policy thresholds, because those change. Every article and service page carries
a note directing readers to confirm current requirements with the relevant
regulator or immigration authority.

If the business wants more specific figures published, they should be sourced
from the regulator and given an owner responsible for keeping them current — a
stale processing time or fee on a consultancy website is a real credibility risk.
