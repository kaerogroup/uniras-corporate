# UNIRAS Corporate Design System V1

Status: provisional foundation, not final brand approval. Recover and verify the original Concept C logo before locking brand colors or replacing the existing wordmark/favicon. Preserve original logo geometry. Scope: uniras.my corporate website only; do not modify solution.uniras.my.

## Tokens
Proposed primary #09243B, accent #C90026, dark #0B1119, surface #FFFFFF, secondary surface #F6F7F9, supporting text #475467. Semantic colors success #067647, warning #B54708, error #B42318, information #175CD3. Do not use color alone to communicate status. Verify contrast against actual surfaces.

## Typography
Inter with system fallback. Target desktop H1 56–64px, H2 32–40px, H3 22–24px, body 16–18px; mobile H1 36–40px, H2 28–32px, H3 20–22px, body 16px. Captions 12–14px. Use fluid sizing and readable line heights. Do not claim Inter is loaded unless font delivery is verified.

## Layout and components
Use shared semantic tokens and spacing scale 4/8/12/16/24/32/48/64/96px; max container 1200px. Shared header/footer, navigation, language selector, primary/secondary/text CTA, product cards, vendor forms, promo banner. Preserve existing content and distinct general/promo WhatsApp destinations. Red is a restrained brand/campaign accent, not the default for every action. Keep vendor page functional. Do not introduce dark mode unless deliberately scoped.

## States
Default, hover, active, focus-visible, disabled; for asynchronous controls only: loading, success, error, empty. Navigation current-page state, form validation and descriptive error text. Keyboard navigation and visible focus. Respect prefers-reduced-motion. Aim for WCAG 2.2 AA; do not claim compliance before testing.

## Page hierarchy
Corporate home EN/BM: brand/navigation, temporary campaign, corporate proposition, capabilities, products, evidence, process, contact, footer. Vendor EN/BM: shared brand shell, procurement details and form/contact. Keep campaign removable; do not turn the permanent corporate homepage into a sale-only page. Preserve URLs, canonical metadata, indexing, analytics and existing business functionality.

## Release gates
1. Recover official logo SVG/PNG and verify geometry/palette. 2. Implement shared tokens, header/footer and component variants in preview branch. 3. Audit mobile/tablet/desktop layouts, keyboard focus, contrast, forms, links, images and both languages. 4. Cloudflare preview build; verify production only after merge. No GitHub Actions dependency for Pages deployment. Keep unrelated SEO branch separate.
