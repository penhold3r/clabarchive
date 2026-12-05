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
  <style id="lt-tokens">${tokensCss}</style>
  <link rel="stylesheet" href="/static/css/style.css${BUST}">
  <link rel="stylesheet" href="/static/css/hljs.css${BUST}">
  <script>
    const saved = localStorage.getItem('lt-theme');
    if (saved) document.documentElement.setAttribute('data-theme', saved);
  </script>
</head>
<body>
  <lt-header>
    <a href="/" slot="logo" class="site-title">
      <lt-text variant="h5" tag="span">ClabArchive</lt-text>
    </a>
    <lt-nav slot="content" orientation="horizontal">
      <lt-nav-item href="/" label="Inicio"></lt-nav-item>
      <lt-nav-item href="/categorias" label="Categorías"></lt-nav-item>
      <lt-nav-item href="/acerca" label="Acerca de"></lt-nav-item>
    </lt-nav>
    <form action="/buscar" method="get" slot="after" class="search-form">
      <lt-textfield placeholder="Buscar..." name="q" size="sm"></lt-textfield>
    </form>
  </lt-header>

  <main class="main-content">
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
