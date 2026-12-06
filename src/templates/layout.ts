import { tokensCss } from "../theme.js";
import { livereloadScript } from "../livereload.js";

const DEV = process.env.NODE_ENV !== "production";
const BUST = DEV ? `?v=${Date.now()}` : "";

export interface LayoutOptions {
	description?: string;
	split?: string;
	titleBand?: string;
	fullBleed?: boolean;
}

export function layout(
	title: string,
	content: string,
	options?: LayoutOptions
): string {
	const desc =
		options?.description ||
		"Archivo de tutoriales de Cristalab, la comunidad latinoamericana de desarrollo web y diseño.";

	const mainContent = options?.split
		? `<div class="split-wrapper">
			<div class="split">
				<main class="reading" id="main">${content}</main>
				<aside class="context-panel"><div class="context-panel-sticky">${options.split}</div></aside>
			</div>
		</div>`
		: options?.fullBleed
			? `<main id="main">${content}</main>`
			: `<main class="page-content" id="main">${content}</main>`;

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
</head>
<body>
  <a href="#main" class="skip-link">Ir al contenido</a>

  <header class="utility-bar">
    <lt-icon-button icon="menu" label="Menú" appearance="ghost" size="sm" class="nav-toggle" id="nav-toggle-btn"></lt-icon-button>
    <lt-link href="/" class="utility-logo">ClabArchive</lt-link>
    <nav class="utility-nav" id="main-nav">
      <lt-link href="/">Inicio</lt-link>
      <lt-link href="/categorias">Categorías</lt-link>
      <lt-link href="/acerca">Acerca de</lt-link>
    </nav>
    <form action="/buscar" method="get" class="utility-search" role="search" aria-label="Buscar tutoriales">
      <lt-textfield name="q" placeholder="Buscar tutoriales…" autocomplete="off" icon-start="search" size="sm" class="utility-search-field"></lt-textfield>
    </form>
  </header>

  <lt-sidepanel id="mobile-nav" anchor="start" size="280px" backdrop-blur aria-label="Menú de navegación" class="mobile-nav">
    <nav class="mobile-nav-links">
      <lt-link href="/" class="mobile-nav-item"><lt-text variant="body">Inicio</lt-text></lt-link>
      <lt-link href="/categorias" class="mobile-nav-item"><lt-text variant="body">Categorías</lt-text></lt-link>
      <lt-link href="/acerca" class="mobile-nav-item"><lt-text variant="body">Acerca de</lt-text></lt-link>
    </nav>
    <lt-divider></lt-divider>
    <lt-text variant="caption" class="mobile-nav-footer">Archivo de Cristalab.com</lt-text>
  </lt-sidepanel>

  ${options?.titleBand || ""}
  ${mainContent}

  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <lt-text variant="label" class="footer-name">ClabArchive</lt-text>
        <lt-text variant="caption">Archivo de <a href="https://www.cristalab.com" target="_blank" rel="noopener" class="footer-link">Cristalab.com</a> — Preservando el conocimiento de la comunidad latinoamericana de desarrollo web.</lt-text>
      </div>
    </div>
  </footer>

  <script type="module" src="/static/js/latty.js${BUST}"></script>
  <script>document.getElementById('nav-toggle-btn')?.addEventListener('click', function() { document.getElementById('mobile-nav')?.toggle(); });</script>
  ${DEV ? livereloadScript : ""}
</body>
</html>`;
}

export function escapeHtml(str: string): string {
	if (str == null) return '';
	return String(str)
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");
}
