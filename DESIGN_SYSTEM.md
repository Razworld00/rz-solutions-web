# Raznet Solutions — Design System

## Brand expression
**Positioning:** AI-powered software engineering and digital transformation partner.  
**Character:** considered, technically fluent, dependable, ambitious and outcome-oriented.  
**Visual principle:** make complex technology feel clear and composed; avoid generic neon AI tropes.

## Color tokens
Defined in `app/globals.css` under `@theme`.

| Token | Dark value | Purpose |
|---|---|---|
| `--color-ink` | `#07090e` | Deep page foundation |
| `--color-bg` | `#080b12` | Main background |
| `--color-bg-2` | `#0d121d` | Secondary background |
| `--color-surface` | `#101725` | Elevated surface |
| `--color-fg` | `#f3f6fc` | Primary text |
| `--color-muted` | `#9aa8bc` | Secondary text |
| `--color-line` | `#273449` | Dividers and borders |
| `--color-brand` | `#70a9ff` | Primary accent |
| `--color-brand-2` | `#48d7d0` | Cyan accent |
| `--color-violet` | `#a88bff` | Tertiary accent |
| `--color-brand-3` | `#f2bd75` | Warm status accent |

The `.light` root class overrides the semantic palette for the light appearance. Components should use semantic tokens rather than hard-coded colors wherever possible.

## Typography
- UI and body: Geist variable sans-serif.
- Display: responsive variable-scale headlines with tight tracking and balanced line lengths.
- Eyebrows: uppercase, 10px, bold, wide tracking.
- Body copy: 14–18px with relaxed line-height.
- Use `text-wrap: balance` on large headings.

## Layout and spacing
- Main content width: 1240px maximum.
- Mobile gutters: 18px; desktop gutters: 24px.
- Section spacing: fluid `clamp()` values.
- Use generous whitespace and a clear single dominant action per section.
- Grid: one column mobile, two columns tablet, three columns where card content supports it.

## Shape and elevation
- Inputs and compact controls: 10–12px radius.
- Cards: 18–20px radius.
- Hero visual and feature panels: 22–24px radius.
- Borders: low-contrast neutral lines; accent borders reserved for focus and hover.
- Shadows: broad, low-opacity ambient shadows; no hard black outlines.

## Motion
- CSS entrance reveals with short upward movement.
- Hover lift limited to 4px.
- Slow ambient hero movement, not continuous movement on every card.
- Assessment progress transitions.
- All non-essential motion disabled under `prefers-reduced-motion: reduce`.
- Avoid scroll hijacking, cursor replacement and autoplay media.

## Component inventory
- `components/ui/Button.tsx` — primary, secondary and ghost variants; link or button behavior.
- `components/ui/SurfaceCard.tsx` — elevated surface wrapper.
- `components/ui/SectionHeading.tsx` — consistent section title hierarchy.
- `components/ui/Section.tsx` — width-constrained section wrapper.
- `components/ui/Badge.tsx` — semantic accent badge.
- `components/ui/Field.tsx` — labelled field, input and textarea primitives.
- `components/ui/Modal.tsx` — native dialog wrapper with keyboard and backdrop behavior.
- `components/Header.tsx` — responsive sticky navigation and appearance toggle.
- `components/Reveal.tsx` — viewport reveal.
- `components/HubModuleGrid.tsx` — searchable and filterable module directory.

## Usage principles
1. Keep primary actions visually dominant but not oversized.
2. Use cyan and violet as supporting accents, not competing primary colors.
3. Keep information density low in the first viewport.
4. Do not invent customer proof, operational metrics or product availability.
5. Maintain accessible contrast and keyboard focus in both appearances.
