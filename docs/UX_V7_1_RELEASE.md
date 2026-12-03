# THE COLLECTIVES — UX v7.1

**Status: frontend staging-ready. NOT a fully configured commercial production launch.**

## Changes completed

- Replaced the nested full-screen pricing modal with a dedicated, directly addressable `/pricing.html` experience.
- Kept the homepage's three division starting prices visible, with a simpler integrated-bundle preview.
- Preserved the original cinematic star-to-human scroll intro, fingertip glow, connected three-ring logo and existing work sections.
- Preserved Job blue / Code green / Creative yellow, the guided four-step quote journey and the advanced builder.
- Connected homepage service discovery to goal-specific pricing routes; eliminated the timing-based transition and missing `#pricing` target.
- Kept single-source canonical pricing in `pricing-data.js` and server-side `functions/lib/catalog.mjs`.
- Carried only selected service codes—not browser-supplied prices—to the inquiry form across page navigation (same-origin `sessionStorage`).
- Made service pricing immediately readable without waiting for scroll animations; corrected pricing controls, navigation, and responsive overflow.
- Combined previous CSS/JS layers into reproducible homepage and pricing bundles while retaining editable component source files.
- Enabled staging `noindex` by default until a verified production domain is configured.

## Current reference prices (subject to commercial approval)

- Job from $950/month; Code from $899/project; Creative from $599/month.
- Integrated Launch $1,599/month; Growth $2,799/month; Enterprise $5,599/month.
- One-time Brand Identity $1,499, when requested.
- PHP display uses a **planning** rate of ₱60/USD, not live FX or a binding invoice rate.

## Build and test

```sh
python scripts/build_frontend.py
node --test tests/*.test.mjs
node --check site/assets/collectives-home-v71.js
node --check site/assets/collectives-pricing-v71.js
```

The release has 23 automated Node tests passing, plus browser checks of homepage/pricing at 320, 390, 768, 1024, 1440, and 1920px (12 page/viewport combinations). No page-level JavaScript errors or horizontal overflow were observed in those tested conditions. **These are smoke tests, not a WCAG certification, Core Web Vitals field measurement, or human usability study.**

## Cloudflare Pages staging

1. Push this extracted project to a repository.
2. Use the repository root as the Pages project root and `site/` as the output directory (no framework build command required if the checked-in bundles remain current).
3. Keep `functions/` beside `site/` so API routes deploy.
4. Deploy to a **staging URL**. The default `robots.txt` and `_headers` disable search indexing.
5. Open the homepage and `/pricing.html`, verify all buttons and responsive layouts, and check Privacy Notice and Service Terms links.
6. Configure Supabase schema with `sql/001_site_leads.sql` and Cloudflare secrets (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, optional Turnstile/Resend configuration). Never put server secrets in website JavaScript.
7. Submit real test inquiries and verify actual database writes, authorized access, email delivery (if configured), failed submissions, throttling and error logging.
8. Approve the final business/legal identity and terms; confirm Job service compliance, price approvals, and usage rights for reference-derived particle artwork. Replace illustrative portfolio images with authorized real captures when available.
9. Only after the official domain is verified and publication approved, run `python scripts/configure_domain.py https://YOUR-VERIFIED-DOMAIN` to create canonicals/sitemap and remove staging noindex controls. Redeploy and verify indexing configuration.

## Preview limitations

- The two standalone portable HTML files are for visual and interactive review; they use self-contained assets and are not an HTTP API server.
- The paired previews link to each other by filename; on some sandbox/attachment viewers, navigation is constrained. The ZIP is the authoritative multi-page staging build.
- Do not enter real personal information in a local or unconfigured preview. Valid inquiry submission is enabled only after backend setup and live testing.

## Rollback

Tag the previous stable Git release and keep a Cloudflare Pages deployment history. If release checks fail, revert the commit and redeploy the previously verified build. Database migrations or records must be reviewed and backed up separately; do not rollback schema blindly.

## Remaining blockers

- Live Cloudflare/Supabase, notifications and real end-to-end inquiry tests.
- Approved Privacy Notice, terms, true registered business identity, legal eligibility, and final pricing.
- Rights-cleared original human-particle artwork and genuine verified portfolio screenshots.
- Real-user usability and assistive-technology assessment, performance measurements under production-like network/device conditions, and operational analytics provider setup.
