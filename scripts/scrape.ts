import * as cheerio from 'cheerio';
import * as fs from 'node:fs';
import * as path from 'node:path';
import iconv from 'iconv-lite';
import TurndownService from 'turndown';
import { extractAuthor, authorYaml } from './author.js';

const BASE_URL = 'https://www.cristalab.com';
const TUTORIALS_URL = `${BASE_URL}/tutoriales/`;
const CONTENT_DIR = path.resolve(import.meta.dirname, '..', 'content', 'tutorials');
const IMAGES_DIR = path.resolve(import.meta.dirname, '..', 'content', 'images');
const DATA_DIR = path.resolve(import.meta.dirname, '..', 'data');
const DELAY_MS = 500;

interface TutorialMeta {
  title: string;
  author: string;
  date: string;
  category: string;
  categorySlug: string;
  views: number;
  originalUrl: string;
  slug: string;
}

interface Progress {
  discoveredUrls: string[];
  completedUrls: string[];
  errors: Array<{ url: string; error: string }>;
}

const turndown = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced'
});

turndown.addRule('codeBlocks', {
  filter: (node) => node.nodeName === 'PRE' || (node.nodeName === 'CODE' && node.parentNode?.nodeName !== 'PRE'),
  replacement: (content, node) => {
    if (node.nodeName === 'PRE') {
      const code = (node as Element).querySelector('code');
      const text = code ? code.textContent || '' : node.textContent || '';
      return `\n\n\`\`\`\n${text.trim()}\n\`\`\`\n\n`;
    }
    return `\`${content}\``;
  }
});

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchPage(url: string): Promise<string> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  const contentType = res.headers.get('content-type') || '';
  const charsetMatch = contentType.match(/charset=([^\s;]+)/i);
  const charset = charsetMatch?.[1] || 'windows-1252';
  if (charset.toLowerCase() === 'utf-8') {
    return buffer.toString('utf-8');
  }
  return iconv.decode(buffer, charset);
}

async function fetchWithRetry(url: string, retries = 3): Promise<string> {
  for (let i = 0; i < retries; i++) {
    try {
      return await fetchPage(url);
    } catch (err) {
      if (i === retries - 1) throw err;
      console.log(`  Retry ${i + 1} for ${url}`);
      await sleep(1000 * (i + 1));
    }
  }
  throw new Error('unreachable');
}

function loadProgress(): Progress {
  const progressPath = path.join(DATA_DIR, 'progress.json');
  if (fs.existsSync(progressPath)) {
    return JSON.parse(fs.readFileSync(progressPath, 'utf-8'));
  }
  return { discoveredUrls: [], completedUrls: [], errors: [] };
}

function saveProgress(progress: Progress): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(path.join(DATA_DIR, 'progress.json'), JSON.stringify(progress, null, 2));
}

async function discoverCategories(): Promise<Array<{ name: string; slug: string; url: string }>> {
  console.log('Discovering categories...');
  const html = await fetchPage(TUTORIALS_URL);
  const $ = cheerio.load(html);
  const categories: Array<{ name: string; slug: string; url: string }> = [];

  $('a[href*="/tutoriales/"]').each((_, el) => {
    const href = $(el).attr('href') || '';
    const match = href.match(/\/tutoriales\/(\d+-[\w-]+)\/?$/);
    if (match) {
      const slug = match[1];
      const name = $(el).text().trim();
      if (!categories.some((c) => c.slug === slug)) {
        categories.push({ name, slug, url: `${BASE_URL}/tutoriales/${slug}/` });
      }
    }
  });

  // Also match /tutoriales/flash/ style (no number prefix)
  $('a[href*="/tutoriales/"]').each((_, el) => {
    const href = $(el).attr('href') || '';
    const match = href.match(/\/tutoriales\/([\w-]+)\/?$/);
    if (match && !match[1].match(/^[\w-]+-c\d+l$/) && match[1] !== 'tutoriales') {
      const slug = match[1];
      const name = $(el).text().trim();
      if (!categories.some((c) => c.slug === slug)) {
        categories.push({ name, slug, url: `${BASE_URL}/tutoriales/${slug}/` });
      }
    }
  });

  console.log(`  Found ${categories.length} categories`);
  return categories;
}

async function discoverTutorials(categoryUrl: string): Promise<string[]> {
  const html = await fetchPage(categoryUrl);
  const $ = cheerio.load(html);
  const urls: string[] = [];

  $('a[href*="/tutoriales/"]').each((_, el) => {
    const href = $(el).attr('href') || '';
    const match = href.match(/\/tutoriales\/([\w-]+-c\d+l)\/?$/);
    if (match) {
      const fullUrl = `${BASE_URL}/tutoriales/${match[1]}/`;
      if (!urls.includes(fullUrl)) {
        urls.push(fullUrl);
      }
    }
  });

  return urls;
}

function parseSpanishDate(dateStr: string): string {
  const months: Record<string, string> = {
    enero: '01', febrero: '02', marzo: '03', abril: '04',
    mayo: '05', junio: '06', julio: '07', agosto: '08',
    septiembre: '09', octubre: '10', noviembre: '11', diciembre: '12'
  };
  const match = dateStr.match(/(\d+)\s+de\s+(\w+)\s+de\s+(\d{4})/i);
  if (!match) return '';
  const [, day, monthName, year] = match;
  const month = months[monthName.toLowerCase()] || '01';
  return `${year}-${month}-${day.padStart(2, '0')}`;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}

async function parseTutorial(url: string): Promise<{ meta: TutorialMeta; content: string } | null> {
  const html = await fetchWithRetry(url);
  const $ = cheerio.load(html);

  const title = $('.entry-title').first().text().trim() || $('h1').first().text().trim();
  if (!title) return null;

  const author = extractAuthor($) || 'unknown';
  const dateText = $('.post-date').text().trim();
  const dateMatch = dateText.match(/(\d+\s+de\s+\w+\s+de\s+\d{4})/i);
  const date = dateMatch ? parseSpanishDate(dateMatch[1]) : '';

  const viewsText = $('.post-views').text().trim();
  const viewsMatch = viewsText.match(/([\d.,]+)\s+visitas/);
  const views = viewsMatch ? parseInt(viewsMatch[1].replace(/[.,]/g, ''), 10) : 0;

  const categoryLink = $('.post-info a[href*="/tutoriales/"]').first();
  const category = categoryLink.text().trim() || 'general';
  const categorySlug = slugify(category);

  const urlSlug = url.match(/\/tutoriales\/([\w-]+)-c\d+l/)?.[1] || slugify(title);

  const entryContent = $('.entry-content');
  if (!entryContent.length) return null;

  // Remove unwanted elements from the content
  entryContent.find('script, .social-share, .post-meta, .ad, .ads, iframe, .promo, .curso').remove();

  // Remove trailing promo paragraphs (common pattern: "¿Sabes SQL?" etc.)
  entryContent.find('p').each((_, el) => {
    const text = $(el).text();
    if (text.includes('Curso Profesional') || text.includes('que empieza el')) {
      $(el).remove();
    }
  });

  // Convert <font face="Courier..."> to <code> for proper code formatting
  entryContent.find('font').each((_, el) => {
    const face = ($(el).attr('face') || '').toLowerCase();
    if (face.includes('courier') || face.includes('mono')) {
      $(el).replaceWith(`<code>${$(el).html()}</code>`);
    }
  });

  // Normalize <pre> blocks: convert <br> to newlines, strip syntax highlight spans
  entryContent.find('pre').each((_, el) => {
    let html = $(el).html() || '';
    html = html.replace(/<br\s*\/?>/gi, '\n');
    html = html.replace(/<span[^>]*>/gi, '');
    html = html.replace(/<\/span>/gi, '');
    $(el).html(`<code>${html}</code>`);
  });

  const contentHtml = entryContent.html() || '';
  const markdown = turndown.turndown(contentHtml);

  return {
    meta: {
      title,
      author,
      date,
      category,
      categorySlug,
      views,
      originalUrl: url,
      slug: urlSlug
    },
    content: markdown
  };
}

function saveTutorial(meta: TutorialMeta, content: string): void {
  const categoryDir = path.join(CONTENT_DIR, meta.categorySlug);
  fs.mkdirSync(categoryDir, { recursive: true });

  const frontmatter = [
    '---',
    `title: "${meta.title.replace(/"/g, '\\"')}"`,
    `author: ${authorYaml(meta.author)}`,
    `date: ${meta.date}`,
    `category: ${meta.categorySlug}`,
    `categoryName: "${meta.category}"`,
    `views: ${meta.views}`,
    `originalUrl: ${meta.originalUrl}`,
    '---',
    '',
    content
  ].join('\n');

  fs.writeFileSync(path.join(categoryDir, `${meta.slug}.md`), frontmatter);
}

async function main(): Promise<void> {
  console.log('ClabArchive Scraper');
  console.log('===================\n');

  fs.mkdirSync(CONTENT_DIR, { recursive: true });
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
  fs.mkdirSync(DATA_DIR, { recursive: true });

  const progress = loadProgress();

  // Step 1: Discover all tutorial URLs
  if (progress.discoveredUrls.length === 0) {
    const categories = await discoverCategories();
    const allUrls = new Set<string>();

    for (const cat of categories) {
      console.log(`  Scanning ${cat.name}...`);
      await sleep(DELAY_MS);
      const urls = await discoverTutorials(cat.url);
      urls.forEach((u) => allUrls.add(u));
      console.log(`    Found ${urls.length} tutorials`);
    }

    progress.discoveredUrls = [...allUrls];
    saveProgress(progress);
    console.log(`\nTotal unique tutorials: ${progress.discoveredUrls.length}\n`);

    fs.writeFileSync(path.join(DATA_DIR, 'urls.json'), JSON.stringify(progress.discoveredUrls, null, 2));
  } else {
    console.log(`Resuming with ${progress.discoveredUrls.length} URLs (${progress.completedUrls.length} already done)\n`);
  }

  // Step 2: Fetch and parse each tutorial
  const pending = progress.discoveredUrls.filter((u) => !progress.completedUrls.includes(u));
  console.log(`Fetching ${pending.length} tutorials...\n`);

  for (let i = 0; i < pending.length; i++) {
    const url = pending[i];
    const num = progress.completedUrls.length + i + 1;
    const total = progress.discoveredUrls.length;
    process.stdout.write(`[${num}/${total}] ${url.slice(BASE_URL.length)} ... `);

    try {
      const result = await parseTutorial(url);
      if (result) {
        saveTutorial(result.meta, result.content);
        progress.completedUrls.push(url);
        console.log(`✓ ${result.meta.title.slice(0, 50)}`);
      } else {
        console.log('⚠ no content found');
        progress.errors.push({ url, error: 'No content parsed' });
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.log(`✗ ${message}`);
      progress.errors.push({ url, error: message });
    }

    saveProgress(progress);
    await sleep(DELAY_MS);
  }

  console.log('\n===================');
  console.log(`Done: ${progress.completedUrls.length} scraped, ${progress.errors.length} errors`);

  if (progress.errors.length > 0) {
    fs.writeFileSync(path.join(DATA_DIR, 'errors.json'), JSON.stringify(progress.errors, null, 2));
    console.log('Errors saved to data/errors.json');
  }
}

main().catch(console.error);
