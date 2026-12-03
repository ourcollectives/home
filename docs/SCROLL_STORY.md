# Scroll-driven opening scene

The new first chapter starts as a drifting starfield, morphs to two human figures connecting fingertips, reveals **Different Minds. One Direction.**, then fades into the existing connected three-ring identity and the rest of the website.

## Files
- `site/assets/collectives-story.css`
- `site/assets/collectives-story.js`
- `site/index.html` contains the new section markup

## Behavior
The scroll progression is tied to a sticky 405vh scene (345vh for mobile). Reduced-motion visitors see the readable headline immediately without the long pinned sequence. Canvas star density is reduced on mobile, particles are clipped at device-pixel ratio 1.6, and rendering pauses when the section is offscreen. The entire original commercial site remains below the sequence, including all service pages and pricing modules.

## Validation / launch caveats
Run existing Node tests, preview on real mobile devices, and confirm the staging deployment before publishing. Sales/CRM/notification integration and legal documents still require configuration and approval, unchanged from the previous release.
