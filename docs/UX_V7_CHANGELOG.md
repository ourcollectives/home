# The Collectives UX v7.0 — Changelog

| Item | Result | Verification |
|---|---|---|
| Navigation | Existing primary navigation replaces duplicate floating nav; links point to Services, Work, Process, Pricing and Inquire | DOM inspection at 320–1920px |
| Cinematic story | Scroll shortened from 300svh to 245svh desktop; from 255svh to 215svh mobile; particle animation, connected logo, direct action retained | Source + browser smoke |
| Guided pricing | Moves directly under pricing introduction; retains 4-step goal → plan → extras → review flow | Browser interaction |
| Relevant add-ons | Code users must indicate an existing site before care is shown; supplementary options filtered by goal | Browser interaction |
| Quote integrity | Retains shared original selects and server-side catalog; no changes to approved working dollar amounts | Node pricing tests |
| Responsive pricing nav | Accessible compact toggle and menu on narrower displays | Browser interaction |
| Advanced builder | Existing detail disclosures and itemized summary retained | Browser smoke |
| CSS/JS | Three UX layers merged into single v7 CSS/JS assets without replacing the React product | Link and regression checks |
| Accessibility | More visible focus styles, adjusted story heading hierarchy, fieldset for conditional website status | Source/keyboard smoke, not formal WCAG audit |
| SEO | Dedicated service pages retained; verified-domain script added for canonical/sitemap generation | Source checks |

## Actual validation

- Node automated tests: **16 passing** (including quote endpoint and inquiry failure behavior).
- Browser checks: **320, 390, 768, 1024, 1440 and 1920 pixels**; no page-level JS exceptions or document horizontal overflow in tested screens.
- Quote flow tested: Code Grow Professional **$2,999 one-time**; website care offered only with existing-site selection; care **$99/month**, carried into the review and inquiry context.
- Initial client data and final quotation **cannot be transmitted from the standalone local preview**; live backend configuration remains necessary.

## Still not verified

No live-domain deployment, Core Web Vitals field measurement, real inquiry persistence, production CRM link, legal approval, artwork usage rights, or complete assistive-technology conformance is claimed.
