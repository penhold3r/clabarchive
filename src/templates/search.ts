import type { Tutorial } from '../index.js';
import { layout } from './layout.js';

export function searchPage(query: string, results: Tutorial[]): string {
  const resultCards = results.map((t) => `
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

  const content = `
    <section class="section">
      <lt-text variant="h3" tag="h1">Buscar: "${escapeHtml(query)}"</lt-text>
      <lt-text variant="body-lg" class="section-subtitle">${results.length} resultado${results.length !== 1 ? 's' : ''}</lt-text>
      ${results.length > 0 ? `
        <div class="tutorial-grid">
          ${resultCards}
        </div>
      ` : `
        <lt-text variant="body" class="empty-state">No se encontraron tutoriales para "${escapeHtml(query)}".</lt-text>
      `}
    </section>
  `;

  return layout(`Buscar: ${query}`, content);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
