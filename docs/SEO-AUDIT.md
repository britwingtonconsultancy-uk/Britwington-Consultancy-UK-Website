# SEO & Meta Audit: britwington.com

Audit date: 18 December 2026. Scope: all 44 pages in the sitemap, on the new
build (branch `feature/nz-premium-seo-update`), plus a check of the live site
and of search visibility.

## Summary

| Check | Result |
|---|---|
| Pages audited | 44 (every URL in the sitemap) |
| Pages passing every check | **42 / 44** (the two short legal titles are fine) |
| Broken internal links | **0** |
| Duplicate titles / descriptions | **0 / 0** |
| One H1 per page | **44 / 44** |
| Canonical URL on every page | **44 / 44** |
| Structured data (JSON-LD) valid | **44 / 44** |
| Share image (WhatsApp, Facebook, LinkedIn) | **44 / 44** (was 1 / 44, fixed in this audit) |
| "Consultation" wording | **0** pages |
| Long dash "—" in visible text | **0** pages |
| Sitemap + robots.txt | Present; NZ allied pages ranked highest |

## Fixed during this audit

1. **Share image missing on 43 pages.** Only the homepage had a preview image,
   site name and locale when shared. Every inner page now has them
   (`src/lib/seo.ts`).
2. **Over-length titles and descriptions trimmed**: Contact, Insights,
   New Zealand destination, HCPC registration.

## Current Google visibility (honest picture)

- A search for "Britwington Consultancy UK" returns a company-data site
  (Companies House aggregator), **not britwington.com**. The website is not yet
  showing in search for its own name.
- For the target searches ("physiotherapist jobs New Zealand", "radiographer
  jobs New Zealand MRTB", "ethical healthcare recruitment UK") the results are
  dominated by Health New Zealand (Te Whatu Ora), Seek, Indeed, the CSP, the
  Society of Radiographers and NHS Employers. britwington.com does not appear.
- This is expected for a new domain with no Search Console set-up and few
  links pointing at it. It is a visibility problem, not a page-quality problem.
- Note: Health New Zealand advertises reimbursing registration costs for some
  hires. Our pages say registration **support** is free, which stays accurate;
  avoid ever implying we pay registration fees.

## What will move rankings (in order)

1. **Go live** with this update (the new titles and pages are not live yet:
   the live homepage title is still "Healthcare Registration, Recruitment &
   Visas | UK & Ireland").
2. **Google Search Console**: add britwington.com as a Domain property,
   verify through your domain's DNS, then submit `sitemap.xml`. Use
   "Request indexing" on the homepage and the 5 NZ allied pages.
3. **Google Business Profile** for the City Road office (brand searches and
   map results).
4. **Links to the site**: Instagram bio link, LinkedIn company page,
   Facebook page, and directory listings (Clutch, Yell, Bing Places). Check
   whether the NHS Employers Ethical Recruiters List entry can show the
   website address.
5. **Bing Webmaster Tools**: import from Search Console in one click.
6. **Content**: one new article a month on a target search, e.g.
   "How to register as a physiotherapist in New Zealand (PBNZ)", "MRTB
   registration for UK radiographers", "UK biomedical scientist to NZ medical
   laboratory scientist".
7. Re-check rankings 4 to 6 weeks after indexing in Search Console
   (Performance report: queries, impressions, average position).

## Page-by-page

Title length includes " | Britwington". Targets: title 30 to 60, description
70 to 160, at least 300 words.

| Page | Title | Title chars | Desc chars | Words |
|---|---|---|---|---|
| `/` | Free Healthcare Recruitment: UK, Ireland & NZ | 59 | 159 | 2205 |
| `/services` | Healthcare Recruitment & Registration Services | 60 | 153 | 907 |
| `/who-we-help` | Who We Help: Nurses, Doctors, AHPs & Students | 59 | 144 | 504 |
| `/destinations` | UK vs Ireland vs New Zealand Healthcare Jobs | 58 | 140 | 597 |
| `/process` | How It Works: Your Route, Step by Step | 52 | 131 | 1157 |
| `/about` | About Britwington Consultancy UK Ltd | 50 | 152 | 1037 |
| `/faq` | Frequently Asked Questions | 40 | 138 | 1576 |
| `/insights` | Insights for Healthcare Professionals | 51 | 139 | 632 |
| `/contact` | Contact Us: Call, WhatsApp or Email | 49 | 141 | 851 |
| `/services/nz-physiotherapist-registration` | Physiotherapist Jobs in New Zealand, Free | 55 | 146 | 1047 |
| `/services/nz-occupational-therapist-registration` | Occupational Therapist Jobs New Zealand | 53 | 150 | 1073 |
| `/services/nz-radiographer-registration` | Radiographer Jobs in New Zealand, Free | 52 | 143 | 1053 |
| `/services/nz-sonographer-registration` | Sonographer Jobs in New Zealand, Free | 51 | 149 | 1039 |
| `/services/nz-medical-laboratory-scientist-registration` | Medical Lab Scientist Jobs New Zealand | 52 | 150 | 1084 |
| `/services/new-zealand-healthcare-recruitment` | New Zealand Healthcare Jobs, Free Recruitment | 59 | 158 | 1020 |
| `/services/nz-nursing-registration` | NCNZ Registration Support for Overseas Nurses | 59 | 148 | 1185 |
| `/services/nz-medical-registration` | MCNZ Registration Support for Doctors | 51 | 154 | 1074 |
| `/services/nz-allied-health-registration` | NZ Allied Health Registration Support, Free | 57 | 145 | 1072 |
| `/services/hcpc-registration` | HCPC Registration Support for the UK | 50 | 149 | 1019 |
| `/services/coru-registration` | CORU Registration Support for Ireland | 51 | 160 | 893 |
| `/services/gmc-registration` | GMC Registration for International Doctors | 56 | 159 | 890 |
| `/services/nmc-registration` | NMC Registration Support for Nurses & Midwives | 60 | 153 | 905 |
| `/services/healthcare-recruitment` | Free Healthcare Recruitment, UK & Ireland | 55 | 154 | 1050 |
| `/services/interview-preparation` | Healthcare Interview Preparation | 46 | 134 | 902 |
| `/services/ethical-recruitment` | Ethical Healthcare Recruitment | 44 | 145 | 1075 |
| `/services/career-guidance` | Healthcare Career Guidance | 40 | 141 | 1131 |
| `/who-we-help/nurses` | Nursing Jobs UK, Ireland & New Zealand | 52 | 147 | 1158 |
| `/who-we-help/doctors` | Doctor Jobs in the UK & New Zealand | 49 | 156 | 1110 |
| `/who-we-help/allied-health-professionals` | Allied Health Jobs UK, Ireland & New Zealand | 58 | 149 | 1140 |
| `/who-we-help/students` | Study Routes for Healthcare Students | 50 | 154 | 1055 |
| `/destinations/united-kingdom` | Work in UK Healthcare: Registration & Jobs | 56 | 145 | 788 |
| `/destinations/ireland` | Work in Irish Healthcare: CORU & Jobs | 51 | 147 | 743 |
| `/destinations/new-zealand` | Allied Health Jobs in New Zealand, Free | 53 | 145 | 1003 |
| `/insights/how-to-register-as-a-nurse-in-new-zealand` | How to Register as a Nurse in New Zealand | 55 | 143 | 852 |
| `/insights/new-zealand-allied-health-registration-boards-explained` | NZ Allied Health Registration Boards Explained | 60 | 145 | 761 |
| `/insights/uk-ireland-or-new-zealand-for-healthcare-professionals` | UK vs Ireland vs New Zealand for Healthcare | 57 | 136 | 746 |
| `/insights/choosing-between-the-uk-and-ireland` | UK or Ireland? Choosing Your Destination | 54 | 119 | 1195 |
| `/insights/what-ethical-recruitment-should-look-like` | Ethical Recruitment: What Good Looks Like | 55 | 147 | 985 |
| `/insights/documents-that-delay-registration-applications` | Why Registration Applications Get Delayed | 55 | 142 | 1047 |
| `/insights/preparing-for-a-values-based-interview` | Preparing for a Values-Based Interview | 52 | 143 | 1007 |
| `/legal/privacy-policy` | Privacy Policy | 28 | 97 | 1127 |
| `/legal/terms` | Terms of Use | 26 | 74 | 815 |
| `/legal/ethical-recruitment-policy` | Ethical Recruitment Policy | 40 | 100 | 805 |
| `/legal/accessibility` | Accessibility Statement | 37 | 105 | 595 |
