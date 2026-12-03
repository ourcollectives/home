# UI Layout Fix — November 17, 2026

## Scope
- Corrected the contact form's privacy-consent area, submit button and explanatory copy. The previous horizontal flex layout squeezed the new dynamic form fields into unreadably narrow columns.
- Moved the existing privacy and service-term links into a full-width row of the contact grid, removing the narrow single-column placement and minimizing blank space.
- Reduced lower contact padding and aligned the native footer navigation across mobile and desktop.
- Added viewport-aware visibility for the fixed pricing launcher. It is hidden while the contact section or footer is visible, so it does not cover form fields or footer links. It remains available elsewhere.

## Files changed
- `site/assets/commercial.css`: responsive layout overrides (1440px, 768px, 390px and 320px evaluated).
- `site/assets/commercial.js`: IntersectionObserver for the pricing launcher.
- `The_Collectives_Commercial_Preview.html`: matching standalone preview changes.

## Verification
- Chromium screenshot checks at 1440, 768, 390 and 320 pixel widths.
- No horizontal document overflow; no page-level JS errors reported.
- Consent, button and status locations retain the original form behavior.
- Existing service pricing, quotation API, three-ring animation, pricing calculations and colors remain unchanged.

## Deployment
Deploy the `site` directory with the existing Cloudflare Pages Functions and environment configuration. This update is cosmetic and behavior-preserving; it does **not** connect backend credentials or publish the website.
