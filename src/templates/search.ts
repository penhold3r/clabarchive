import type { Tutorial } from '../index.js';
import { layout, escapeHtml } from './layout.js';

const DEV = process.env.NODE_ENV !== 'production';

export function searchPage(query: string, results: Tutorial[]): string {
	if (DEV && query) {
		return serverSearchPage(query, results);
	}
	return clientSearchPage(query, results);
}

function serverSearchPage(query: string, results: Tutorial[]): string {
	const content = `
		<section class="category-header">
			<lt-text variant="h1" class="category-title">Resultados para "${escapeHtml(query)}"</lt-text>
			<lt-text variant="body-sm" class="category-count">${results.length} tutorial${results.length !== 1 ? 'es' : ''}</lt-text>
		</section>
		${results.length > 0 ? `<div class="tut-grid">${renderCards(results)}</div>` : emptyState(query)}
	`;
	return layout(`Resultados: ${query}`, content);
}

function clientSearchPage(query: string, results: Tutorial[]): string {
	const hasServerResults = query && results.length > 0;

	const content = `
		<section class="category-header">
			<lt-text variant="h1" class="category-title" id="search-title">${query ? `Resultados para "${escapeHtml(query)}"` : 'Buscar tutoriales'}</lt-text>
			<lt-text variant="body-sm" class="category-count" id="search-count">${hasServerResults ? `${results.length} tutorial${results.length !== 1 ? 'es' : ''}` : ''}</lt-text>
		</section>
		<div class="tut-grid" id="search-results">
			${hasServerResults ? renderCards(results) : ''}
		</div>
		<script>
			(function() {
				var params = new URLSearchParams(location.search);
				var q = (params.get('q') || '').trim();
				if (!q) return;

				fetch('/static/search-index.json')
					.then(function(r) { return r.json(); })
					.then(function(data) {
						var lower = q.toLowerCase();
						var hits = data.filter(function(e) {
							return e.t.toLowerCase().indexOf(lower) !== -1 ||
								e.a.toLowerCase().indexOf(lower) !== -1;
						}).slice(0, 50);

						document.getElementById('search-title').textContent = 'Resultados para "' + q + '"';
						document.getElementById('search-count').textContent = hits.length + ' tutorial' + (hits.length !== 1 ? 'es' : '');

						var grid = document.getElementById('search-results');
						if (hits.length === 0) {
							grid.innerHTML = '<div class="empty-state"><p>No se encontraron tutoriales para "' + esc(q) + '".</p><p class="empty-hint">Probá con otro término o <a href="/categorias">explorá por categoría</a>.</p></div>';
							return;
						}
						grid.innerHTML = hits.map(function(e) {
							return '<lt-surface appearance="outlined" class="tut-card">' +
								'<a href="/tutorial/' + e.c + '/' + e.s + '" class="tut-card-link">' +
								'<lt-text variant="h4">' + esc(e.t) + '</lt-text>' +
								'<div class="tut-card-meta">' +
								'<lt-text variant="caption" class="tut-card-author">' + esc(e.a) + '</lt-text>' +
								'<lt-chip variant="primary" appearance="outlined" class="tut-card-cat">' + esc(e.cn) + '</lt-chip>' +
								'</div></a></lt-surface>';
						}).join('');
					});

				function esc(s) {
					var d = document.createElement('div');
					d.textContent = s;
					return d.innerHTML;
				}
			})();
		</script>
	`;

	return layout(query ? `Resultados: ${query}` : 'Buscar', content);
}

function renderCards(results: Tutorial[]): string {
	return results.map((t) => `
		<lt-surface appearance="outlined" class="tut-card">
			<a href="/tutorial/${t.category}/${t.slug}" class="tut-card-link">
				<lt-text variant="h4">${escapeHtml(t.title)}</lt-text>
				<div class="tut-card-meta">
					<lt-text variant="caption" class="tut-card-author">${escapeHtml(t.author)}</lt-text>
					<lt-chip variant="primary" appearance="outlined" class="tut-card-cat">${escapeHtml(t.categoryName)}</lt-chip>
				</div>
			</a>
		</lt-surface>
	`).join('');
}

function emptyState(query: string): string {
	return `
		<div class="empty-state">
			<p>No se encontraron tutoriales para "${escapeHtml(query)}".</p>
			<p class="empty-hint">Probá con otro término o <a href="/categorias">explorá por categoría</a>.</p>
		</div>
	`;
}
