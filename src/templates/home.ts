import type { Category, Tutorial } from '../index.js';
import { layout } from './layout.js';

export function homePage(categories: Category[], featured: Tutorial[], byCategory?: Map<string, Tutorial[]>): string {
  const categoryCards = categories.map((cat) => {
    const topTutorials = byCategory?.get(cat.slug)?.slice(0, 2) ?? [];
    const previews = topTutorials.length > 0 ? `
      <ul class="category-preview">
        ${topTutorials.map((t) => `<li>${t.title}</li>`).join('')}
      </ul>
    ` : '';

    return `
      <a href="/categoria/${cat.slug}" class="category-card">
        <lt-surface elevation="1" appearance="outlined" class="card-surface">
          <lt-text variant="h6" tag="h3">${cat.name}</lt-text>
          ${previews}
          <lt-badge variant="secondary">${cat.count} tutoriales</lt-badge>
        </lt-surface>
      </a>
    `;
  }).join('');

  const featuredCards = featured.slice(0, 12).map((t) => `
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

  const totalTutorials = featured.length.toLocaleString('es-ES');

  const content = `
    <section class="hero">
      <lt-text variant="display-sm" tag="h1">ClabArchive</lt-text>
      <lt-text variant="body-lg" class="hero-subtitle">
        ${totalTutorials} tutoriales de Cristalab, preservando el conocimiento
        de la comunidad latinoamericana de desarrollo web y diseño.
      </lt-text>
    </section>

    <section class="section section--categories">
      <lt-text variant="h4" tag="h2">Categorías</lt-text>
      <div class="category-grid">
        ${categoryCards}
      </div>
    </section>

    <section class="section section--featured">
      <lt-text variant="h4" tag="h2">Más leídos</lt-text>
      <div class="tutorial-grid">
        ${featuredCards}
      </div>
    </section>
  `;

  return layout('Inicio', content);
}
