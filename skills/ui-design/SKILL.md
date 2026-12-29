---
name: ui-design
description: Reusable UI and visual design standards for React, Next.js, and Tailwind CSS repositories. Use this whenever creating, editing, styling, or reviewing UI components, pages, layouts, or visual design work.
---

# UI Design Standards

## General Principles
- **Simplicity:** Keep implementations and component APIs minimal. Do not overengineer; trim unused variants, sizes, and tones instead of shipping bloat.
- **Reusability:** Extract a reusable component whenever a pattern is repeated more than once.
- **Plan before coding:** For new pages or sections, establish the focal point, spacing rhythm, and layout structure before writing JSX.

## Components
- **shadcn/ui check:** Check whether shadcn/ui is installed (`components.json` or existing files in `components/ui/`). If not installed, ask whether the user plans to install shadcn/ui first; wait if yes, otherwise build primitives directly in `components/ui/`.
- **Editing primitives:** If shadcn/ui is installed, edit primitives directly in `components/ui/` (styles, variants, heights, radii, and animations) without duplicating a component name elsewhere.
- **App components:** Place composed or bespoke app controls (such as `CopyButton` or `FilterPopover`) in `components/app/` or another folder under `components/`.
- **Missing setup:** If typography components do not exist, create them in `components/ui/`, limited to the variants the current work needs. If the `/design` route does not exist, ask before creating it. If the user declines `/design`, continue without it and skip the related rules.
- **Typography:** Always use typography components (such as `<Display>`, `<Title>`, etc.) to keep sizes and hierarchy consistent. Do not overuse monospace fonts; reserve them for code, IDs, or tabular data.
- **Buttons:** Always use fixed button components (primary, secondary, or user-specified variants) built on shadcn/ui `Button`; add missing variants directly on it.
- **RSC-safe:** In RSC-enabled apps, keep static primitives (`Separator`, `Skeleton`, `Table`) Server-Component-safe.

## Styling and Tokens
- **Colors:** Use semantic CSS variables defined in global CSS (and theme tokens mapped to them), never raw palette utilities (`text-white`, `bg-white`, `bg-black`, or raw opacity variants like `bg-white/15`, `border-white/25`), so theming stays decoupled. If the user introduces a new color, define it as a CSS variable first.
- **Tailwind utilities:** Avoid arbitrary Tailwind values (such as `text-[11px]` or `min-h-[600px]`) unless explicitly requested by the user. Always use the canonical Tailwind scale class (such as `text-xs` or `min-h-150`) instead, and never trigger Tailwind canonical-class warnings.
- **Borders:** Do not overuse borders; rely on spacing, surface contrast, and typography before adding strokes.

## Layout, Interaction, and Motion
- **Spacing rhythm:** Use tighter spacing within related groups and noticeably wider spacing between distinct sections.
- **Prevent layout shift:** Reserve space for images, async content, and dynamic UI states so the layout does not jump during load or interaction.
- **Hierarchy and alignment:** Ensure inputs, outline buttons, and inactive tab tracks contrast clearly against the page background without loud borders or heavy focus rings. Match heights across side-by-side controls and avoid page-level height overrides. Use `cursor-pointer` on interactive and draggable controls.
- **Motion:** Keep animations subtle and restrained. If using Motion, wrap the app root in `<MotionConfig reducedMotion="user">`. Do not overuse or stack hover effects (such as combining `translate-y`, border shift, bg change on button, and shadow jump on cards), and omit y-lift on buttons or triggers where static feels cleaner. Crossfade state-changing icons with a subtle blur transition (such as copy-to-check on a `CopyButton`).

## States and Feedback
- **Loading:** Use skeleton loaders sized to match the incoming content.
- **Optimistic UI:** Apply optimistic updates for fast-feeling interactions and roll back cleanly on failure.
- **Empty states:** Design clear, intentional empty states instead of blank containers or generic placeholders.
- **Form validation:** Validate inputs inline as the user interacts rather than showing a wall of red errors after submission.

## Design System and Assets
- **Design system (`/design`):** Adopt primitives across the app so `/design` is the single source of truth. When creating, editing, or reviewing the `/design` route, read and follow `references/design-system.md`.


## Copy and Visual Restraint
- No filler text or filler components. AI generates a lot of description and fills the sections with texts mostly. Prevent this.
- Do not use em dashes.
- Do not use `//` or bullet symbols as decorative separators.
- **No generic AI styling:** Avoid these unless the user asks for them. Polished gradient buttons are fine.
  - Gradient text, decorative glows, or blurred blobs.
  - Blurred translucent panels as the default surface.
  - A small pill badge above the hero heading.
  - A tinted icon box on every card, or a row of three identical feature cards by default.
  - Cards nested inside cards.
  - Emoji used as icons.
  - Invented metrics, testimonials, or customer logos.
  - Vague marketing words such as "seamless", "elevate", or "unlock".
