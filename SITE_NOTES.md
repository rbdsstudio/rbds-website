# RBDS website: design, content and search notes (26 Dec 2026)

## What changed in this pass
| Area | Before | After | Why |
|---|---|---|---|
| Homepage length | 16 sections; 11,817px desktop / 20,871px mobile | 10 sections; 8,941px / 15,096px | Repetitive card grids; visitors had to scroll ~25 phone screens |
| Section order | Services → quiz → why → stats → process → work → demos → industries → testimonials → packages → FAQ → articles | Services → **real work** → service finder → why → process → demos → pricing → FAQ → contact | Evidence comes right after the offer |
| Removed from home (still on their own pages) | Stats band, industries grid, 3 empty "Written quote" packages + calculator, articles | One pricing block explaining how quotes work, linking to /pricing | Less repetition; nothing lost (industries, pricing, blog pages remain) |
| Hero | "Digital solutions built for growing businesses." | "Websites and automation for growing businesses." with a concrete lead line | Says what RBDS builds in the first seconds |
| Demo cards | Stock photos (people in meetings) | Real screenshots of each working demo (`public/images/demos/`) | Genuine evidence instead of generic imagery |
| Broken image | Industries "Professional services" (file removed earlier) | Fixed | Broken asset |
| Footer | Huge outlined slogan behind the footer | Removed | Pure decoration |
| FAQ | 8 general questions in one list | 16 questions in 5 topic groups: getting started, pricing and payments, delivery, ownership/AI/security, after launch | Buyers' real questions; heading order fixed (h1 → h2 → h3) |
| Out-of-India claim | "I work with businesses across India and abroad" | India; outside India "ask first" | International billing (GST/FIRC) not settled yet |
| Structured data | Service and About pages referenced `#business`, which didn't exist; founder marked as alumnus while studying | References point to `#organization`; founder `@id` consistent; affiliation instead of alumniOf | Valid entity graph |
| Accessibility | Hidden mobile bar flagged (aria-hidden + focusable) | `inert` only | Lighthouse a11y 95 → 100 on FAQ |
| AI discovery | — | `/llms.txt` with services, readiness, key pages | Emerging convention; not a ranking factor |

## Kept as is
Brand colours (#0B1120, #2563EB, #38BDF8, #FFFFFF, #94A3B8), fonts, logo, components, contact form + Netlify Forms backup, quote-based pricing switch, service pages, demos, blog, policies.

## Test results (local production build, 26 Dec 2026)
- `next build`: passed.
- Overflow at 14 widths (320–2560px) on 10 pages: none.
- Firefox and WebKit, 390px and 1440px: pages 200, no JS errors.
- axe-core WCAG 2.0/2.1/2.2 A/AA on 11 pages: 0 violations.
- Lighthouse (lab, 2-core test machine): home 96/100/100/100 (LCP 2.4 s, CLS 0); FAQ 88–92/100/100/100.
- JSON-LD on home, FAQ, About and a service page: parses; all `@id` references resolve.

## Crawler policy
All crawlers allowed (`/api/` and `/thank-you` excluded). See the portfolio notes for the training-bot opt-out lines if wanted.

## Decisions that need the owner's OK
1. New hero headline and lead line.
2. The 8 new FAQ answers state policies from the Business OS (50/50 payment, refund minus work done, invite-based access, AI use, "support period written in your quote"). Change any that don't match how you want to work.

## Still open
1. Netlify Forms: confirm form detection is on and a test enquiry arrives by email.
2. Google Search Console + Bing Webmaster Tools for rbdsstudio.netlify.app (needs your login); submit the sitemap.
3. Google Business Profile: only if eligible. An online-only business with no shop front should not create one with a fake address.
4. Privacy and Terms pages: legal review before 13 May 2027 (DPDP Rules).
5. A custom domain would help brand search and verified email sending (paid; your decision).

## Launch and security pass (26 Dec 2026, evening)
- Preview deployments now send `Disallow: /` and `noindex` (production unchanged). Tested both ways.
- Optional Search Console / Bing ownership tags via `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION`.
- IndexNow: key file in `public/`, `node scripts/indexnow.mjs` after changes (Bing and partners; not Google).
- Content-Security-Policy added (production only), plus Cross-Origin-Opener-Policy. No violations on any page in Chrome, Firefox or WebKit.
- JSON-LD output escapes `<`.
- `.github/dependabot.yml` (weekly npm + Actions), `SECURITY.md`, stricter `.gitignore`.
- Gitleaks on full history: no leaks. Semgrep: no open findings.
- Next.js 15.3.8 → 15.5.31 (critical image-optimiser advisories; this site uses AVIF). PostCSS and sharp pinned to patched versions via `overrides`. `npm audit`: 0 vulnerabilities.
- `/api/contact`: no fake success for fast human submits, trusted Netlify client IP for rate limiting, service allowlist, header-safe fields, 20 KB body cap. Validation errors are shown instead of being re-sent to the Netlify Forms backup.
- `supabase/contact_messages.sql`: length constraints added (run once in the Supabase SQL editor).

## Legal pages and consent (26 Dec 2026)
- `/privacy`, `/terms`, `/refund-policy` (new) and `/accessibility` are written from what the code really does. If you add a form field, script, integration or payment flow, update `/privacy` in the same change.
- No cookies by default. Google Analytics loads only if `NEXT_PUBLIC_GA_ID` is set **and** the visitor presses Accept in the banner (`components/AnalyticsConsent.jsx`). "Cookie choices" in the footer reopens it; rejecting deletes `_ga` cookies.
- The contact form has no mandatory checkbox. A notice above the Send button explains use, storage and deletion.
- Never show a GSTIN, registration number or street address that does not exist.
