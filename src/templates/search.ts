import type { Tutorial } from '../index.js';
import { layout } from './layout.js';

const DEV = process.env.NODE_ENV !== 'production';

export function searchPage(query: string, results: Tutorial[]): string {
  if (DEV && query) {
    return serverSearchPage(query, results);
  }
  return clientSearchPage(query, results);
}

function serverSearchPage(query: string, results: Tutorial[]): string {
  const resultCards = renderCards(results);

  const content = `
    <section class="section">
      <lt-text variant="h3" tag="h1">Resultados para "${escapeHtml(query)}"</lt-text>
      <lt-text variant="body-lg" class="section-subtitle">${results.length} tutorial${results.length !== 1 ? 'es' : ''} encontrado${results.length !== 1 ? 's' : ''}</lt-text>
      ${results.length > 0 ? `
        <div class="tutorial-grid">
          ${resultCards}
        </div>
      ` : `
        <div class="empty-state">
          <lt-text variant="body">No se encontraron tutoriales para "${escapeHtml(query)}".</lt-text>
          <lt-text variant="body-sm" class="empty-state-hint">Probá con otro término o explorá por categoría.</lt-text>
          <div class="empty-state-actions">
            <lt-link href="/categorias">Ver categorías</lt-link>
          </div>
        </div>
      `}
    </section>
  `;

  return layout(`Resultados: ${query}`, content);
}

function clientSearchPage(query: string, results: Tutorial[]): string {
  const hasServerResults = query && results.length > 0;

  const content = `
    <section class="section">
      <lt-text variant="h3" tag="h1" id="search-title">${query ? `Resultados para "${escapeHtml(query)}"` : 'Buscar tutoriales'}</lt-text>
      <lt-text variant="body-lg" class="section-subtitle" id="search-count">${hasServerResults ? `${results.length} tutorial${results.length !== 1 ? 'es' : ''} encontrado${results.length !== 1 ? 's' : ''}` : ''}</lt-text>
      <div class="tutorial-grid" id="search-results">
        ${hasServerResults ? renderCards(results) : ''}
      </div>
    </section>
    <script>
      (function() {
        var index = null;
        var params = new URLSearchParams(location.search);
        var q = (params.get('q') || '').trim();
        if (!q) return;

        fetch('/static/search-index.json')
          .then(function(r) { return r.json(); })
          .then(function(data) {
            index = data;
            var lower = q.toLowerCase();
            var hits = index.filter(function(e) {
              return e.t.toLowerCase().indexOf(lower) !== -1 ||
                     e.a.toLowerCase().indexOf(lower) !== -1;
            }).slice(0, 50);

            document.getElementById('search-title').innerHTML = 'Resultados para "' + esc(q) + '"';
            document.getElementById('search-count').textContent = hits.length + ' tutorial' + (hits.length !== 1 ? 'es' : '') + ' encontrado' + (hits.length !== 1 ? 's' : '');

            var grid = document.getElementById('search-results');
            if (hits.length === 0) {
              grid.innerHTML = '<div class="empty-state"><lt-text variant="body">No se encontraron tutoriales para "' + esc(q) + '".</lt-text><lt-text variant="body-sm" class="empty-state-hint">Probá con otro término o explorá por categoría.</lt-text><div class="empty-state-actions"><lt-link href="/categorias">Ver categorías</lt-link></div></div>';
              return;
            }
            grid.innerHTML = hits.map(function(e) {
              return '<a href="/tutorial/' + e.c + '/' + e.s + '" class="tutorial-card">' +
                '<lt-surface elevation="1" appearance="outlined" class="card-surface">' +
                '<lt-text variant="subtitle" tag="h3">' + esc(e.t) + '</lt-text>' +
                '<div class="tutorial-meta">' +
                '<lt-avatar name="' + esc(e.a) + '" size="xs" color="primary"></lt-avatar>' +
                '<lt-text variant="body-sm" class="meta-text">' + esc(e.a) + '</lt-text>' +
                '<lt-badge variant="outline" size="sm">' + esc(e.cn) + '</lt-badge>' +
                '</div></lt-surface></a>';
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
    <a href="/tutorial/${t.category}/${t.slug}" class="tutorial-card">
      <lt-surface elevation="1" appearance="outlined" class="card-surface">
        <lt-text variant="subtitle" tag="h3">${t.title}</lt-text>
        <div class="tutorial-meta">
          <lt-avatar name="${t.author}" size="xs" color="primary"></lt-avatar>
          <lt-text variant="body-sm" class="meta-text">${t.author}</lt-text>
          <lt-badge variant="outline" size="sm">${t.categoryName}</lt-badge>
        </div>
      </lt-surface>
    </a>
  `).join('');
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
