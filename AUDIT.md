# RBDS website audit (26 Dec 2026)

Live site: https://rbdsstudio.netlify.app (Netlify, Next.js 15, branch `main`).

## Fixed
| ID | Area | Problem | Fix | Verified by |
|---|---|---|---|---|
| R1 | Contact | Live form returned 503 "could not be delivered": no RESEND_API_KEY or Supabase on Netlify | Backup channel: Netlify Forms (`public/__forms.html`, form `enquiry`). Form shows success only if a channel accepted the message | Live POST test (503), local build |
| R2 | Pricing | Unconfirmed draft prices and calculator shown publicly | Hidden behind `PRICES_CONFIRMED` in `data/site.js`; shows "Written quote" | Page checks: 0 "From ₹" |
| R3 | Content | Placeholder business hours | Removed (`site.hours` empty) | Page checks |
| R4 | Content | "100% projects with a written quote first" read like a track record | Replaced with factual stats | Page checks |
| R5 | Content | Tools list claimed WordPress, n8n, Figma, Excel | Trimmed to tools actually used; Vercel → Netlify | Review |
| R6 | Trust | Stock photos of teams in offices (About hero, homepage, FAQ) implied staff and premises | Replaced with solo workspace / screen images | Visual review |
| R7 | Performance | 34 unused files (4.9 MB) in `public/`, oversized video posters | Removed unused files (grep-checked); posters 1280→960px | Lighthouse home 86 → 98–100 |
| R8 | Accessibility | Footer links 17px tall; hidden mobile bar still focusable; inline link not distinguishable | 24px targets, `inert` on hidden bar, underline | axe: 0 violations on 11 pages |

## Test results (local production build)
- `next build`: passed.
- axe-core (WCAG 2.0/2.1/2.2 A/AA), 11 pages, reduced motion: 0 violations.
- Horizontal overflow at 375px and 1440px: none on 6 key pages.
- Lighthouse home: Performance 98–100, Accessibility 100, Best Practices 100, SEO 100 (lab data, not field data).
- Admin email search across source: 0 matches.
- Live headers: HSTS, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy present.

## Still needs the owner
1. Netlify: Forms → enable form detection, redeploy, add email notification to contact.rbdsstudio@gmail.com, then send one test enquiry.
2. Resend direct email needs a verified domain (the resend.dev test sender only delivers to the account owner's address).
3. Set real prices, then `PRICES_CONFIRMED = true`.
4. LinkedIn, YouTube, Threads, Pinterest links stay hidden until those accounts exist.
5. Privacy and Terms pages need legal review before relying on them.

Not tested: Firefox/Safari, real email delivery, field Core Web Vitals.
