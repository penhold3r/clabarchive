import { layout } from './layout.js';

export function aboutPage(tutorialCount: number, categoryCount: number): string {
	const content = `
		<article class="about">
			<lt-text variant="h1" class="about-title">Acerca de ClabArchive</lt-text>

			<div class="about-body">
				<p>
					<strong>Cristalab</strong> fue una de las comunidades más grandes de desarrollo web y diseño
					en español. Fundada a principios de los 2000, se convirtió en el punto de encuentro para miles
					de desarrolladores y diseñadores hispanohablantes que compartían conocimiento, resolvían dudas
					y publicaban tutoriales sobre todo tipo de temas: Flash, ActionScript, PHP, CSS, JavaScript,
					diseño gráfico y más.
				</p>

				<p>
					En la era de Flash, Cristalab era <em>el</em> lugar. Los tutoriales tenían ese estilo artesanal
					del internet viejo, escritos con pasión y sin importar los clicks, los ads o el revenue. Eran
					personas enseñando a otras personas, en su idioma, con su propia voz.
				</p>

				<p>
					Con el tiempo, la popularidad de YouTube, la muerte de Flash, la masificación del internet,
					y finalmente el boom de la IA, la comunidad fue perdiendo actividad. El sitio sigue en línea,
					pero los foros están prácticamente poblados de bots y spam.
				</p>

				<hr>

				<h2>¿Por qué este archivo?</h2>

				<p>
					ClabArchive existe para preservar ese conocimiento. Mucho de lo que se escribió en Cristalab
					sigue siendo valioso — no solo como referencia técnica (aunque gran parte del contenido sobre
					Flash sea histórico), sino como testimonio de una época del internet donde el aprendizaje era
					comunitario y generoso.
				</p>

				<p>
					Este archivo contiene <strong>${tutorialCount.toLocaleString('es-ES')} tutoriales</strong> organizados
					en <strong>${categoryCount} categorías</strong>, extraídos de la sección de tutoriales de Cristalab
					y convertidos a un formato legible y preservable.
				</p>

				<hr>

				<h2>Cómo funciona</h2>

				<p>
					Los tutoriales fueron extraídos de <a href="https://www.cristalab.com/tutoriales/" target="_blank" rel="noopener">cristalab.com/tutoriales</a>,
					convertidos a Markdown y servidos como páginas estáticas. Cada tutorial conserva su título,
					autor, fecha de publicación, conteo de visitas y un enlace al original.
				</p>

				<p>
					El código del proyecto es open source. Si quieres contribuir o reportar un problema, el
					repositorio está disponible en GitHub.
				</p>

				<hr>

				<p class="about-dedication">
					<em>Para todos los que aprendieron a programar en español, en un foro, copiando y pegando
					código de Flash a las 2 de la mañana.</em>
				</p>
			</div>
		</article>
	`;

	return layout('Acerca de', content, {
		description: 'ClabArchive preserva los tutoriales de Cristalab, la comunidad latinoamericana de desarrollo web y diseño.'
	});
}
