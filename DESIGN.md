---
name: ClabArchive
description: A warm, editorial archive of Cristalab tutorials — institutional trust meets community energy
colors:
  primary-500: "#1A5169"
  secondary-500: "#F06223"
  neutral-50: "#faf8f6"
  neutral-100: "#f2efeb"
  neutral-200: "#e5e1db"
  neutral-300: "#cdc8c0"
  neutral-400: "#a9a39b"
  neutral-500: "#8a847c"
  neutral-600: "#6b665f"
  neutral-700: "#504c47"
  neutral-800: "#37342f"
  neutral-900: "#1e1c19"
typography:
  display-2xl:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)"
    fontWeight: 200
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  h1:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 2.5vw + 0.75rem, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  h3:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.5vw + 0.5rem, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
  caption:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
  overline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  default: "6px"
spacing:
  px-1: "4px"
  px-2: "8px"
  px-3: "12px"
  px-4: "16px"
  px-5: "20px"
  px-6: "24px"
  px-8: "32px"
components:
  utility-bar:
    backgroundColor: "{colors.primary-500}"
    textColor: "#ffffff"
    height: "44px"
    padding: "0 2rem"
  tutorial-card:
    backgroundColor: "#ffffff"
    rounded: "{rounded.default}"
    padding: "1rem 1.25rem"
  context-panel:
    backgroundColor: "transparent"
    padding: "2rem 0 3rem 1.75rem"
---

# Design System: ClabArchive

## Overview

**Creative North Star: "The Community Codex"**

ClabArchive is a community's collective handbook — editorial precision meets approachable warmth. The visual identity anchors to two signals: **Institutional Teal** (`--lt-color-primary-500`) as quiet authority and preservation trust, and **Forum Ember** (`--lt-color-secondary-500`) as the spark of Latin American creative energy and the lingering warmth of late-night forum discussions. The result is a reading experience that feels contemporary and comfortable, honoring the content's era without cosplaying it.

The UI layer is **Latty DS** — all components are `lt-*` web components (`lt-text`, `lt-link`, `lt-surface`, `lt-avatar`, `lt-chip`, `lt-divider`, `lt-sidepanel`, `lt-icon-button`). Typography uses Latty's `lt-text` variant scale (`display-2xl`, `h1`–`h4`, `lead`, `body`, `body-sm`, `label`, `caption`, `overline`), with weight and tracking overridden via `--lt-text-weight` and `::part(base)` rules in `style.css`. Colors and spacing come from Latty's token system (`--lt-color-*`, `--lt-bg-*`, `--lt-spacing-*`), configured in `src/theme.ts` through `createStyleSheet()`.

**Key Characteristics:**
- Dense, editorial structure (numbered rows, grids, tabular data) wrapped in warm surfaces
- Single typeface (Inter) spanning display to caption via `--lt-text-weight` overrides on `lt-text` variants
- Teal-on-cream with orange as a precise accent, never decorative
- Flat surfaces, border-driven depth, tonal section contrast
- 68ch reading column, 1.75 line-height for comfortable long-form reading

## Colors

All colors flow through Latty DS's token system. The project configures two palette seeds in `src/theme.ts` — `primary: "#1A5169"` and `secondary: "#F06223"` — from which Latty generates full 50–900 ramps (`--lt-color-primary-50` through `--lt-color-primary-900`, same for secondary). The neutral scale is **overridden** from Latty's cool defaults to a warm scale via `theme.ts` overrides.

### Primary — Institutional Teal
- **`--lt-color-primary-500`** (#1A5169): The seed. Used via `--lt-bg-primary` for the header bar and hero backgrounds, via `--lt-color-primary-500` for links, focus rings, view counts, and active states.
- Latty generates the full ramp: `--lt-color-primary-50` (#e4e9eb) through `--lt-color-primary-900` (#1a2930). The semantic aliases `--lt-bg-primary`, `--lt-interactive-primary-bg`, `--lt-text-primary`, `--lt-border-primary` all derive from this ramp.

### Secondary — Forum Ember
- **`--lt-color-secondary-500`** (#F06223): Category breadcrumbs, view counts in the ranked section, the accent border on h4 headings. Used sparingly — its rarity is the point.
- Full ramp available but only 500 is used directly in `style.css`.

### Neutral — Warm Overrides
The default Latty neutral scale is cool gray. This project overrides all 10 steps to a warm, paper-tinted scale in `src/theme.ts`:

| Token | Override | Descriptive name | Role |
|---|---|---|---|
| `--lt-color-neutral-50` | #faf8f6 | Warm Paper | Page background (via `--lt-bg-default` override) |
| `--lt-color-neutral-100` | #f2efeb | Parchment | Footer bg, table headers, hover states (also `--lt-bg-surface` default) |
| `--lt-color-neutral-200` | #e5e1db | Warm Stone | `--lt-border-default`, inline code bg |
| `--lt-color-neutral-300` | #cdc8c0 | Driftwood | Scrollbar thumbs, blockquote borders |
| `--lt-color-neutral-400` | #a9a39b | Aged Ink Light | Row numbers, muted labels, `--lt-text-disabled` |
| `--lt-color-neutral-500` | #8a847c | Aged Ink | Metadata text, page info |
| `--lt-color-neutral-600` | #6b665f | Aged Ink Mid | Author counts, `--lt-text-subtle` |
| `--lt-color-neutral-700` | #504c47 | Aged Ink Dark | Context panel text, `--lt-text-neutral` |
| `--lt-color-neutral-800` | #37342f | Charcoal | Tutorial body text, strong metadata |
| `--lt-color-neutral-900` | #1e1c19 | Deep Ink | `--lt-text-default`, `--lt-bg-inverse`, code blocks |

Additional overrides in `src/theme.ts`:
- `--lt-bg-default` → `var(--lt-color-neutral-50)` (warm paper instead of white)
- `--lt-bg-surface` → `var(--lt-color-white)` (white cards on warm paper)
- `--lt-border-radius` → `6px` (Latty default is `0.5rem`/8px)

### Named Rules
**The Warm Ground Rule.** No cool grays anywhere. The neutral scale overrides ensure the archive reads as printed on cream paper, never as rendered on a cold screen. All Latty semantic tokens (`--lt-bg-*`, `--lt-text-*`, `--lt-border-*`) inherit these warm neutrals automatically.

**The One Ember Rule.** Forum Ember (`--lt-color-secondary-500`) appears only for authored-content signals: category labels, view counts, the accent border on sub-headings. Never for buttons, never for backgrounds, never for decoration.

## Typography

**Font configuration** in `src/theme.ts`: `font.family` loads Inter via Google Fonts, `font.heading` sets `--lt-typography-fontFamilyHeading` to Inter. All `lt-text` variants inherit Inter.

**Mono Font:** JetBrains Mono, Fira Code, Cascadia Code (for code blocks, set directly in `style.css`)

**Character:** A single workhorse family pushed hard via weight and tracking. The project heavily overrides Latty's default `lt-text` weights via `--lt-text-weight` and adds custom `font-size`, `line-height`, and `letter-spacing` via `::part(base)` rules in `style.css`.

### Latty `lt-text` Variant Scale (defaults → project overrides)

| Variant | Latty default size | Latty default weight | Project `--lt-text-weight` | Project `::part(base)` overrides | Used for |
|---|---|---|---|---|---|
| `display-2xl` | clamp(2.5rem, 6vw, 4.5rem) | 200 | 900 | size: clamp(3rem, 7vw, 5.5rem), lh: 0.9, ls: −0.04em size: clamp(5rem, 14vw, 11rem), lh: 0.85 (`.archive-count`) | Giant archive count in the hero (the "ClabArchive" h1 is screen-reader only) |
| `display-xl` | clamp(2rem, 5vw, 3.75rem) | 200 | 900 | — | Category count labels |
| `display-lg` | clamp(2rem, 4vw, 3rem) | 200 | — | — | Minor display use |
| `h1` | clamp(1.75rem, 2.5vw + 0.75rem, 2.5rem) | 600 | — | — | Page headings |
| `h3` | clamp(1.25rem, 1.5vw + 0.5rem, 1.5rem) | 600 | 800 | size: clamp(1.25rem, 2.5vw, 1.75rem), ls: −0.02em (`.band-name`) | Category band names |
| `h4` | 1.25rem | 600 | 800 | — | Tutorial subheadings (with accent left border) |
| `lead` | 1.25rem | 400 | — | — | Lead text |
| `h1` as `p` (`.archive-sub`) | — | 300 | 300 | size: clamp(1.25rem, 2.5vw, 1.75rem) | Hero description, white at 85% |
| `body` | 1rem | 400 | 600 (index titles) | — | Default text, index row titles |
| `body-sm` | 0.875rem | 400 | — | — | Smaller body text |
| `label` | 0.875rem | 600 | — | — | Navigation, row labels |
| `caption` | 0.75rem | 400 | — | — | Footer, metadata |
| `overline` | 0.6875rem | 600 | — | ls: 0.08em, uppercase | Section headings ("Los más leídos") |

The tutorial body has additional custom styling in `.tutorial-body`: `font-size: 1.0625rem`, `line-height: 1.75`, `max-width: 68ch` — applied to the container, not to individual `lt-text` variants. Tutorial heading `lt-text` elements get `--lt-text-weight: 800` and custom `::part(base)` tracking.

### Named Rules
**The Weight-Not-Family Rule.** Never introduce a second font family for display or heading purposes. Use `--lt-text-weight` on `lt-text` variants to control hierarchy (400→900). The only exception is monospace for code.

**The Tight Tracking Rule.** Any text at weight 800+ gets negative letter-spacing via `::part(base)`. The tighter the weight, the tighter the tracking: −0.01em at 800, −0.02em at 900 for titles, −0.04em at 900 for display.

## Layout

The site uses a 1200px max-width container for all non-full-bleed content. Spacing uses Latty's `--lt-spacing-px-*` scale where possible (the utility bar height is `--lt-spacing-px-11` / 44px; content gaps use `--lt-spacing-px-3` / 12px). Some spacing is set directly in CSS.

**Full-bleed sections** (hero, ranked list): edge-to-edge colored bands with centered inner content at 1200px. The archive hero and category hero use `--lt-bg-primary` backgrounds; the ranked section uses `--lt-bg-inverse`.

**Split layout** (tutorial pages): a `1fr 320px` grid inside a 1200px `.split-wrapper`, with the reading column on the left and the context panel on the right. The context panel is a transparent rail separated by a 1px left border (`--lt-border-default`); its contents sit in a sticky block (`top: 44px + 1.5rem`) so they stay in view while the page scrolls. The panel never scrolls internally.

**Index grids** (category pages): a dense `3.5rem 1fr 10rem 7rem` four-column grid for tutorial rows — number, title, author, views. Category bands on the home page use a `3.5rem 1fr auto` three-column grid.

**Responsive breakpoints:** At 768px the split stacks, the context panel moves below content, mobile nav switches to a sidepanel drawer (`lt-sidepanel`), and the index collapses to a flex layout. Hero ghost counts hide on mobile.

**Spacing rhythm:** 2rem horizontal content padding, 1.5–3rem vertical section padding, 0.75rem gaps in card grids, 0.625–0.75rem row padding in indices.

## Elevation & Depth

Mostly flat, border-driven. Latty DS provides an elevation scale (`--lt-elevation-0` through `--lt-elevation-5`) but this project **does not use it**. Depth is conveyed through three mechanisms:

1. **Tonal contrast between sections**: `--lt-bg-primary` hero → `--lt-bg-default` (warm paper) body → `--lt-bg-inverse` (deep ink) ranked section → warm paper footer. The color shift is the depth.
2. **1px borders**: The primary structural tool via `--lt-border-default`. Occasionally `rgba(0, 0, 0, 0.04)` for ultra-subtle internal dividers in TOC and related lists.
3. **3px accent borders**: `--lt-color-primary-500` on the title band's bottom edge and category headers. `--lt-color-secondary-500` on tutorial h4 left borders.

The only shadow in the system is on the `.skip-link` (`0 2px 8px rgba(0, 0, 0, 0.15)`) — a utility element, not a design choice.

### Named Rules
**The No-Shadow Rule.** Content surfaces do not cast shadows, despite Latty's elevation tokens being available. If you want something to feel elevated, change its background token (`--lt-bg-default` → `--lt-bg-surface`, cream → teal). Do not add `box-shadow` to cards, panels, or containers.

## Shapes

The project overrides Latty's default `--lt-border-radius` from `0.5rem` (8px) to `6px` — just enough softness to feel approachable without looking playful. This applies to all `lt-surface` components and is used directly for code blocks and images. Inline code uses 3px. The search input uses 5px.

No clipping, no non-rectangular silhouettes, no decorative shape treatments. The form language is "slightly rounded rectangles" at every scale.

## Components

All UI components use Latty DS web components, styled via `::part()` selectors and `--lt-*` CSS custom properties in `public/css/style.css`.

### Utility Bar (`.utility-bar`)
- **Shape:** Full-width sticky bar, 44px (`--lt-spacing-px-11`), `z-index: var(--lt-z-sticky)`
- **Background:** `--lt-bg-primary` (Institutional Teal)
- **Logo:** `lt-link`, 0.875rem/800 weight, `--lt-text-on-primary`
- **Nav links:** `lt-link` elements, 0.8125rem/500 weight in `rgba(255, 255, 255, 0.55)`, hover → `--lt-text-on-primary`
- **Nav hover:** a 1px underline draws left to right under the link (background-size transition, 240ms), plus the colour brightening to `--lt-text-on-primary`; reduced-motion visitors get the colour change only
- **Search:** `lt-textfield` (`size="sm"`, `icon-start="search"`) with frosted-glass token overrides (`--lt-bg-subtle: rgba(255, 255, 255, 0.12)`)
- **Transitions:** `--lt-duration-fast` / `--lt-ease-standard`

### Tutorial Cards (`.tut-card`)
- **Component:** `lt-surface` with default border
- **Shape:** `--lt-border-radius` (6px)
- **Hover:** `--lt-surface-border-color: var(--lt-color-primary-500)`
- **Internal padding:** 1rem 1.25rem
- **Title:** `lt-text` with `--lt-text-weight: 600`, 2-line clamp
- **Transition:** `--lt-duration-fast` / `--lt-ease-standard`

### Index Rows (`.idx-row`)
- **Shape:** No radius — full-width horizontal strips
- **Hover:** background → `--lt-color-neutral-100`
- **Grid:** `3.5rem 1fr 10rem 7rem`, aligned with `font-variant-numeric: tabular-nums`
- **Typography:** `lt-text` at `body-sm` and `label` variants, views in `--lt-color-primary-500`

### Context Panel (`.context-panel`)
- **Surface:** transparent rail with a `--lt-border-default` left border; no background tint, no inner scroll
- **Sticky:** the inner `.context-panel-sticky` block is pinned at `top: calc(44px + 1.5rem)`; on mobile it is static and the panel stacks below the content
- **TOC:** Counter-numbered in `decimal-leading-zero`, numbers at `--lt-color-neutral-400`
- **Author card:** teal block (`--lt-bg-primary`) with a white square `lt-avatar`, white name and translucent white tutorial count
- **Related links:** compact rows with hairline dividers; `lt-link` titles at 0.875rem, view counts on their own line in `--lt-color-neutral-500`
- **Back link:** `lt-button` (ghost, primary, `sm`) with the `arrow-left` icon to the category

### Pagination (`.pagination`)
- **Component:** `lt-pagination` (`size="sm"`) with Spanish `labels`; changes navigate to `/categoria/:slug/p/:n` through a small inline script
- **Layout:** "Página N de M" caption on the left, the control on the right (`justify-content: space-between`)

### Footer (`.site-footer`)
- **Shape:** centred column on Parchment, brand name at weight 800 and a one-line caption linking to Cristalab.com; no nav and no divider

### Category Bands (`.cat-band`)
- **Grid:** `3.5rem 1fr auto` — zero-padded number (`lt-text variant="label"`), name (`lt-text variant="h3"` at 800), count in `--lt-color-secondary-500` at 900
- **Top tutorials:** stacked one per line under the name (`.band-tutorials`, column flex), separated by 1px hairlines, each title ellipsized
- **Hover:** background → `--lt-color-neutral-100`
- **Sub-links:** `lt-link` at 0.8125rem in `--lt-color-neutral-600`

### Mobile Navigation (`.mobile-nav`)
- **Component:** `lt-sidepanel`, 280px, `anchor="start"`, `backdrop-blur`
- **Background:** `--lt-bg-primary` with `--lt-text-on-primary`
- **Links:** `lt-link` wrapping `lt-text variant="body"`, `rgba(255, 255, 255, 0.8)` → white
- **Dividers:** `lt-divider` with `--lt-divider-color: rgba(255, 255, 255, 0.1)`

## Do's and Don'ts

### Do:
- **Do** use Latty DS tokens (`--lt-color-*`, `--lt-bg-*`, `--lt-text-*`, `--lt-border-*`, `--lt-spacing-*`) for all color, background, text, border, and spacing values. The warm neutral overrides flow through automatically.
- **Do** use `lt-text` variants for all typography, overriding weight via `--lt-text-weight` and size/tracking via `::part(base)` when needed.
- **Do** cap reading prose at 68ch and use 1.75 line-height for the tutorial body container.
- **Do** use 1px `--lt-border-default` borders as the primary depth and separation mechanism.
- **Do** use `font-variant-numeric: tabular-nums` for all numeric data (view counts, row numbers, dates).

### Don't:
- **Don't** use Latty's elevation tokens (`--lt-elevation-*`) or add `box-shadow` to content surfaces. The system is flat with tonal depth.
- **Don't** introduce a second display typeface. Inter at `--lt-text-weight: 900` with tight tracking IS the display type.
- **Don't** use `--lt-color-secondary-500` for buttons, backgrounds, or large surface areas. It's a signal color, not a surface color.
- **Don't** use retro or skeuomorphic treatments. The content is from the 2000s but the frame is contemporary.
- **Don't** go below `lt-text variant="overline"` (0.6875rem / 11px) for any functional text.
- **Don't** use raw hex values in templates — always reference Latty tokens. The warm neutral overrides in `src/theme.ts` are the single source of truth.
