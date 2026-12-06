import type { CheerioAPI } from 'cheerio';

/**
 * Reads the tutorial author from a Cristalab tutorial page.
 * Authors with a profile are a link (`.post-author .autor`); authors without one are plain
 * text ("Por <name>") inside `.post-author`. Returns '' when neither is present.
 */
export function extractAuthor($: CheerioAPI): string {
  const linked = $('.post-author .autor').first().text().trim();
  if (linked) return linked;
  return $('.post-author').first().text().replace(/\s+/g, ' ').trim().replace(/^Por\s+/i, '').trim();
}

/** Serialises an author for the frontmatter, quoting only when YAML would misread it. */
export function authorYaml(author: string): string {
  return /^[\w .\-áéíóúüñÁÉÍÓÚÜÑ]+$/.test(author) && !/^\d+$/.test(author)
    ? author
    : JSON.stringify(author);
}
