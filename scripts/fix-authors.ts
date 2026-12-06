import * as cheerio from 'cheerio';
import * as fs from 'node:fs';
import * as path from 'node:path';
import iconv from 'iconv-lite';
import { extractAuthor, authorYaml } from './author.js';

/**
 * One-off repair: re-fetches every tutorial whose frontmatter says `author: unknown` and patches
 * only that line. Tutorial bodies are never touched.
 */
const CONTENT_DIR = path.resolve(import.meta.dirname, '..', 'content', 'tutorials');
const DELAY_MS = 500;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function fetchPage(url: string): Promise<string> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  const charset = (res.headers.get('content-type') || '').match(/charset=([^\s;]+)/i)?.[1] || 'windows-1252';
  return charset.toLowerCase() === 'utf-8' ? buffer.toString('utf-8') : iconv.decode(buffer, charset);
}

function* markdownFiles(dir: string): Generator<string> {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* markdownFiles(full);
    else if (entry.name.endsWith('.md')) yield full;
  }
}

async function main(): Promise<void> {
  const targets = [...markdownFiles(CONTENT_DIR)].filter((f) => /^author: unknown$/m.test(fs.readFileSync(f, 'utf-8')));
  console.log(`${targets.length} tutorials with author "unknown"`);
  let fixed = 0;
  const failed: string[] = [];

  for (const [i, file] of targets.entries()) {
    const raw = fs.readFileSync(file, 'utf-8');
    const url = raw.match(/^originalUrl: (.+)$/m)?.[1];
    try {
      if (!url) throw new Error('no originalUrl');
      const author = extractAuthor(cheerio.load(await fetchPage(url)));
      if (!author) throw new Error('author not found on page');
      fs.writeFileSync(file, raw.replace(/^author: unknown$/m, `author: ${authorYaml(author)}`));
      fixed++;
      console.log(`[${i + 1}/${targets.length}] ${path.relative(CONTENT_DIR, file)} → ${author}`);
    } catch (err) {
      failed.push(`${path.relative(CONTENT_DIR, file)}: ${(err as Error).message}`);
      console.log(`[${i + 1}/${targets.length}] FAILED ${path.relative(CONTENT_DIR, file)}: ${(err as Error).message}`);
    }
    await sleep(DELAY_MS);
  }
  console.log(`\nFixed ${fixed}, failed ${failed.length}`);
  failed.forEach((f) => console.log('  ' + f));
}

main();
