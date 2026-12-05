import * as fs from 'node:fs';
import * as path from 'node:path';
import { loadContent } from '../src/index.js';
import { homePage } from '../src/templates/home.js';
import { categoryPage, categoriesPage } from '../src/templates/category.js';
import { tutorialPage } from '../src/templates/tutorial.js';
import { searchPage } from '../src/templates/search.js';
import { aboutPage } from '../src/templates/about.js';

process.env.NODE_ENV = 'production';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const CONTENT_DIR = path.join(ROOT, 'content');
const PUBLIC_DIR = path.join(ROOT, 'public');

const PAGE_SIZE = 30;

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
    entryPoints: [path.join(ROOT, 'node_modules', '@latty-ds', 'web', 'dist', 'index.js')],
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
  write(path.join(DIST, 'index.html'), homePage(site.categories, site.tutorials));
  pages++;

  // About
  write(path.join(DIST, 'acerca', 'index.html'), aboutPage(site.tutorials.length, site.categories.length));
  pages++;

  // Categories index
  write(path.join(DIST, 'categorias', 'index.html'), categoriesPage(site.categories));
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
    write(
      path.join(DIST, 'tutorial', tutorial.category, tutorial.slug, 'index.html'),
      tutorialPage(tutorial)
    );
    pages++;
  }
  console.log(`Built ${site.tutorials.length} tutorials`);

  console.log(`\n========================`);
  console.log(`Done: ${pages} pages → dist/`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
