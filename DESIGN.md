---
name: Franco Galdame Portfolio
description: Dark glass portfolio with an indigo glow and a single indigo accent, built around one hero and a bento grid.
colors:
  surface-ink: "#09090b"
  glow-indigo-deep: "#1e1b4b"
  accent-indigo-600: "#4f46e5"
  accent-indigo-500: "#6366f1"
  accent-indigo-400: "#818cf8"
  accent-indigo-300: "#a5b4fc"
  accent-cyan-400: "#22d3ee"
  accent-cyan-500: "#06b6d4"
  accent-emerald-400: "#34d399"
  accent-emerald-500: "#10b981"
  text-primary: "rgba(255, 255, 255, 0.92)"
  text-muted: "rgba(255, 255, 255, 0.5)"
  glass-fill: "rgba(255, 255, 255, 0.05)"
  glass-border: "rgba(255, 255, 255, 0.10)"
typography:
  display:
    fontFamily: "Outfit, Inter, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.1
  headline:
    fontFamily: "Outfit, Inter, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Outfit, Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 300
    lineHeight: 1.6
  label:
    fontFamily: "Outfit, Inter, system-ui, sans-serif"
    fontSize: "10px"
    fontWeight: 700
    letterSpacing: "0.1em"
rounded:
  card: "2rem"
  control: "0.75rem"
  pill: "9999px"
spacing:
  gutter: "1rem"
  card-pad: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.accent-indigo-600}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.control}"
    padding: "10px 24px"
  button-primary-hover:
    backgroundColor: "{colors.accent-indigo-500}"
  glass-card:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
---

# Design System: Franco Galdame Portfolio

<!-- Extracted from the current implementation. The Creative North Star "The Midnight Glass" is confirmed by the owner; character lines remain proposals. -->

## Overview

**Creative North Star: "The Midnight Glass"**

The page sits on a near-black ground lit by a single indigo bloom at the top. Content lives on translucent, blurred panels with hairline borders, so the glow reads through the glass rather than sitting behind a solid box. The layout is a bento grid: a hero, a skills tile, and project tiles of different spans.

The personality is precise and calm, with one controlled moment of color. Motion is quiet: panels stagger in, lift slightly on hover, and the accent gradient is reserved for emphasis.

**Key Characteristics:**
- Dark-first, with a single indigo radial glow at the top of the page.
- Translucent glass panels with 1px white borders and heavy backdrop blur.
- Large radii (2rem) on panels, medium radii (0.75rem) on controls.
- Tiny uppercase tracked labels as the navigational voice.

## Colors

Near-black neutral ground with indigo as the primary accent. Cyan and emerald appear only in the gradient and status indicators.

### Primary
- **Indigo Action** (#4f46e5): primary button fill, the main call-to-action. Hover shifts to Indigo Lift (#6366f1).
- **Indigo Lift** (#6366f1): hover state for the primary button.

### Secondary
- **Indigo Mist** (#818cf8, #a5b4fc): heading hover, tag text, section accents, icons.
- **Cyan Signal** (#22d3ee, #06b6d4): icon tint only (React). Not part of any gradient.
- **Emerald Status** (#34d399, #10b981): availability indicator only. Never used for interactive elements.

### Neutral
- **Midnight Ink** (#09090b): page background.
- **Deep Indigo Bloom** (#1e1b4b): top radial glow in the body background.
- **Glass Fill** (rgba white 5%): panel background; lifts to 10% on hover.
- **Glass Edge** (rgba white 10%): panel border; lifts to 20% on hover.
- **Soft White** (rgba white 92%): primary text. **Muted White** (rgba white 50%): secondary text.

### Named Rules
**The One Accent Rule.** Indigo is the only interactive accent. Cyan and emerald are decorative or status-only.

## Typography

**Display Font:** Outfit (fallback: Inter, system-ui, sans-serif)

**Character:** A single geometric sans family. Weight does the hierarchy work, not a second typeface.

### Hierarchy
- **Display** (700, 3rem / 48px on desktop, 1.1): hero name only.
- **Headline** (700, 1.875rem / 30px, 1.2): section titles such as "Proyectos Destacados".
- **Body** (300, 1.125rem / 18px, 1.6): hero paragraph. Light weight is deliberate.
- **Label** (700, 10px, 0.1em tracking, uppercase): badges, tags, buttons, status text.

### Named Rules
**The Light Body Rule.** Body copy stays at weight 300 for contrast against glass. Do not raise it to 400 or 500 to fix readability; increase size or contrast instead.

## Layout

Bento grid: 1 column on mobile, 4 columns on md, 6 columns on lg, with a 120px auto row height on md and up. Gutter is 1rem. Container max width is 80rem (7xl), centered, with page padding from 1rem (mobile) to 6rem (lg). Tiles declare their own column and row spans. The hero spans 4 of 6 columns and 2 rows; the skills tile spans 2 columns and 4 rows.

## Elevation & Depth

Depth comes from translucency and blur, not drop shadows. Glass panels use `backdrop-blur-xl` with a 1px white border. The primary button is the only element with a colored shadow (`shadow-lg` tinted indigo at 20% opacity). Hover lifts glass panels 4px on Y and raises their fill.

### Shadow Vocabulary
- **Indigo Action Shadow** (`box-shadow: 0 10px 15px -3px rgba(79,70,229,0.2)` approximated from `shadow-lg shadow-indigo-600/20`): primary button resting state only.

### Named Rules
**The Glass Not Slab Rule.** Panels never get opaque fills or drop shadows at rest. Depth is conveyed by blur and the border.

## Shapes

Generous rounded geometry: panels at 2rem, controls at 0.75rem, avatars and the availability dot at full pill. Borders are hairlines (1px, white at 10%). Nothing is sharp-cornered.

## Components

### Glass Card
- **Shape:** 2rem radius, 1px glass border, overflow hidden.
- **Fill:** white 5%, backdrop blur xl. Hover: fill white 10%, border white 20%, translateY(-4px) over 0.3s.
- **Internal Padding:** 2rem on the bento tiles, 2.5rem on the hero.

### Buttons
- **Shape:** 0.75rem radius, 10px 24px padding.
- **Primary:** Indigo Action fill, label type in uppercase 10px bold, tracking 0.1em. Hover: Indigo Lift. Active: scale 0.95.
- **Focus:** not explicitly styled in the current implementation (open issue, see Do's and Don'ts).

### Skill Icons
- **Style:** monochrome-by-default icons tinted by their brand color (cyan for React, emerald for MongoDB, and so on). Labels hidden at rest on desktop and revealed on hover; always visible on touch screens, where hover does not exist. Uppercase 10px at white 50%.

### Screenshot Viewer
- **Use:** full-screen view of a project screenshot, opened from its card. The image morphs from the card into the dialog with a View Transition (0.5s, ease-out). Browsers without View Transitions open it without the morph; reduced-motion users get no morph.
- **Behavior:** Escape closes, arrow keys step, focus returns to the card. Scroll is locked while open.

### Hero Name Highlight
- **Use:** the owner's first name in the hero heading. Solid Indigo Pale (#a5b4fc), weight 700. No gradient; emphasis comes from color and weight.

### Profile Image
- **Shape:** full circle, 2px white 10% border, blurred solid indigo halo that intensifies on hover.

## Do's and Don'ts

### Do:
- **Do** keep panels translucent with blur and hairline borders.
- **Do** use indigo for every interactive accent.
- **Do** keep uppercase tracked labels for navigation-like and status text.

### Don't:
- **Don't** use opaque or drop-shadowed panels at rest.
- **Don't** introduce a second interactive accent color.
- **Don't** lift body copy above weight 300 to fix readability.
- **Don't** use gradient text anywhere. Emphasis comes from weight or size.
