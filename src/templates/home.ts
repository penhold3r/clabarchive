import type { Category, Tutorial } from '../index.js';
import { layout, escapeHtml } from './layout.js';

export function homePage(categories: Category[], featured: Tutorial[], byCategory?: Map<string, Tutorial[]>): string {
	const totalTutorials = featured.length.toLocaleString('es-ES');

	const categoryBands = categories.map((cat, i) => {
		const topTutorials = byCategory?.get(cat.slug)?.slice(0, 5) ?? [];
		const num = String(i + 1).padStart(2, '0');

		const tutorialLinks = topTutorials.map((t) =>
			`<lt-link href="/tutorial/${t.category}/${t.slug}" class="band-tut">${escapeHtml(t.title)}</lt-link>`
		).join('');

		return `
		<a href="/categoria/${cat.slug}" class="cat-band">
			<lt-text variant="label" class="band-num">${num}</lt-text>
			<lt-text variant="h3" class="band-name">${escapeHtml(cat.name)}</lt-text>
			<lt-text variant="h4" class="band-count">${cat.count}</lt-text>
			<div class="band-tutorials">${tutorialLinks}</div>
		</a>`;
	}).join('');

	const topList = featured.slice(0, 20).map((t, i) => `
		<a href="/tutorial/${t.category}/${t.slug}" class="rank-item">
			<lt-text variant="label" class="rank-pos">${String(i + 1).padStart(2, '0')}</lt-text>
			<lt-text variant="body" class="rank-title">${escapeHtml(t.title)}</lt-text>
			<lt-text variant="caption" class="rank-author">${escapeHtml(String(t.author || ''))}</lt-text>
			<lt-text variant="caption" class="rank-views">${t.views.toLocaleString('es-ES')}</lt-text>
		</a>
	`).join('');

	const content = `
		<section class="archive-hero">
			<div class="archive-hero-inner">
				<lt-text variant="display-2xl" class="archive-count">${totalTutorials}</lt-text>
				<lt-text variant="display-2xl" as="h1" class="archive-title">ClabArchive</lt-text>
				<lt-text variant="lead" as="p" class="archive-sub">Tutoriales de <a href="https://www.cristalab.com" target="_blank" rel="noopener" class="archive-link">Cristalab</a>, preservando el conocimiento de la comunidad latinoamericana de desarrollo web y diseño.</lt-text>
			</div>
		</section>

		<section class="cat-index">
			<div class="cat-index-inner">
				${categoryBands}
			</div>
		</section>

		<section class="rank-section">
			<div class="rank-section-inner">
				<lt-text variant="overline" as="h2" class="rank-heading">Los más leídos</lt-text>
				<div class="rank-list">
					${topList}
				</div>
			</div>
		</section>
	`;

	return layout('Inicio', content, { fullBleed: true });
}
