import * as fs from 'node:fs';
import * as path from 'node:path';
import matter from 'gray-matter';

export interface Tutorial {
  slug: string;
  title: string;
  author: string;
  date: string | Date;
  category: string;
  categoryName: string;
  views: number;
  originalUrl: string;
  content: string;
}

export interface Category {
  slug: string;
  name: string;
  count: number;
}

export interface SiteIndex {
  tutorials: Tutorial[];
  categories: Category[];
  byCategory: Map<string, Tutorial[]>;
  bySlug: Map<string, Tutorial>;
}

export function loadContent(contentDir: string): SiteIndex {
  const tutorialsDir = path.join(contentDir, 'tutorials');
  const tutorials: Tutorial[] = [];
  const categoryMap = new Map<string, { name: string; tutorials: Tutorial[] }>();

  if (!fs.existsSync(tutorialsDir)) {
    return { tutorials: [], categories: [], byCategory: new Map(), bySlug: new Map() };
  }

  const categoryDirs = fs.readdirSync(tutorialsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory());

  for (const dir of categoryDirs) {
    const files = fs.readdirSync(path.join(tutorialsDir, dir.name))
      .filter((f) => f.endsWith('.md'));

    for (const file of files) {
      const raw = fs.readFileSync(path.join(tutorialsDir, dir.name, file), 'utf-8');
      const { data, content } = matter(raw);

      const tutorial: Tutorial = {
        slug: file.replace(/\.md$/, ''),
        title: data.title || file.replace(/\.md$/, ''),
        author: data.author || 'unknown',
        date: data.date || '',
        category: data.category || dir.name,
        categoryName: data.categoryName || dir.name,
        views: data.views || 0,
        originalUrl: data.originalUrl || '',
        content
      };

      tutorials.push(tutorial);

      if (!categoryMap.has(tutorial.category)) {
        categoryMap.set(tutorial.category, { name: tutorial.categoryName, tutorials: [] });
      }
      categoryMap.get(tutorial.category)!.tutorials.push(tutorial);
    }
  }

  tutorials.sort((a, b) => b.views - a.views);

  const categories: Category[] = [...categoryMap.entries()]
    .map(([slug, { name, tutorials: tuts }]) => ({ slug, name, count: tuts.length }))
    .sort((a, b) => b.count - a.count);

  const byCategory = new Map<string, Tutorial[]>();
  for (const [slug, { tutorials: tuts }] of categoryMap) {
    byCategory.set(slug, tuts.sort((a, b) => b.views - a.views));
  }

  const bySlug = new Map<string, Tutorial>();
  for (const t of tutorials) {
    bySlug.set(`${t.category}/${t.slug}`, t);
  }

  return { tutorials, categories, byCategory, bySlug };
}
