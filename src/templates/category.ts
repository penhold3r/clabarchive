import type { Category, Tutorial } from '../index.js';
import { layout } from './layout.js';

const PAGE_SIZE = 30;

export function categoryPage(category: Category, tutorials: Tutorial[], page = 1): string {
  const totalPages = Math.ceil(tutorials.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const pageTutorials = tutorials.slice(start, start + PAGE_SIZE);

  const tutorialCards = pageTutorials.map((t) => `
    <a href="/tutorial/${t.category}/${t.slug}" class="tutorial-card">
      <lt-surface elevation="1" appearance="outlined" class="card-surface">
        <lt-text variant="subtitle" tag="h3">${t.title}</lt-text>
        <div class="tutorial-meta">
          <lt-avatar name="${t.author}" size="xs" color="primary"></lt-avatar>
          <span class="meta-text">${t.author}</span>
          <span class="meta-text">${formatViews(t.views)} visitas</span>
        </div>
      </lt-surface>
    </a>
  `).join('');

  const pagination = totalPages > 1 ? `
    <lt-pagination page="${page}" total-pages="${totalPages}" class="category-pagination"></lt-pagination>
    <script>
      document.querySelector('.category-pagination')?.addEventListener('change', (e) => {
        const p = e.detail.page;
        location.href = p === 1 ? '/categoria/${category.slug}' : '/categoria/${category.slug}/p/' + p;
      });
    </script>
  ` : '';

  const content = `
    <section class="section">
      <lt-text variant="h3" tag="h1">${category.name}</lt-text>
      <lt-text variant="body-lg" class="section-subtitle">${category.count} tutoriales</lt-text>
      <div class="tutorial-grid">
        ${tutorialCards}
      </div>
      ${pagination}
    </section>
  `;

  return layout(category.name, content, {
    description: `${category.count} tutoriales de ${category.name} en ClabArchive.`
  });
}

export function categoriesPage(categories: Category[]): string {
  const cards = categories.map((cat) => `
    <a href="/categoria/${cat.slug}" class="category-card">
      <lt-surface elevation="1" appearance="outlined" class="card-surface">
        <lt-text variant="h6" tag="h3">${cat.name}</lt-text>
        <lt-badge variant="secondary">${cat.count} tutoriales</lt-badge>
      </lt-surface>
    </a>
  `).join('');

  const content = `
    <section class="section">
      <lt-text variant="h3" tag="h1">Categorías</lt-text>
      <div class="category-grid">
        ${cards}
      </div>
    </section>
  `;

  return layout('Categorías', content);
}

function formatViews(n: number): string {
  return n.toLocaleString('es-ES');
}
