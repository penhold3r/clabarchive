# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

ClabArchive is a static archive of 1,609 tutorials scraped from Cristalab.com, the largest Spanish-language web development community from the 2000s–2010s era. It serves pre-rendered HTML pages built from Markdown content using Latty DS web components.

## Commands

```bash
npm run dev          # Bundle Latty + start Express dev server on :3001 (with livereload)
npm run build        # Static build → dist/ (~1,670 pages)
npm run scrape       # Re-scrape tutorials from Cristalab (rarely needed, content is complete)
npm run bundle:latty # Rebuild the Latty web components bundle → public/js/latty.js
npm run typecheck    # tsc --noEmit
```

No test suite exists. Verify changes by running `npm run dev` and checking in a browser, or by running `npm run build` and inspecting `dist/`.

## Architecture

**Server-side rendered templates, no framework.** Express serves HTML strings built by TypeScript template functions. The same templates are used by both the dev server (`src/server.ts`) and the static builder (`scripts/build-static.ts`).

### Data Flow

1. **Content loading** (`src/index.ts`): reads all `content/tutorials/<category>/*.md` files, parses frontmatter (gray-matter), and builds an in-memory `SiteIndex` with tutorials sorted by views and indexed by category and slug.
2. **Templates** (`src/templates/*.ts`): pure functions that take data and return HTML strings. Each calls `layout()` for the page shell. No JSX or templating engine — just tagged template literals.
3. **Static build** (`scripts/build-static.ts`): loads content once, calls every template, writes `dist/` with clean URL paths (`/tutorial/:category/:slug/index.html`).

### Key Files

- `src/theme.ts` — Latty DS token configuration (primary: `#1A5169`, secondary: `#F06223`, warm neutral scale, Fira Sans font)
- `src/templates/layout.ts` — HTML shell shared by all pages (meta tags, header nav, footer, Latty component imports)
- `scripts/bundle-latty.ts` — esbuild bundles `@latty-ds/web` into a single ESM file for the browser
- `scripts/scrape.ts` — Cristalab scraper (cheerio + turndown). Progress tracked in `data/progress.json`.

### URL Structure

| Route | Template |
|---|---|
| `/` | `home.ts` |
| `/categorias` | `category.ts` → `categoriesPage()` |
| `/categoria/:slug[/p/:page]` | `category.ts` → `categoryPage()` (30 per page) |
| `/tutorial/:category/:slug` | `tutorial.ts` |
| `/buscar` | `search.ts` (client-side search via `search-index.json`) |
| `/acerca` | `about.ts` |

### Content Format

Tutorials are Markdown files with this frontmatter:

```yaml
title: "..."
author: LeonidasEsteban
date: 2014-03-11
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 150443
originalUrl: https://www.cristalab.com/tutoriales/...
```

Categories are directory-based: `content/tutorials/{category-slug}/`.

## Conventions

- **All UI copy is in Spanish.** Code, comments, and identifiers are in English.
- **Latty DS is the only UI layer.** All components are `lt-*` web components (`lt-text`, `lt-header`, `lt-nav`, `lt-link`, `lt-card`, `lt-textfield`, etc.). No other CSS frameworks.
- **Token overrides live in `src/theme.ts` only.** No raw hex values in templates or CSS.
- **Content is immutable.** Tutorial Markdown files are not edited — they preserve the original Cristalab content exactly as scraped.
- **Static assets** are served from `/static/` (CSS, JS, images). Content images live in `content/images/` and are served at `/static/images/`.
