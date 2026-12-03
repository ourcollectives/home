# Human silhouette and wave refinements · 20 November 2026

This version adjusts the interactive scroll-driven intro. It is an additive improvement to the existing full website and commercial release.

## Art direction
- More human anatomies: profile faces with forehead/nose/jaw contours, natural necks, shoulders, chests, relaxed arms, tapered reaching arms, distinguishable fingertips, individual legs and shoes.
- Brighter and more numerous figure particles: desktop 9,200 (previously 6,300); medium 4,500; low-power desktop 6,500; mobile 2,650 (previously 1,850).
- 32% of particle positions are contour-biased, improving silhouette recognition and tracing fingertips, profiles and limb edges. Edge, face and fingertip particles receive restrained luminance weighting.
- Background waves are moved lower and made considerably fainter: 2–3 narrow, low-amplitude strands rather than the prior 3–5 broad ribbons. Distant stars and fingertip glow remain.
- Mobile characters are shifted upward to keep the text below them unobstructed.

## Technical and deployment
- No new assets, dependencies, APIs or runtime permissions.
- Scroll-linked timing, native connected three-ring logo, navigation, service pricing, estimator and inquiry code are unchanged.
- Reduced-motion mode continues to show a static readable scene; rendering pauses outside the animation chapter.
- Existing API/pricing unit tests pass (9/9). Responsive browser screenshots checked at 1440×900 and 390×844, with zero page-level errors and no document overflow.
- Staging-ready frontend only; production inquiry delivery and compliance still require real configuration and approval.
