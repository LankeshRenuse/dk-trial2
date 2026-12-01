<!-- design-kit:start -->
# DESIGN.md: Reserved Axis

Restraint does the talking.

Source of truth: `design/tokens.css` (import first). Kit classes: `design/kit/*.css`. Use `var(--token)`, never raw colors.

## Decisions
- Register: product · Theme: both · Color strategy: restrained (hue 308)
- Shape: mixed · Density: airy · Motion: still · Layout signature: oversized-numerals
- Icons: tabler only

## Colors
| Token | Role | Light | Dark |
|---|---|---|---|
| `--bg` | page background | `oklch(0.98 0.005 308)` | `oklch(0.15 0.01 308)` |
| `--bg-subtle` | section / zebra background | `oklch(0.95 0.01 308)` | `oklch(0.19 0.012 308)` |
| `--surface` | cards, panels, inputs | `oklch(0.99 0.003 308)` | `oklch(0.18 0.01 308)` |
| `--border` | dividers and input borders | `oklch(0.88 0.015 308)` | `oklch(0.3 0.02 308)` |
| `--muted` | captions, placeholders, meta | `oklch(0.52 0.02 308)` | `oklch(0.68 0.02 308)` |
| `--text` | body and heading text | `oklch(0.18 0.015 308)` | `oklch(0.95 0.005 308)` |
| `--text-subtle` | secondary text | `oklch(0.42 0.02 308)` | `oklch(0.75 0.015 308)` |
| `--accent` | primary actions, links, focus | `oklch(0.52 0.13 308)` | `oklch(0.72 0.13 308)` |
| `--accent-hover` | hover state of accent | `oklch(0.46 0.13 308)` | `oklch(0.77 0.13 308)` |
| `--accent-subtle` | selected rows, tints, badges | `oklch(0.93 0.04 308)` | `oklch(0.25 0.05 308)` |
| `--accent-text` | text on accent backgrounds | `oklch(0.98 0.005 308)` | `oklch(0.15 0.01 308)` |
| `--success` | positive status and delta text | `oklch(0.45 0.16 145)` | `oklch(0.74 0.15 145)` |
| `--success-subtle` | success badge background | `oklch(0.93 0.05 145)` | `oklch(0.24 0.06 145)` |
| `--success-text` | text on success-subtle | `oklch(0.35 0.15 145)` | `oklch(0.84 0.12 145)` |
| `--warning` | warning status text | `oklch(0.5 0.15 75)` | `oklch(0.78 0.14 80)` |
| `--warning-subtle` | warning badge background | `oklch(0.94 0.07 80)` | `oklch(0.25 0.06 80)` |
| `--warning-text` | text on warning-subtle | `oklch(0.38 0.14 75)` | `oklch(0.86 0.12 80)` |
| `--danger` | error text, invalid borders, danger button | `oklch(0.5 0.2 25)` | `oklch(0.72 0.18 25)` |
| `--danger-subtle` | error badge background | `oklch(0.93 0.06 25)` | `oklch(0.25 0.07 25)` |
| `--danger-text` | text on danger-subtle | `oklch(0.38 0.18 25)` | `oklch(0.85 0.14 25)` |

All text pairs are at least 4.5:1 in light and dark.

## Typography
- Headings: Schibsted Grotesk (`var(--font-heading)`) · Body: Atkinson Hyperlegible (`var(--font-body)`)
- Scale: `--text-xs` 0.75rem to `--text-5xl` 3rem. Body line length 65-75ch.

## Spacing, radius, motion
- Spacing: `--space-1` 0.75rem to `--space-10` 7.50rem
- Radius: sm 4px · md 8px · lg 16px
- Motion: fast 0ms · base 0ms · ease `linear`

## Signature
Key stats rendered at 10–14rem with label text tucked beneath at caption size.
<!-- design-kit:end -->