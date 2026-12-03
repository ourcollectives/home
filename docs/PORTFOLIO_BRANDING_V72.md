# The Collectives — Brand-Accurate Portfolio Images (UX v7.2)

## Changes
- Replaced the EZAM Tours portfolio hero with a 2400×1440 cinematic travel composition featuring the authentic EZAM Tours & Travel Services logo.
- Replaced the Dulce & Banana mockup with a 2400×1440 composition using its genuine D&B café logo and brand product photography sourced from the provided Dulce & Banana website file.
- Replaced the previous Collective Connect portfolio concept with **Collective Nexus**, using the authorized "Nexus by The Collectives" geometric N wordmark and a clearly illustrative, custom-built workspace UI concept.
- Preserved existing branded project links and the main site's UI, pricing, animations, and inquiry workflows. No prices, server routes, or authorization rules were modified.
- Added 1200w, 1800w, and 2400w responsive WebP variants; original lossless 2400×1440 PNGs are also included.
- Updated accessible image descriptions and the portfolio disclaimer. These are branded concept images; Nexus screen elements are design illustrations, not verified live user or business data.

## Testing and status
- 27/27 existing + new Node automated tests passed.
- Actual self-contained browser rendering checked at 1440, 768, and 390px; three images loaded at each size, with no observed page-level errors or horizontal overflow.
- Direct localhost navigation was blocked by this browser environment, so a production-like network test remains **unverified**.
- Cloudflare Pages staging deployment, live inquiry storage, legal documents, approved prices, and rights clearance for the pre-existing human-particle reference art remain pending separately.

## Deployment
- Cloudflare Pages project root: this release directory.
- Publish directory: `site/`.
- Keep `functions/` as a sibling of `site/` for Cloudflare backend routes.
- Staging `noindex` protections are preserved. Do not treat this package as public-production approved.
- Deployment process and account configuration details remain in the existing README and docs.

## Image outputs
- `site/assets/images/portfolio-travel-editorial.png` (EZAM Tours, 2400×1440)
- `site/assets/images/portfolio-food-editorial.png` (Dulce & Banana, 2400×1440)
- `site/assets/images/portfolio-connect-editorial.png` (Collective Nexus, 2400×1440)
- Same names `.webp` plus `-1200.webp` and `-1800.webp` variants for efficient browser loading.
- Standalone HTML previews are visual-only: server-dependent contact submission requires an actual configured Pages backend.
