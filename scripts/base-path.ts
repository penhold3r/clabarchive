import * as fs from 'node:fs';
import * as path from 'node:path';

/** Normalises BASE_PATH to '' (site root) or '/segment' with no trailing slash. */
export function normalizeBase(raw: string | undefined): string {
  const trimmed = (raw ?? '').trim().replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '';
}

/**
 * Prefixes every root-absolute internal URL with the base path, so the site works when served
 * from a subpath (GitHub Pages project sites). Covers HTML attributes, plus the inline scripts'
 * `fetch('/…')` and the `href="/…"` fragments they build. External and protocol-relative URLs
 * are left alone.
 */
export function applyBasePath(html: string, base: string): string {
  if (!base) return html;
  return html
    .replace(/\b(href|src|action|data-base)="\/(?!\/)/g, `$1="${base}/`)
    .replace(/\bfetch\('\/(?!\/)/g, `fetch('${base}/`);
}

/** Rewrites every .html file under `dir` in place. Returns the number of files changed. */
export function applyBasePathToDir(dir: string, base: string): number {
  if (!base) return 0;
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      count += applyBasePathToDir(full, base);
    } else if (entry.name.endsWith('.html')) {
      const before = fs.readFileSync(full, 'utf-8');
      const after = applyBasePath(before, base);
      if (after !== before) {
        fs.writeFileSync(full, after);
        count++;
      }
    }
  }
  return count;
}
