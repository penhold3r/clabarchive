import express from 'express';
import * as path from 'node:path';
import { loadContent } from './index.js';
import { homePage } from './templates/home.js';
import { categoryPage, categoriesPage } from './templates/category.js';
import { tutorialPage } from './templates/tutorial.js';
import { searchPage } from './templates/search.js';
import { aboutPage } from './templates/about.js';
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
  res.type('html').send(homePage(site.categories, site.tutorials));
});

app.get('/acerca', (_req, res) => {
  res.type('html').send(aboutPage(site.tutorials.length, site.categories.length));
});

app.get('/categorias', (_req, res) => {
  res.type('html').send(categoriesPage(site.categories));
});

app.get('/categoria/:slug/p/:page', handleCategory);
app.get('/categoria/:slug', handleCategory);

function handleCategory(req: express.Request, res: express.Response) {
  const tutorials = site.byCategory.get(req.params.slug);
  const category = site.categories.find((c) => c.slug === req.params.slug);
  if (!tutorials || !category) {
    res.status(404).type('html').send('<h1>Categoría no encontrada</h1>');
    return;
  }
  const page = Math.max(1, parseInt(req.params.page || req.query.p as string) || 1);
  res.type('html').send(categoryPage(category, tutorials, page));
}

app.get('/tutorial/:category/:slug', (req, res) => {
  const key = `${req.params.category}/${req.params.slug}`;
  const tutorial = site.bySlug.get(key);
  if (!tutorial) {
    res.status(404).type('html').send('<h1>Tutorial no encontrado</h1>');
    return;
  }
  res.type('html').send(tutorialPage(tutorial));
});

app.get('/buscar', (req, res) => {
  const query = (req.query.q as string || '').trim().toLowerCase();
  if (!query) {
    res.type('html').send(searchPage('', []));
    return;
  }
  const results = site.tutorials.filter((t) =>
    t.title.toLowerCase().includes(query) ||
    t.content.toLowerCase().includes(query) ||
    t.author.toLowerCase().includes(query)
  ).slice(0, 50);
  res.type('html').send(searchPage(req.query.q as string, results));
});

app.listen(PORT, () => {
  console.log(`ClabArchive running at http://localhost:${PORT}`);
});
