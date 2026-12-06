# ClabArchive

A static archive of 1,609 tutorials from [Cristalab](https://www.cristalab.com), the Spanish-language web development and design community of the 2000s and 2010s. The tutorials were scraped, converted to Markdown, and are served as pre-rendered HTML in a clean reading layout.

**Live site:** https://penhold3r.github.io/clabarchive/

Every tutorial keeps its original author, date, view count and category, with a link back to the original page.

## Stack

- TypeScript templates that return HTML strings (no framework, no templating engine)
- [Latty DS](https://www.npmjs.com/package/@latty-ds/web) `lt-*` web components as the only UI layer
- Express for local development, a static build for production
- GitHub Actions deploying to GitHub Pages

## Getting started

Requires Node 24.

```bash
npm install
npm run dev          # Latty bundle + dev server with livereload on http://localhost:3001
```

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Bundle Latty, start the Express dev server on :3001 |
| `npm run build` | Static build into `dist/` (~1,670 pages) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run bundle:latty` | Rebuild the Latty web component bundle (`public/js/latty.js`) |
| `npm run scrape` | Re-scrape tutorials from Cristalab (content is already complete) |

There is no test suite. Check changes in the browser with `npm run dev`, or inspect `dist/` after a build.

## Project layout

```
content/tutorials/<category>/*.md   Tutorials (frontmatter + Markdown)
content/images/                     Archived tutorial images
src/index.ts                        Loads content into an in-memory site index
src/templates/                      Page templates (layout, home, category, tutorial, search, about)
src/theme.ts                        Latty DS token overrides
public/css/                         Stylesheets
scripts/build-static.ts             Static site builder
scripts/latty-entry.ts              Latty components and icons included in the browser bundle
scripts/scrape.ts                   Cristalab scraper
```

Tutorial frontmatter:

```yaml
title: "..."
author: LeonidasEsteban
date: 2014-03-11
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 150443
originalUrl: https://www.cristalab.com/tutoriales/...
```

## Design

The visual system is documented in [DESIGN.md](DESIGN.md) and the product intent in [PRODUCT.md](PRODUCT.md). In short: warm neutral palette, teal primary and orange used sparingly, Inter only, flat and border-driven, Spanish UI copy.

Conventions: code, comments and identifiers are in English; all UI copy is in Spanish. Token overrides live in `src/theme.ts` only, with no raw hex values in templates or CSS. Tutorial Markdown is preserved as scraped; only frontmatter metadata has been corrected.

## Deployment

Pushes to `main` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): typecheck, build, then publish `dist/` to GitHub Pages.

The site is served from a subpath, so the build reads `BASE_PATH` (supplied by `actions/configure-pages`) and prefixes every internal URL. To build for a subpath locally:

```bash
BASE_PATH=/clabarchive npm run build
```

With no `BASE_PATH`, URLs stay root-relative, which is what the dev server and a custom domain use.

## Content and credit

All tutorials belong to their original authors and were published on Cristalab. This project is a personal preservation effort and is not affiliated with Cristalab.
