---
title: "Anclas (anchors) en XHTML"
author: NEO_JP
date: 2006-02-06
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 68525
originalUrl: https://www.cristalab.com/tutoriales/anclas-anchors-en-xhtml-c153l/
---

Ya sabemos [cómo posicionar con CSS](https://www.cristalab.com/tutoriales/111/tutorial-de-posicionamiento-y-layout-en-css "Tutorial de posicionamiento y layout en CSS"), [crear menus de navegación](https://www.cristalab.com/tutoriales/130/crear-menus-de-navegacion-en-css-usando-listas "Crear menus de navegación en CSS usando listas") y [encabezados en XHTML](https://www.cristalab.com/tutoriales/124/encabezados-y-titulos-en-css-y-xhtml "Encabezados y titulos en CSS y XHTML"). Ahora explicaremos ligeramente qué es una ancla (anchor) y para qué sirven.

**Nota:** Para éste tutorial necesitas tener [previos conocimientos sobre XHTML](https://www.cristalab.com/tutoriales/96/tutorial-de-introduccion-a-xhtml).

### ¿Qué son las anclas y para qué sirven?

Las anclas (anchors) son literalmente enlaces interiores hacia una página, esto nos ayuda a manejar, organizar y acceder al contenido de una página facilmente.

### Usando `ID`s

El método es sencillo, IDs. Cada que un ID es agregado, una ancla ha sido creada, por ejemplo veamos el siguiente ejemplo.

```
<div id="encabezado"></div>
<div id="contenido">
 <h3 id="titulo">Lorem ipsum</h3>
 <p>Lorem ipsum dolor sit amet</p>
</div>
<div id="pie"></div>
```

Cada uno de estos ID mostrados son anclas: `Encabezado`, `contenido`, `titulo` y `pie`. Y estos pueden ser enlazados de la siguiente manera:

```
<a href="#titulo">Lorem ipsum</a>
```

Como se puede observar, el ID es representado por un simbolo de número (#) adelante de su nombre, de mismo modo que en CSS.

**Nota:** Cabe recalcar que las anclas son sensibles a las mayúsculas y minúsculas, case-senstive.

### Usando `name`s

Quizás algunos de ustedes deben estar confundidos y usaban anclas con el atributo name en una etiqueta <a> vacía. Como el siguiente ejemplo.

```
<a name="titulo"></a>
```

Pero este método ha sido descartado por la W3C y dejó de ser válido en el XHTML estricto, y será completamente erradicado del XHTML 2.

### Ejemplos en el _mundo real_

Como un ejemplo real podemos encontrar los indices usados en [monografías.com](http://www.monografias.com/guias/foros/), o en las [especificaciones](http://home.worldonline.es/jlgranad/xhtml/xhtml1.htm) del [W3C](http://www.w3.org/). Además existe algo conocido como [accesibilidad web](https://es.wikipedia.org/wiki/Accesibilidad_web "Accesibilidad web en la Wikipedia"), lo cual nos recomienda la creación de una lista de enlaces dentro de la página como:

*   Ir al contenido
*   Ir a la navegación
*   Ir arriba

### Enlaces externos

*   [Elementos con atributos `id` y `name`](http://home.worldonline.es/jlgranad/xhtml/xhtml1.htm#h-4.10) (inglés)
*   [Busqueda de anclas en Google](https://www.google.com/search?q=xhtml+anchors) (inglés)

[Descargar Archivo](https://www.cristalab.com/files/ejemplos/anclas/anclas.htm)