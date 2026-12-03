# Release status — November 17, 2026

## Implemented and locally verified
- Preserved full original The Collectives React/animated website and division color identities.
- Original price builder, detailed inclusion selectors, USD/PHP display, and bundle pricing.
- Server-side quote recomputation from generated catalog, one-time and recurring totals kept separate.
- Functional inquiry submission handler with consent, honeypot and optional Cloudflare Turnstile.
- Error state correctly reports when backend is unconfigured; no false success response.
- Cloudflare Pages Function and Supabase schema for private lead storage; optional transactional email notification.
- Dedicated readable Job, Code, and Creative landing pages; FAQ; privacy/terms draft links.
- Extracted inline image payloads to cacheable assets and split original CSS and JavaScript.
- Cloudflare Pages headers, basic CSP, routing, CI tests, health route, manual domain/sitemap configurator.
- Tests: 9 passing unit/backend tests; browser smoke tests at 320, 390, 768 and 1440 px; JS syntax checks passed.

## Not configured / release blockers
- Official company name, privacy contact and legal documents have not been supplied. Draft legal pages are noindex and must not be published unchanged.
- Actual verified production domain, canonical tags, sitemap and public OG URLs await domain configuration.
- Supabase secrets, database deployment, verified transactional email sender, and Turnstile credentials are not connected to live services.
- Real Collective Connect CRM access remains to be integrated through trusted server-side identity and authorization.
- Final commercial approval of all preliminary prices, staffing legal eligibility, product availability and actual service scopes is required.
- End-to-end live tests on deployed staging, accessibility audit, Core Web Vitals, monitoring and appropriate security review remain outstanding.

## Security reminder
Never commit service-role keys, email API keys or private Turnstile secrets. The public browser must not have any direct access to protected staff or lead records.

## Connected three-ring scroll mark fix (November 17, 2026)
The `#worlds` scroll section now renders the existing official parent three-ring mark as one connected element. Independent ring translations were removed. A gentle shared vertical translation and scale preserve scrolling motion without separating the logo. Responsive and reduced-motion CSS overrides are included in `assets/commercial.css`.
