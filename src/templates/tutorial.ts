import { Marked, type Tokens } from 'marked';
import { markedHighlight } from 'marked-highlight';
import hljs from 'highlight.js';
import type { Tutorial } from '../index.js';
import { layout } from './layout.js';

const headingVariant: Record<number, string> = {
  1: 'h3', 2: 'h4', 3: 'h5', 4: 'h6', 5: 'h6', 6: 'h6'
};

const renderer = {
  heading({ tokens, depth }: Tokens.Heading): string {
    const text = this.parser.parseInline(tokens);
    const tag = `h${depth}` as const;
    const variant = headingVariant[depth] || 'h6';
    return `<lt-text variant="${variant}" tag="${tag}">${text}</lt-text>\n`;
  },
  paragraph({ tokens }: Tokens.Paragraph): string {
    const text = this.parser.parseInline(tokens);
    const plain = text.replace(/<[^>]+>/g, '').trim();
    if (/^c[óo]digo\s*:?$/i.test(plain)) {
      return `<p class="code-label">${plain}</p>\n`;
    }
    return `<p>${text}</p>\n`;
  },
  link({ href, tokens }: Tokens.Link): string {
    const text = this.parser.parseInline(tokens);
    const resolvedHref = href.startsWith('/') ? `https://www.cristalab.com${href}` : href;
    const isExternal = !resolvedHref.startsWith('/tutorial/') && !resolvedHref.startsWith('/categoria/');
    if (isExternal) {
      return `<lt-link href="${resolvedHref}" target="_blank" rel="noopener">${text}</lt-link>`;
    }
    return `<lt-link href="${resolvedHref}">${text}</lt-link>`;
  },
  image({ href, text }: Tokens.Image): string {
    const src = href.startsWith('/') ? `https://www.cristalab.com${href}` : href;
    return `<lt-image src="${src}" alt="${text || ''}" loading="lazy"></lt-image>`;
  }
};

const marked = new Marked(
  { renderer },
  markedHighlight({
    langPrefix: 'hljs language-',
    highlight(code, lang) {
      if (lang && hljs.getLanguage(lang)) {
        return hljs.highlight(code, { language: lang }).value;
      }
      return hljs.highlightAuto(code).value;
    }
  })
);

function wrapBareCode(html: string): string {
  return html.replace(/<p><code>([\s\S]*?)<\/code><\/p>/g, '<pre><code>$1</code></pre>');
}

export function tutorialPage(tutorial: Tutorial): string {
  const htmlContent = wrapBareCode(marked.parse(tutorial.content) as string);
  const formattedDate = tutorial.date ? formatDate(tutorial.date) : '';
  const formattedViews = tutorial.views.toLocaleString('es-ES');

  const content = `
    <article class="tutorial">
      <header class="tutorial-header">
        <lt-text variant="h2" tag="h1">${tutorial.title}</lt-text>
        <div class="tutorial-meta">
          <lt-avatar name="${tutorial.author}" size="sm" color="primary"></lt-avatar>
          <lt-text variant="body-sm" class="meta-text">por ${tutorial.author}</lt-text>
          <lt-badge variant="primary">${tutorial.categoryName}</lt-badge>
          ${formattedDate ? `<lt-text variant="body-sm" class="meta-text">${formattedDate}</lt-text>` : ''}
          <lt-text variant="body-sm" class="meta-text">${formattedViews} visitas</lt-text>
        </div>
      </header>

      <lt-divider></lt-divider>

      <div class="tutorial-body">
        ${htmlContent}
      </div>

      <lt-divider></lt-divider>

      <footer class="tutorial-footer">
        <lt-link href="/categoria/${tutorial.category}">
          Volver a ${tutorial.categoryName}
        </lt-link>
        <lt-link href="${tutorial.originalUrl}" target="_blank" rel="noopener">
          Ver original en Cristalab
        </lt-link>
      </footer>
    </article>
  `;

  return layout(tutorial.title, content, {
    description: `Tutorial de ${tutorial.categoryName}: ${tutorial.title} por ${tutorial.author}.`
  });
}

function formatDate(dateInput: string | Date): string {
  const months = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
  ];
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (isNaN(d.getTime())) return '';
  return `${d.getUTCDate()} de ${months[d.getUTCMonth()]} de ${d.getUTCFullYear()}`;
}
