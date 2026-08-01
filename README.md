# Britwington Consultancy UK Ltd — website

Production-ready marketing site for a UK healthcare consultancy supporting
international healthcare professionals with professional registration, ethical
recruitment and visa guidance across the United Kingdom and Ireland.

Built with Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS v4.

> **Before you deploy:** read [`docs/CONTENT-REVIEW.md`](docs/CONTENT-REVIEW.md).
> It lists the content decisions that need the business to confirm or correct
> them — including the candidate-fee policy and the production domain.

---

## Quick start

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000.

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
npx tsc --noEmit # typecheck
```

> On Windows, do not run `npm run build` while `npm run dev` is running — both
> write to `.next` and the dev server will start returning 500s. Stop the dev
> server first, or delete `.next` if it happens.

---

## Architecture

```
src/
├── app/                          routes (App Router)
│   ├── layout.tsx                root shell, metadata, fonts, theme, JSON-LD
│   ├── page.tsx                  homepage
│   ├── actions/contact.ts        server actions for both forms
│   ├── services/[slug]/          12 service pages (SSG)
│   ├── who-we-help/[slug]/       4 audience pages (SSG)
│   ├── destinations/[slug]/      2 country pages (SSG)
│   ├── insights/[slug]/          blog articles (SSG)
│   ├── legal/[slug]/             4 policy pages (SSG)
│   ├── sitemap.ts robots.ts      generated from the content data
│   └── opengraph-image.tsx       social card, generated at build
│
├── components/
│   ├── ui/                       shadcn primitives (Base UI based)
│   ├── layout/                   header, footer, nav, skip link, floating CTA
│   ├── common/                   design-system pieces (cards, heroes, CTAs…)
│   ├── motion/                   scroll-reveal primitives
│   ├── forms/                    consultation + newsletter forms
│   ├── home/                     homepage hero
│   └── seo/                      JSON-LD builders
│
└── lib/
    ├── data/                     ← all site content lives here
    ├── schemas.ts                Zod validation
    ├── delivery.ts               form delivery (email)
    ├── rate-limit.ts             form abuse protection
    ├── types.ts utils.ts
```

### Content lives in `src/lib/data/`

There is no CMS. All content is typed TypeScript data, which means content
errors are compile errors, and pages, navigation, sitemap and structured data
are all generated from one source.

| File | Contains |
|---|---|
| `company.ts` | **Source of truth** for business facts, plus navigation structure |
| `services.ts` | 12 services + category definitions + accessors |
| `audiences.ts` | 4 profession landing pages |
| `destinations.ts` | UK and Ireland country hubs |
| `insights.ts` | Blog articles |
| `faq.ts` | Site-wide FAQ, grouped by topic |
| `legal.ts` | Privacy, terms, ethical recruitment, accessibility |
| `site-content.ts` | Shared narrative blocks (value pillars, journey steps) |

**Adding a service** — append to `services.ts`. The page, its metadata,
structured data, sitemap entry, contact-form topic option and related-service
links all follow automatically. Add the nav entry in `company.ts` → `primaryNav`.

**Adding an article** — append to `insights.ts`. Index, article page, related
links and sitemap entry follow automatically.

---

## Information architecture

```
/                              homepage
/about                         who we are, commitments, company details
/process                       how registration, recruitment and visas sequence
/services                      hub, grouped into three pillars
  /services/[slug]             ×12
/who-we-help                   audience hub
  /who-we-help/[slug]          nurses · doctors · allied health · students
/destinations                  UK vs Ireland comparison
  /destinations/[slug]         united-kingdom · ireland
/insights                      article index
  /insights/[slug]             ×4 seed articles
/faq                           full FAQ, grouped, with jump nav
/contact                       consultation form (accepts ?topic=<service-slug>)
/thank-you                     post-submission (noindex)
/legal/[slug]                  privacy · terms · ethical-recruitment · accessibility
```

43 routes, all statically generated except `/contact` (reads a search param).

The IA is built around three entry points, because healthcare professionals
search in three different ways: by **service** ("HCPC registration"), by
**profession** ("jobs for international nurses UK"), and by **destination**
("work in Irish healthcare"). Each path leads to the same conversion point.

---

## Design system

Defined as CSS custom properties in `src/app/globals.css`.

- **Palette** — deep navy (`navy-50`…`navy-950`) with a gold accent
  (`gold-50`…`gold-900`), available as normal Tailwind utilities
  (`bg-navy-900`, `text-gold-400`). Semantic tokens (`--primary`, `--muted`,
  `--border`…) are defined in OKLCH for both themes.
- **Typography** — Fraunces (display, headings) and Inter (body), self-hosted
  via `next/font` with metric-matched fallbacks so the webfont swap causes no
  layout shift.
- **Dark mode** — full support via `next-themes`, class strategy, no flash.

Shared building blocks live in `src/components/common/`: `PageHero`,
`SectionHeading`, `ServiceCard`, `ProcessTimeline`, `FaqAccordion`, `CtaBand`,
`CtaLink`, `Breadcrumbs`, `Aurora`. Layout uses `Container` and `Section`
(`spacing` and `tone` variants) so vertical rhythm stays consistent.

### Motion

Two deliberately separate mechanisms:

1. **Scroll reveals** (`src/components/motion/reveal.tsx`) — used on every page,
   so they are **not** built on Framer Motion. One `IntersectionObserver` sets a
   data attribute and CSS does the animation. Shipping an animation library
   site-wide to animate opacity and a 24px translate is not a good trade.
2. **Framer Motion** — used where enter/exit orchestration genuinely needs it:
   the header mega-menu and the floating contact widget. Both are
   `next/dynamic` imports, so Framer Motion is code-split out of the shared
   bundle and only loads on interaction or after scrolling.

That split cut shared JS from 235 kB to 187 kB.

---

## Forms

The consultation form uses React Hook Form with a Zod resolver for client-side
UX, and submits to a server action that **re-validates with the same schema** —
client validation is never trusted.

Protection: a honeypot field (which silently returns success so bots learn
nothing) and a fixed-window rate limiter (5 submissions per 10 minutes per IP).

Delivery is provider-agnostic (`src/lib/delivery.ts`). With `RESEND_API_KEY`
set, enquiries are emailed to `CONTACT_INBOX`; without it, submissions are
logged to the console so the full journey works in development with no
third-party account. To use a different provider, replace `sendEmail`.

See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for environment variables and the
production note about the rate limiter.

---

## SEO

- Per-page `title`, `description`, canonical URL, Open Graph and Twitter cards
- **Structured data**: `Organization` + `ProfessionalService` + `WebSite` graph
  (site-wide), `Service`, `FAQPage`, `BreadcrumbList`, `Article`. Page-level
  schema references the organisation by `@id` rather than repeating it.
- Breadcrumbs render the visible trail and its `BreadcrumbList` from the same
  data, so the two cannot drift apart
- `sitemap.xml` and `robots.txt` generated from the content data
- One `<h1>` per page, logical heading order, descriptive link text
- FAQ answers use `hidden="until-found"` — they stay in the DOM for crawlers and
  the browser's own find-in-page can expand them
- Dense internal linking: services ↔ audiences ↔ destinations ↔ articles

---

## Accessibility

Built to WCAG 2.2 AA.

- Skip link, and visible focus rings on every interactive element
- Keyboard-operable nav: the desktop mega-menu is a disclosure pattern with
  `aria-expanded`/`aria-controls`, closing on Escape and on outside click;
  mobile uses an accordion inside a focus-trapped dialog
- Form fields have associated labels, `aria-invalid`, and errors linked via
  `aria-describedby`; the error summary receives focus on failed submission
- `prefers-reduced-motion` removes animation entirely rather than shortening it,
  and is handled in CSS so it applies before hydration
- Content reflows to 320px and at 200% zoom
- Decorative graphics are `aria-hidden`

**Not yet done:** testing with real screen readers (NVDA/JAWS/VoiceOver).
Automated checks catch roughly a third of real issues — budget for a manual pass.

---

## Performance

Production build: **187 kB shared JS, ~167 kB First Load per page**, 43 pages
statically generated.

- Static generation everywhere except `/contact`
- Framer Motion, the mega-menu and the floating widget are code-split
- `optimizePackageImports` tree-shakes `lucide-react`, `framer-motion`, `gsap`
- Icons come from an explicit registry, so only the icons used are bundled
- Fonts self-hosted with `display: swap` and metric-matched fallbacks (no CLS)
- The theme toggle reserves its space before hydration (no CLS)
- Background effects are pure CSS — no canvas, no JS, nothing blocking paint
- Security headers set in `next.config.ts`

**Lighthouse has not been run** — it needs a deployed URL or a local run against
`npm run start`. See `docs/DEPLOYMENT.md`.

---

## Notes on dependencies

- **Base UI, not Radix.** `components.json` uses shadcn's `base-nova` style,
  which is built on `@base-ui/react` — the successor library from the Radix
  team. Same accessibility primitives, same API shape.
- **GSAP** is installed and configured for tree-shaking but not currently used;
  the animation requirements were met with CSS and Framer Motion at lower cost.
  Remove it if you would rather not carry the dependency.
