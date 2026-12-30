# Design System Page (`/design`)

Use this guide when creating, updating, or auditing the `/design` route.

## Purpose
`/design` is the single source of truth for the app's UI primitives, tokens, and states. Every primitive shown here must be the actual component used across the app, not a one-off duplicate.

## Setup
- If `/design` does not exist yet, ask the user before creating it.
- Exclude `/design` from search indexing (`noindex`) in production, or gate it to development if the app is public-facing.

## Rules
- **App theme only:** Render the page using the app's own layout, typography, spacing rhythm, and semantic CSS variables. Do not bolt on off-theme configurator boxes, fake Storybook chrome, or prop-toggling sidebars.
- **Real assets and copy:** Use real brand assets and realistic UI copy. No lorem ipsum, invented metrics, or placeholder icons.
- **Live primitives:** Import and render the actual components from `components/ui/` and `components/app/`. If a variant or state is missing, add it to the primitive itself.
- **Keep it current:** Whenever a new primitive, variant, or token is added to the app, add it to its matching section on `/design`.

## Recommended Sections
Include only the sections relevant to the current app:

1. **Tokens:** Semantic color swatches (surface, foreground, border, accent, destructive) and theme toggle if the app supports multiple themes.
2. **Typography:** All active typography components (`<Display>`, `<Title>`, body, muted, mono) showing real hierarchy and readable line lengths.
3. **Buttons and Actions:** Primary, secondary, outline, ghost, destructive, icon buttons, and interactive states (default, hover, focus-visible, disabled, loading).
4. **Inputs and Forms:** Text inputs, selects, checkboxes, switches, inline validation errors, and side-by-side control height alignment.
5. **Feedback and States:** Skeleton loaders, empty states, alerts/toasts, and optimistic UI patterns.
6. **App Components:** Composed controls from `components/app/` (such as `CopyButton` with blur-crossfade icon transition, filters, or modals).

## Do not:
- Fill the design system with unwanted texts and descriptions. Less text and more creativity.
