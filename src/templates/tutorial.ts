import { Marked, type Tokens } from 'marked';
import { markedHighlight } from 'marked-highlight';
import hljs from 'highlight.js';
import type { Tutorial } from '../index.js';
import { layout, escapeHtml } from './layout.js';

interface TocEntry {
	id: string;
	text: string;
	depth: number;
}

const headingVariant: Record<number, string> = {
	1: 'h3', 2: 'h4', 3: 'h5', 4: 'h6', 5: 'h6', 6: 'h6'
};

let tocEntries: TocEntry[] = [];

function slugify(text: string): string {
	return text
		.toLowerCase()
		.replace(/<[^>]+>/g, '')
		.replace(/[^\w\s-]/g, '')
		.replace(/\s+/g, '-')
		.replace(/-+/g, '-')
		.trim();
}

/* eslint-disable @typescript-eslint/no-explicit-any */
const renderer = {
	heading(this: any, { tokens, depth }: Tokens.Heading): string {
		const text = this.parser.parseInline(tokens);
		const variant = headingVariant[depth] || 'h6';
		const id = slugify(text);
		const plainText = text.replace(/<[^>]+>/g, '').trim();
		if (depth <= 3 && plainText) {
			tocEntries.push({ id, text: plainText, depth });
		}
		return `<lt-text variant="${variant}" as="h${depth}" id="${id}" class="tutorial-heading">${text}</lt-text>\n`;
	},
	paragraph(this: any, { tokens }: Tokens.Paragraph): string {
		const text = this.parser.parseInline(tokens);
		return `<lt-text variant="body" as="p" class="tutorial-p">${text}</lt-text>\n`;
	},
	link(this: any, { href, tokens }: Tokens.Link): string {
		const text = this.parser.parseInline(tokens);
		const resolvedHref = href.startsWith('/') ? `https://www.cristalab.com${href}` : href;
		return `<a href="${resolvedHref}" target="_blank" rel="noopener" class="tutorial-link">${text}</a>`;
	},
	image({ href, text }: Tokens.Image): string {
		const src = href.startsWith('/') ? `https://www.cristalab.com${href}` : href;
		return `<img src="${src}" alt="${text || ''}" loading="lazy">`;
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

export interface TutorialContext {
	related: Tutorial[];
	authorCount: number;
	totalTutorials: number;
}

export function tutorialPage(tutorial: Tutorial, ctx?: TutorialContext): string {
	tocEntries = [];
	const htmlContent = wrapBareCode(marked.parse(tutorial.content) as string);
	const toc = [...tocEntries];

	const formattedDate = tutorial.date ? formatDate(tutorial.date) : '';
	const formattedViews = tutorial.views.toLocaleString('es-ES');

	const titleBand = `
	<div class="title-band">
		<div class="title-band-inner">
			<lt-link href="/categoria/${tutorial.category}" class="title-band-cat"><lt-text variant="overline">${escapeHtml(tutorial.categoryName)}</lt-text></lt-link>
			<lt-text variant="display-lg" as="h1" class="title-band-title">${escapeHtml(tutorial.title)}</lt-text>
			<div class="title-band-meta">
				<span class="meta-item"><lt-icon name="user" size="inherit"></lt-icon><lt-text variant="body-sm" class="meta-author">${escapeHtml(tutorial.author)}</lt-text></span>
				${formattedDate ? `<span class="meta-item"><lt-icon name="calendar" size="inherit"></lt-icon><lt-text variant="body-sm">${formattedDate}</lt-text></span>` : ''}
				<span class="meta-item meta-item-views"><lt-icon name="eye-open" size="inherit"></lt-icon><lt-text variant="body-sm" class="meta-views">${formattedViews} vistas</lt-text></span>
				${tutorial.originalUrl ? `<a href="${escapeHtml(tutorial.originalUrl)}" target="_blank" rel="noopener" class="meta-original"><lt-text variant="overline">Ver original</lt-text><lt-icon name="external" size="inherit"></lt-icon></a>` : ''}
			</div>
		</div>
	</div>`;

	const tocHtml = toc.length > 0 ? `
		<div class="ctx-section">
			<lt-text variant="overline" class="ctx-label">En este tutorial</lt-text>
			<ol class="ctx-toc">
				${toc.map((entry, i) => `<li${i === 0 ? ' class="active"' : ''}><lt-link href="#${entry.id}">${escapeHtml(entry.text)}</lt-link></li>`).join('')}
			</ol>
		</div>` : '';

	const authorHtml = `
		<div class="ctx-section">
			<lt-text variant="overline" class="ctx-label">Autor</lt-text>
<div class="ctx-author">
				<lt-avatar shape="square" size="sm" class="ctx-author-avatar">${escapeHtml(String(tutorial.author || '??').substring(0, 2).toUpperCase())}</lt-avatar>
				<div class="ctx-author-text">
					<lt-text variant="body" class="ctx-author-name">${escapeHtml(tutorial.author)}</lt-text>
					${ctx ? `<lt-text variant="caption" class="ctx-author-count">${ctx.authorCount} tutorial${ctx.authorCount !== 1 ? 'es' : ''} en el archivo</lt-text>` : ''}
				</div>
			</div>
		</div>`;

	const relatedHtml = ctx && ctx.related.length > 0 ? `
		<div class="ctx-section">
			<lt-text variant="overline" class="ctx-label">Relacionados</lt-text>
			<ul class="ctx-related">
				${ctx.related.map(r => `<li><lt-link href="/tutorial/${r.category}/${r.slug}">${escapeHtml(r.title)}<lt-text variant="caption" class="ctx-related-views">${r.views.toLocaleString('es-ES')} vistas</lt-text></lt-link></li>`).join('')}
			</ul>
		</div>` : '';

	const backLink = `
		<div class="ctx-section ctx-back">
			<lt-button href="/categoria/${tutorial.category}" appearance="ghost" variant="primary" size="sm" icon-start="arrow-left">${escapeHtml(tutorial.categoryName)}</lt-button>
		</div>`;

	const contextPanel = `${tocHtml}${authorHtml}${relatedHtml}${backLink}`;

	const body = `
		<div class="tutorial-body">
			${htmlContent}
		</div>
	`;

	return layout(tutorial.title, body, {
		description: `Tutorial de ${tutorial.categoryName}: ${tutorial.title} por ${tutorial.author}.`,
		titleBand,
		split: contextPanel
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
