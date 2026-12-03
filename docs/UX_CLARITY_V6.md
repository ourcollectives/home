# The Collectives — Responsive UX Clarity v6

This refinement was made against the 22 November 2026 portfolio imagery release and preserves all previous page sections, animated storytelling, pricing catalogue, and inquiry API code.

## Verified changes

1. **Portfolio / Collective Connect:** Full-width feature with a two-column editorial treatment on large desktop and an image-first stacked card on tablets and phones. Image crop and intrinsic sizes constrained. Responsive nav moved to bottom on tablets to avoid covering the company header.
2. **Three package cards:** Equal-column plan comparison on wide desktops; single-column layout on narrower screens to prevent the 2+1 orphan arrangement.
3. **Guided builder:** Cleaner selectable plan cards with price, one-sentence purpose, limited benefit chips, and a clear selection action.
4. **Advanced builder:** Monthly services and one-time projects grouped separately. Redundant inclusion paragraphs are hidden until asked for via accessible `<details>` controls. Category colors: Job blue, Code green, Creative yellow.
5. **Estimate:** Monthly total and one-time total appear first; itemized breakdown is optional. Proposal-request action is emphasized, but its endpoint remains dependent on live configuration.
6. **Layering:** The pricing overlay correctly appears above the cinematic scroll introduction even at the top of the page.

## Pricing integrity

No package prices or official calculators were edited. In tested flows, the Collective Growth preset produces **$2,799 per month**, and Brand Identity adds **$1,499 one-time**. USD/PHP conversion continues using the existing planning rate, which is not a live foreign exchange quote.

## Deployment

- Deploy `site/` with sibling `functions/` to a Cloudflare Pages project; do not publish the standalone preview HTML as the production index.
- Run `node --test tests/*.test.mjs` before staging deployments.
- Validate `site/privacy.html` and `site/terms.html` for your actual business and data practices.
- Configure lead storage, email delivery and any CRM automation before enabling real inquiries.
- Confirm rights to the reference-derived particle artwork (or replace it with original licensed assets) before public commercialization.
