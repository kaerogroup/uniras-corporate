# UNIRAS Design System V1.1 — hardening candidate

Production V1.0 remains locked at b77fc56a3d4efd1a02dae0a3abbc4bca0ded5378. This branch proposes limited consistency and interaction improvements, not a redesign. Do not modify solution.uniras.my.

## Brand and semantic tokens
Navy #011F34, red #C6011D, dark #0B1119, surface #FFFFFF, subtle #F6F7F9, supporting text #475467, border #DFE3E7. Success #067647, warning #B54708, error #B42318, info/focus #175CD3. SVG logo is a reconstructed trace; original master fidelity is unverified.

## Typography
Inter preferred with system fallback; no bundled Inter font currently verified. Display 36–64px, section 28–40px, component 20–24px; body 16px, lead 18px, controls 15px, label 14px, caption 12px. Contextual campaign pricing and sales headings intentionally use distinct scales. Existing module-specific overrides remain. Weights 650/750 for medium/heading roles; preserve existing contextual weights and readable line heights.

## Icon grammar
Use UiIcon for menu, close, external, check and chevron-down. 24-unit viewBox, 1.8 stroke, round caps/joins, 16/20/22/24px sizes, currentColor. Decorative icons hidden from assistive technology; interactive parent must have an accessible name. Native disclosure indicators remain valid. Chevron-down is available but not required in current FAQ. Do not substitute the logo with a UI icon.

## Layout
Spacing scale 4/8/12/16/24/32/48/64/96px, 1200px max container, control radius 8px, panel radius 12px. Primary action target 44px where feasible. Responsive header uses menu below 1101px; sales page deliberately has minimal navigation.

## States and ownership
CSS: default, hover, active, focus-visible, disabled foundation. URL owns language; React local state owns mobile navigation; native details owns disclosure. Menu closes on activation, Escape, outside pointer and desktop breakpoint; Escape returns focus. Forced-colors focus rules and selected language borders. No global store necessary. Async loading/error/success/empty states only when actual asynchronous functionality exists; vendor page currently uses email links, not a submission form. Conversion bridge is not a lead database.

## Release gates
Cloudflare static export checks all 16 routes, SEO metadata and assets. Preview visual and keyboard UAT, cross-browser testing, contrast, zoom, focus order and menu behaviour remain required before claiming WCAG 2.2 AA. Verify no regression to approved production layout, sales terms, links, SEO or performance. Production deployment requires separate approval under V1.0 model lock.
