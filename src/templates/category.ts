import type { Category, Tutorial } from '../index.js';
import { layout, escapeHtml } from './layout.js';

const PAGE_SIZE = 30;

export function categoryPage(category: Category, tutorials: Tutorial[], page = 1): string {
	const totalPages = Math.ceil(tutorials.length / PAGE_SIZE);
	const start = (page - 1) * PAGE_SIZE;
	const pageTutorials = tutorials.slice(start, start + PAGE_SIZE);

	const rows = pageTutorials.map((t, i) => {
		const num = String(start + i + 1).padStart(3, '0');
		const views = t.views.toLocaleString('es-ES');
		return `
		<a href="/tutorial/${t.category}/${t.slug}" class="idx-row">
			<lt-text variant="caption" class="idx-num">${num}</lt-text>
			<lt-text variant="body" class="idx-title">${escapeHtml(t.title)}</lt-text>
			<lt-text variant="caption" class="idx-author">${escapeHtml(String(t.author || ''))}</lt-text>
			<lt-text variant="caption" class="idx-views">${views}</lt-text>
		</a>`;
	}).join('');

	const pagination = totalPages > 1 ? `
		<div class="pagination">
			<lt-text variant="caption" class="page-info">Página ${page} de ${totalPages}</lt-text>
			<lt-pagination data-base="/categoria/${category.slug}" page="${page}" total-pages="${totalPages}" size="sm"></lt-pagination>
		</div>
		<script>
			(function () {
				var labels = { navigation: 'Páginas', firstPage: 'Primera página', previousPage: 'Página anterior', nextPage: 'Página siguiente', lastPage: 'Última página', page: function (n) { return 'Página ' + n; } };
				document.querySelectorAll('lt-pagination[data-base]').forEach(function (el) {
					el.labels = labels;
					el.addEventListener('change', function (e) {
						var n = e.detail.page;
						location.href = el.getAttribute('data-base') + (n > 1 ? '/p/' + n : '');
					});
				});
			})();
		</script>
	` : '';

	const content = `
		<section class="cat-hero">
			<div class="cat-hero-inner">
				<lt-text variant="display-2xl" class="cat-hero-count">${category.count}</lt-text>
				<lt-text variant="display-xl" as="h1" class="cat-hero-name">${escapeHtml(category.name)}</lt-text>
				<lt-text variant="body-sm" class="cat-hero-label">tutoriales en el archivo</lt-text>
			</div>
		</section>

		<section class="idx-section">
			<div class="idx-section-inner">
				<div class="idx-head">
					<lt-text variant="overline">#</lt-text>
					<lt-text variant="overline">Tutorial</lt-text>
					<lt-text variant="overline">Autor</lt-text>
					<lt-text variant="overline" class="idx-head-views">Vistas</lt-text>
				</div>
				<div class="idx-list">
					${rows}
				</div>
				${pagination}
			</div>
		</section>
	`;

	return layout(category.name, content, {
		description: `${category.count} tutoriales de ${category.name} en ClabArchive.`,
		fullBleed: true
	});
}

export function categoriesPage(categories: Category[], byCategory?: Map<string, Tutorial[]>): string {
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

	const totalCount = categories.reduce((acc, c) => acc + c.count, 0);

	const content = `
		<section class="cat-hero">
			<div class="cat-hero-inner">
				<lt-text variant="display-2xl" class="cat-hero-count">${categories.length}</lt-text>
				<lt-text variant="display-xl" as="h1" class="cat-hero-name">Categorías</lt-text>
				<lt-text variant="body-sm" class="cat-hero-label">${totalCount.toLocaleString('es-ES')} tutoriales en total</lt-text>
			</div>
		</section>

		<section class="cat-index">
			<div class="cat-index-inner">
				${categoryBands}
			</div>
		</section>
	`;

	return layout('Categorías', content, { fullBleed: true });
}
