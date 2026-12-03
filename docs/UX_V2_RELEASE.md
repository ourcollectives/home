# UX v2 — The Collectives (21 November 2026)

## Completed

- Shorter, scroll-linked cinematic chapter (from ~405 to 300 screen-height units on desktop, 255 on phones), with an explicit Skip Intro control. A choice to remember the skip is **opt-in**; an accessible Replay Introduction control restores the cinematic scene.
- Homepage outcome-based discovery: hire staff, build a website/software, create branding/marketing, or combine disciplines. Blue/green/yellow identity retained.
- Context-sensitive navigation, replacing the duplicate desktop nav when active and supplying a thumb-sized bottom navigation on mobile.
- Guided quotation experience: Goal → Scope → Extras → Review. The existing advanced builder is still fully available. The new wizard updates the original hidden selects and pulls totals from the existing catalogue, so price calculations have **one source of truth**.
- Compact mobile estimate summary; explicit monthly vs one-time totals; quote selections carried to the existing contact form.
- Project spotlights for EZAM Tours, Dulce & Banana and Collective Connect. Artwork is illustrative and claims no measured performance. Collective Connect is labeled as work in progress.
- An engagement process explanation; better inquiry instructions and validation feedback.
- Front-end privacy-conscious analytics events. Every event dispatches `tc:ux-event`; if a first-party `dataLayer` already exists, it also receives a `tc_`-prefixed event. No analytics vendor or unconsented tracking is connected by this change.
- Existing form submission API, Cloudflare Pages functions, Supabase SQL, legal-panel drafts and service pages are preserved.

## Testing

`node --test tests/*.test.mjs` verifies pricing, inquiry-path backend behavior and the UX layer contract. Browser checks cover 1440px, 768px, 390px and 320px widths, four-step guided package selection, monthly and one-time totals, keyboard-focusable controls, and transfer to the inquiry form. Reduced-motion page rendering and lack of overflow were checked.

## Staging deployment

1. Upload/build the **`site/`** static folder and deploy the **`functions/`** directory using Cloudflare Pages. Keep `site/_routes.json`, `_headers` and `_redirects`.
2. Apply the reviewed Supabase migration in `sql/001_site_leads.sql`, with restrictive policies and authorized internal-only lead access.
3. Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and (if used) `RESEND_API_KEY`, `FROM_EMAIL`, and `SALES_NOTIFICATION_EMAIL` as server-side secrets / variables only. Never embed secrets in browser JavaScript.
4. Verify any Turnstile configuration and the actual request/response email workflow end-to-end.
5. Approve real business identity, contact info, privacy notice, service terms and pricing before publishing externally.
6. Connect and validate your analytics provider only after consent/privacy requirements are satisfied; otherwise the events remain local.
7. Check performance on real mobile hardware and accessibility with keyboard, screen reader and reduced motion.

### Remaining limits / launch blockers

- Inquiry delivery and CRM synchronization require actual credentials and connected systems. A local HTML preview cannot submit live inquiries; the existing code intentionally fails safely.
- Legal pages remain drafts. Do not present them as approved documents without business/legal review.
- Job Collectives' outsourcing/contracting model still needs Philippine legal review before commercial activation.
- The particle figure's reference-derived temporary artwork needs usage rights clearance or replacement with original approved art before public commercial launch.
- The project's selected-work cards use stylized **illustrations** instead of actual screenshots; replace with verified case-study imagery and approved results as available.
- This package has not been deployed to a production domain. Tests are local and do not certify production readiness.
