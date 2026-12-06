import express from 'express';
import * as path from 'node:path';
import { loadContent } from './index.js';
import { homePage } from './templates/home.js';
import { categoryPage, categoriesPage } from './templates/category.js';
import { tutorialPage } from './templates/tutorial.js';
import { searchPage } from './templates/search.js';
import { aboutPage } from './templates/about.js';
import { layout } from './templates/layout.js';
import { livereloadEndpoint, watchForChanges } from './livereload.js';

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3001;
const DEV = process.env.NODE_ENV !== 'production';
const ROOT = path.resolve(import.meta.dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content');

const site = loadContent(CONTENT_DIR);
console.log(`Loaded ${site.tutorials.length} tutorials in ${site.categories.length} categories`);

const app = express();

if (DEV) {
  app.get('/__livereload', livereloadEndpoint as express.RequestHandler);
  watchForChanges([
    path.join(ROOT, 'src'),
    path.join(ROOT, 'public')
  ]);
}

app.use('/static', express.static(path.join(ROOT, 'public'), {
  etag: !DEV,
  lastModified: !DEV,
  setHeaders: DEV ? (res) => res.setHeader('Cache-Control', 'no-store') : undefined
}));
app.use('/static/images', express.static(path.join(CONTENT_DIR, 'images')));

app.get('/', (_req, res) => {
  res.type('html').send(homePage(site.categories, site.tutorials, site.byCategory));
});

app.get('/acerca', (_req, res) => {
  res.type('html').send(aboutPage(site.tutorials.length, site.categories.length));
});

app.get('/categorias', (_req, res) => {
  res.type('html').send(categoriesPage(site.categories, site.byCategory));
});

app.get('/categoria/:slug/p/:page', handleCategory);
app.get('/categoria/:slug', handleCategory);

function handleCategory(req: express.Request, res: express.Response) {
  const slug = String(req.params.slug);
  const tutorials = site.byCategory.get(slug);
  const category = site.categories.find((c) => c.slug === slug);
  if (!tutorials || !category) {
    res.status(404).type('html').send(notFoundPage('Categoría no encontrada', 'Esta categoría no existe en el archivo.'));
    return;
  }
  const page = Math.max(1, parseInt(String(req.params.page ?? '') || String(req.query.p ?? '')) || 1);
  res.type('html').send(categoryPage(category, tutorials, page));
}

app.get('/tutorial/:category/:slug', (req, res) => {
  const key = `${req.params.category}/${req.params.slug}`;
  const tutorial = site.bySlug.get(key);
  if (!tutorial) {
    res.status(404).type('html').send(notFoundPage('Tutorial no encontrado', 'Este tutorial no existe en el archivo.'));
    return;
  }
  const catTutorials = site.byCategory.get(tutorial.category) || [];
  const related = catTutorials.filter(t => t.slug !== tutorial.slug).slice(0, 5);
  const authorCount = site.tutorials.filter(t => t.author === tutorial.author).length;
  res.type('html').send(tutorialPage(tutorial, { related, authorCount, totalTutorials: site.tutorials.length }));
});

app.get('/buscar', (req, res) => {
  const query = (req.query.q as string || '').trim().toLowerCase();
  if (!query) {
    res.type('html').send(searchPage('', []));
    return;
  }
  const results = site.tutorials.filter((t) =>
    String(t.title ?? '').toLowerCase().includes(query) ||
    String(t.content ?? '').toLowerCase().includes(query) ||
    String(t.author ?? '').toLowerCase().includes(query)
  ).slice(0, 50);
  res.type('html').send(searchPage(req.query.q as string, results));
});

function notFoundPage(title: string, message: string): string {
  const content = `
    <div class="error-page">
      <lt-text variant="display-sm" tag="h1">404</lt-text>
      <lt-text variant="h4" tag="h2">${title}</lt-text>
      <lt-text variant="body" tag="p">${message}</lt-text>
      <div class="error-actions">
        <lt-link href="/">Volver al inicio</lt-link>
        <lt-link href="/categorias">Explorar categorías</lt-link>
        <lt-link href="/buscar">Buscar tutoriales</lt-link>
      </div>
    </div>
  `;
  return layout(title, content);
}

app.use((_req, res) => {
  res.status(404).type('html').send(notFoundPage('Página no encontrada', 'Esta página no existe en el archivo.'));
});

app.listen(PORT, () => {
  console.log(`ClabArchive running at http://localhost:${PORT}`);
});
