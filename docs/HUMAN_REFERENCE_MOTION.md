# Human particle silhouette refinement — 2026-11-20

The intro scene now follows the provided reference: two **inward-facing upper-body human profiles** extend their arms toward the center, nearly touching fingertips, while shoulders and torsos dissolve into the starfield at the edges of the screen. The former rigid full-body/leg masks were replaced with sculpted head, jaw, neck, shoulder, arm, wrist and hand forms. Human features receive a denser particle distribution and the fingertip light is positioned to match the new hands.

The existing scroll progression (starfield → people → connection → title → joined three-ring logo), lower-key background wave, Job/Code/Creative colors, pricing and form logic are unchanged.

## Tested

- `node --check site/assets/collectives-story.js`: passed
- `node --test tests/*.test.mjs`: 9 passed
- Chromium self-contained HTML smoke test at 1440×900 and 390×844: no JavaScript exceptions or document horizontal overflow

## Known limitation

Browser navigation to localhost is blocked in the testing environment, so the production directory has **not** been live-hosted or verified on a Cloudflare staging URL. Complete staging acceptance tests before publication. Backend keys, lead storage, privacy notices and payment integrations retain their previous configuration requirements.
