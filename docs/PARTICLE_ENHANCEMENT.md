# Enhanced particle system

Changes: denser high-quality desktop body particles; layered color-coded nebula streams, multi-depth twinkling stars and motion trails; stronger fingertip glow, gently expanding rings and sparks. Original scroll chapter timing, connected logo transition, section design, pricing, forms and backend remain intact.

## Performance and accessibility

Mobile: 1,850 silhouette particles, 180 ambient stars, 35 sparks, three nebula streams, capped DPR 1.35, ~29fps maximum redraw. Desktop: up to 6,300 silhouette particles, 440 stars, 75 sparks, five streams, DPR capped 1.5 and ~40fps redraw. Low-core CPU devices automatically reduce density. Rendering pauses outside the scene and `prefers-reduced-motion` renders a single static readable frame.

## Validation

Run node tests and inspect desktop/mobile staging. The backend still needs live environment configuration before accepting real inquiries.
