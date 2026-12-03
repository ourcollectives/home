# UX v7.3 — official brand portfolio imagery

Replaces the three v7.2 editorial artwork files with the three user-approved newly generated project scenes: EZAM Tours (travel), Dulce & Banana (café), Nexus by The Collectives (violet workspace). The supplied official logo files are used separately on the project cards; the generated device screens remain illustrative, not verified live screenshots.

- Native photo resolution: 1672 × 941 pixels. No artificial upscaling.
- Responsive WebP variants: 640px, 1200px, native 1672px. Production uses `srcset` and lazy loading; the standalone preview embeds the native WebP and logo assets.
- Full-frame image containment and 16:9 image areas prevent cropping. Existing two-card and wide Nexus layout, responsive stacking, scroll entry effects and hover feedback preserved.
- Existing pricing, project links, quote logic, inquiry functions and cinematic introduction preserved.
- Source changes: `site/assets/ux-v7.js`, `site/assets/ux-v7.css`, `site/assets/images/portfolio-*`, `tests/portfolio-branding.test.mjs`; generated bundles rebuilt via `python scripts/build_frontend.py`.
- `node --test tests/*.test.mjs`: 28 passed. Chromium self-contained preview rendered at 320, 390, 768 and 1440 CSS pixels in reduced-motion mode. All three artwork images and separate logo marks loaded; no document-level horizontal overflow or page-level JS errors observed. Direct localhost navigation was blocked by the browser environment, so actual served staging page behavior and network asset selection are not verified. Section-only screenshots exclude fixed navigation chrome for clarity.

Deployment remains staging-only: use `site/` as Cloudflare Pages output, keep `functions/` at the project root, and follow existing deployment and rollback instructions. Production inquiry delivery, legal approvals, actual portfolio capture/rights review, and live performance and accessibility testing remain outstanding. The older v7.2 package is the rollback baseline.
