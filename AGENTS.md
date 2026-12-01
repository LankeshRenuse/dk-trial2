<!-- design-kit:start -->
Before any UI work run `npx design-kit next` and follow it exactly; run `npx design-kit check` after each step.

Direction: Reserved Axis — Restraint does the talking.
Tokens file: design/tokens.css (import it first in your app entry point)
Design spec: DESIGN.md (every token and its role) · Product decisions: PRODUCT.md
Kit CSS: design/kit/base.css, design/kit/layout.css, design/kit/components.css
Icon family: tabler — install: npm i @tabler/icons-react

Hard rules:
1. Use only token custom properties (var(--accent), var(--surface) — never hardcoded colors)
2. No emoji as icons — use tabler only
3. One icon set only (tabler)
4. Mobile-first — test at 375px with no horizontal scroll
5. All icon-only buttons need aria-label
6. Never remove outline without replacement — use :focus-visible with var(--focus-ring)
7. The build must pass (`npm run build`) before you finish
<!-- design-kit:end -->