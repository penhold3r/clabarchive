import { tokensCss } from "../theme.js";
import { livereloadScript } from "../livereload.js";

const DEV = process.env.NODE_ENV !== "production";
const BUST = DEV ? `?v=${Date.now()}` : "";

export function layout(
	title: string,
	content: string,
	options?: { description?: string }
): string {
	const desc =
		options?.description ||
		"Archivo de tutoriales de Cristalab, la comunidad latinoamericana de desarrollo web y diseño.";

	return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} — ClabArchive</title>
  <meta name="description" content="${escapeHtml(desc)}">
  <meta property="og:title" content="${escapeHtml(title)} — ClabArchive">
  <meta property="og:description" content="${escapeHtml(desc)}">
  <meta name="theme-color" content="#1A5169">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='6' fill='%231A5169'/><text x='16' y='22' font-family='system-ui,sans-serif' font-size='18' font-weight='700' fill='white' text-anchor='middle'>CA</text></svg>">
  <style id="lt-tokens">${tokensCss}</style>
  <link rel="stylesheet" href="/static/css/style.css${BUST}">
  <link rel="stylesheet" href="/static/css/hljs.css${BUST}">
  <script>
    const saved = localStorage.getItem('lt-theme');
    if (saved) document.documentElement.setAttribute('data-theme', saved);
  </script>
</head>
<body>
  <a href="#main" class="skip-link">Ir al contenido</a>
  <lt-header>
    <a href="/" slot="logo" class="site-title">
      <lt-text variant="h5" tag="span">ClabArchive</lt-text>
    </a>
    <lt-nav slot="content" orientation="horizontal" id="main-nav">
      <lt-nav-item href="/" label="Inicio"></lt-nav-item>
      <lt-nav-item href="/categorias" label="Categorías"></lt-nav-item>
      <lt-nav-item href="/acerca" label="Acerca de"></lt-nav-item>
    </lt-nav>
    <button slot="content" class="nav-toggle" aria-label="Menú" aria-expanded="false" onclick="const n=document.getElementById('main-nav');const open=n.classList.toggle('nav-open');this.setAttribute('aria-expanded',open)">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
    </button>
    <form action="/buscar" method="get" slot="after" class="search-form" role="search" aria-label="Buscar tutoriales">
      <lt-textfield placeholder="Buscar tutoriales..." name="q" size="sm"></lt-textfield>
    </form>
  </lt-header>

  <main class="main-content" id="main">
    ${content}
  </main>

  <footer class="site-footer">
    <lt-text variant="body-sm" class="footer-text">
      Archivo de <a href="https://www.cristalab.com" target="_blank" rel="noopener">Cristalab.com</a>
      — Preservando el conocimiento de la comunidad latinoamericana de desarrollo web.
    </lt-text>
  </footer>

  <script type="module" src="/static/js/latty.js${BUST}"></script>
  ${DEV ? livereloadScript : ""}
</body>
</html>`;
}

function escapeHtml(str: string): string {
	return str
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");
}
