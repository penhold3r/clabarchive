# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Spanish-speaking web developers and designers — both those who grew up with Cristalab (nostalgia audience) and newcomers discovering early web dev history and techniques that remain relevant. The common thread is curiosity about how the Latin American web community taught itself to build for the web, in its own language, before YouTube and AI.

## Product Purpose

ClabArchive preserves the tutorial section of Cristalab.com — one of the largest Spanish-language web development and design communities, founded in the early 2000s. The site scraped 1,609 tutorials across 7 categories (Flash, ActionScript, HTML/CSS/JS, PHP/MySQL, design, mobile, and general technology), converted them to Markdown, and serves them as a clean, readable static archive. Success means the content stays accessible, discoverable, and pleasant to read long after the original site's forums have been overrun by spam.

## Positioning

A curated, readable archive — not a raw mirror. Where the Wayback Machine preserves Cristalab's broken layouts, ads, and spam alongside the content, ClabArchive strips everything away and presents only the tutorials in a clean reading experience. The curation IS the product: each tutorial retains its author, date, view count, category, and a link back to the original, but wrapped in a design system (Latty DS) that makes the content comfortable to read today.

## Capabilities and Constraints

- **Content is static and complete.** 1,609 tutorials scraped from Cristalab's tutorial section. No new content will be added unless Cristalab publishes more.
- **Search** is client-side via a JSON index (~276KB). No server-side search in production.
- **Static build** pre-renders all ~1,670 pages to `dist/` for deployment to any static host.
- **Latty DS** (`@latty-ds/web`, `@latty-ds/tokens`) is the design system — all UI uses its web components and tokens.
- **Spanish-only UI.** All chrome, navigation, and copy is in Spanish.
- **Original images** are served from Cristalab's CDN or archived locally. Some may be broken.
- **No comments.** The scraper captured tutorials only, not forum discussions or comments.
- **No authentication or user accounts.**
- **Path-based pagination** (`/categoria/:slug/p/:page`) for static hosting compatibility.

## Brand Commitments

- Name: **ClabArchive** (Clab = Cristalab abbreviation).
- Favicon: teal rounded square with "CA" monogram.
- Header color: teal (`#216582` / `--lt-interactive-primary-bg`).
- All content attributed to its original Cristalab author with a link back to the original URL.
- Dedication: "Para todos los que aprendieron a programar en español, en un foro, copiando y pegando código de Flash a las 2 de la mañana."

## Evidence on Hand

- 1,609 Markdown tutorial files in `content/tutorials/` organized by category slug.
- Tutorial images in `content/images/`.
- Original URLs preserved in each tutorial's frontmatter.
- Author names, dates, view counts, and categories preserved.
- No testimonials, press, or external validation. This is a personal preservation project.

## Product Principles

1. **The content comes first.** Every design decision serves readability. The tutorial text is the product; the UI is its frame.
2. **Respect the authors.** Every tutorial is attributed. Original links are preserved. No content is modified beyond formatting.
3. **Preserve without embalming.** The content is from 2004–2015, but the reading experience should feel contemporary — not retro for retro's sake, but with enough warmth to honor the era.
4. **Keep it simple.** Static site, no accounts, no databases, no JavaScript frameworks. The complexity budget goes to the reading experience, not to infrastructure.

## Accessibility & Inclusion

WCAG 2.1 AA target. Focus-visible styles, keyboard navigation, and sufficient color contrast are required. Screen reader support through semantic HTML and Latty DS component accessibility.
