import './production-env.js';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { loadContent } from '../src/index.js';
import { homePage } from '../src/templates/home.js';
import { categoryPage, categoriesPage } from '../src/templates/category.js';
import { tutorialPage } from '../src/templates/tutorial.js';
import { searchPage } from '../src/templates/search.js';
import { aboutPage } from '../src/templates/about.js';
import { layout } from '../src/templates/layout.js';
import { normalizeBase, applyBasePathToDir } from './base-path.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const CONTENT_DIR = path.join(ROOT, 'content');
const PUBLIC_DIR = path.join(ROOT, 'public');

const PAGE_SIZE = 30;
const BASE_PATH = normalizeBase(process.env.BASE_PATH);

function write(filePath: string, content: string): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content);
}

function copyDir(src: string, dest: string): void {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

async function build(): Promise<void> {
  console.log('ClabArchive Static Build');
  console.log('========================\n');

  // Clean dist
  if (fs.existsSync(DIST)) {
    fs.rmSync(DIST, { recursive: true });
  }

  // Bundle Latty
  const { build: esbuild } = await import('esbuild');
  const jsDir = path.join(DIST, 'static', 'js');
  fs.mkdirSync(jsDir, { recursive: true });
  await esbuild({
    entryPoints: [path.join(ROOT, 'scripts', 'latty-entry.ts')],
    bundle: true,
    format: 'esm',
    outfile: path.join(jsDir, 'latty.js'),
    minify: true,
    sourcemap: false
  });
  console.log('Bundled Latty → dist/static/js/latty.js');

  // Copy static assets (css, images)
  copyDir(path.join(PUBLIC_DIR, 'css'), path.join(DIST, 'static', 'css'));
  if (fs.existsSync(path.join(CONTENT_DIR, 'images'))) {
    copyDir(path.join(CONTENT_DIR, 'images'), path.join(DIST, 'static', 'images'));
  }
  console.log('Copied static assets');

  // Load content
  const site = loadContent(CONTENT_DIR);
  console.log(`Loaded ${site.tutorials.length} tutorials in ${site.categories.length} categories\n`);

  let pages = 0;

  // Home
  write(path.join(DIST, 'index.html'), homePage(site.categories, site.tutorials, site.byCategory));
  pages++;

  // About
  write(path.join(DIST, 'acerca', 'index.html'), aboutPage(site.tutorials.length, site.categories.length));
  pages++;

  // Categories index
  write(path.join(DIST, 'categorias', 'index.html'), categoriesPage(site.categories, site.byCategory));
  pages++;

  // Search index (JSON for client-side search)
  const searchIndex = site.tutorials.map((t) => ({
    t: t.title,
    a: t.author,
    c: t.category,
    s: t.slug,
    cn: t.categoryName
  }));
  write(path.join(DIST, 'static', 'search-index.json'), JSON.stringify(searchIndex));
  console.log(`Search index: ${searchIndex.length} entries`);

  // Search page
  write(path.join(DIST, 'buscar', 'index.html'), searchPage('', []));
  pages++;

  // 404 page
  const notFoundContent = `
    <div class="error-page">
      <lt-text variant="display-sm" tag="h1">404</lt-text>
      <lt-text variant="h4" tag="h2">Página no encontrada</lt-text>
      <lt-text variant="body" tag="p">Esta página no existe en el archivo.</lt-text>
      <div class="error-actions">
        <lt-link href="/">Volver al inicio</lt-link>
        <lt-link href="/categorias">Explorar categorías</lt-link>
        <lt-link href="/buscar">Buscar tutoriales</lt-link>
      </div>
    </div>
  `;
  write(path.join(DIST, '404.html'), layout('Página no encontrada', notFoundContent));
  pages++;

  // Each category with pagination
  for (const category of site.categories) {
    const tutorials = site.byCategory.get(category.slug) || [];
    const totalPages = Math.ceil(tutorials.length / PAGE_SIZE);

    for (let page = 1; page <= totalPages; page++) {
      const html = categoryPage(category, tutorials, page);
      if (page === 1) {
        write(path.join(DIST, 'categoria', category.slug, 'index.html'), html);
      }
      write(path.join(DIST, 'categoria', category.slug, 'p', String(page), 'index.html'), html);
      pages++;
    }
  }
  console.log(`Built ${site.categories.length} categories with pagination`);

  // Each tutorial
  for (const tutorial of site.tutorials) {
    const catTutorials = site.byCategory.get(tutorial.category) || [];
    const related = catTutorials.filter(t => t.slug !== tutorial.slug).slice(0, 5);
    const authorCount = site.tutorials.filter(t => t.author === tutorial.author).length;
    write(
      path.join(DIST, 'tutorial', tutorial.category, tutorial.slug, 'index.html'),
      tutorialPage(tutorial, { related, authorCount, totalTutorials: site.tutorials.length })
    );
    pages++;
  }
  console.log(`Built ${site.tutorials.length} tutorials`);

  // GitHub Pages: skip Jekyll processing and serve under a subpath when BASE_PATH is set
  write(path.join(DIST, '.nojekyll'), '');
  if (BASE_PATH) {
    const changed = applyBasePathToDir(DIST, BASE_PATH);
    console.log(`Applied base path ${BASE_PATH} to ${changed} HTML files`);
  }

  console.log(`\n========================`);
  console.log(`Done: ${pages} pages → dist/`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
