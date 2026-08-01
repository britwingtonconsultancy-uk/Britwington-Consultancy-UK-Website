# Deployment

## 1. Set the production domain first

`src/lib/data/company.ts` → `siteUrl` currently reads:

```ts
siteUrl: "https://www.britwington.com",
```

This single value drives canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph
URLs and every `@id` in the structured data. **Confirm it before the first
deploy.** Getting it wrong silently undermines the entire SEO implementation.

---

## 2. Environment variables

Create `.env.local` locally, and set the same values in your host's dashboard.

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | No | Enables real email delivery. Without it, form submissions are logged to the server console and the form still reports success — the whole journey is testable with no account. |
| `CONTACT_INBOX` | No | Where enquiries are sent. Defaults to `admin@britwington.com`. |
| `CONTACT_FROM` | No | The `From` address. Must be on a domain verified with your email provider. Defaults to Resend's shared onboarding sender, which is fine for testing but **not for production**. |

```bash
# .env.local
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_INBOX=admin@britwington.com
CONTACT_FROM="Britwington Website <website@britwington.com>"
```

### Using a different email provider

Replace `sendEmail` in `src/lib/delivery.ts`. Nothing else needs to change —
the rest of the module builds the message and the server actions only care
whether it throws.

---

## 3. Deploying to Vercel

```bash
npm i -g vercel
vercel
```

Set the **Root Directory** to `britwington-site` if the repository root is the
parent folder. Framework preset: Next.js. Build command and output are detected
automatically.

Add the environment variables above under Settings → Environment Variables, then
redeploy so they take effect.

### Any other Node host

```bash
npm ci
npm run build
npm run start     # serves on $PORT, default 3000
```

Requires Node 20+. The build output includes 43 prerendered pages; only
`/contact` is rendered per-request.

---

## 4. Before going live

- [ ] Confirm `siteUrl` (section 1)
- [ ] Work through [`CONTENT-REVIEW.md`](CONTENT-REVIEW.md) — especially the
      candidate-fee wording and the legal pages
- [ ] Verify the sending domain with your email provider, set `CONTACT_FROM`
- [ ] Submit a test enquiry end to end and confirm it arrives
- [ ] Replace the placeholder logo and icons
- [ ] Add real social profile URLs to `company.ts` → `social`
- [ ] Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools
- [ ] Validate structured data at <https://validator.schema.org> and in Google's
      Rich Results Test
- [ ] Run Lighthouse against the deployed URL (see section 6)
- [ ] Delete or replace `src/lib/data/testimonials.ts`

---

## 5. Production hardening

### Rate limiting

`src/lib/rate-limit.ts` is an in-memory fixed-window limiter. It is fine for a
single long-running instance, but on serverless each instance keeps its own
counters and they reset on cold start, so the effective limit is looser than it
looks.

For meaningful protection under real traffic, back it with shared storage —
Upstash Redis or Vercel KV. The `checkRateLimit(key, { max, windowMs })`
signature is designed so only the internals of that one function change.

### Content Security Policy

`next.config.ts` sets HSTS, `X-Content-Type-Options`, `X-Frame-Options`,
`Referrer-Policy` and `Permissions-Policy`, but deliberately **not** a CSP.

Next injects inline bootstrap scripts, so a strict policy needs per-request
nonces via middleware. Add `middleware.ts`:

```ts
import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");

  const csp = [
    `default-src 'self'`,
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`,
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data: blob:`,
    `font-src 'self'`,
    `connect-src 'self'`,
    `frame-ancestors 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
  ].join("; ");

  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    { source: "/((?!api|_next/static|_next/image|favicon.ico).*)",
      missing: [{ type: "header", key: "next-router-prefetch" }] },
  ],
};
```

Test in report-only mode first — `style-src 'unsafe-inline'` is required by
Tailwind's inline critical CSS and by the inline styles the reveal system uses
for per-element delays.

---

## 6. Measuring performance

Lighthouse needs a real server — do not measure `npm run dev`, which serves
unminified code and dev-only tooling.

```bash
npm run build
npm run start
npx lighthouse http://localhost:3000 --view --preset=desktop
npx lighthouse http://localhost:3000 --view    # mobile
```

Or run it against the deployed URL, which is more representative because it
includes real CDN caching and compression.

Current build characteristics:

| Metric | Value |
|---|---|
| Shared JS | 187 kB |
| First Load JS (typical page) | ~167 kB |
| Prerendered routes | 42 of 43 |
| Render-blocking resources | CSS only |
| Layout shift sources | none known (fonts metric-matched, toggle space reserved) |

If mobile scores need more headroom, the next lever is the `/contact` route
(~310 kB First Load, from React Hook Form + Zod). Moving it to a plain
`useActionState` form with server-side validation only would remove most of
that, at the cost of inline validation UX.
