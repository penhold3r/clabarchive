---
title: "Cargar HTML externo con jQuery"
author: ryuz
date: 2007-07-13
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 211890
originalUrl: https://www.cristalab.com/tutoriales/cargar-html-externo-con-jquery-c42442l/
---

Todos/as hemos leído el [Tutorial de AJAX](https://www.cristalab.com/tutoriales/162/tutorial-de-ajax). Siempre tuve ganas de poder usar el ejemplo en un proyecto, pero nunca lo he intentado usar por ser intrusivo. Pero el otro día leyendo la documentación de [jQuery](https://www.cristalab.com/tutoriales/214/tutorial-de-jquery) me encontré con una cosa.  
  
En este [tip](https://www.cristalab.com/tips/) os voy a mostrar qué fácil es cargar documentos externos HTML con jQuery de forma no intrusiva.  
  
Empezaremos creando una página HTML con un menú de navegación. Una lista normal a la que pondremos como identificador: "nav"

**Código :**

```
<ul id="nav">
   <li><a href="uno.htm">Enlace Uno</a></li>
   <li><a href="dos.htm">Enlace Dos</a></li>
   <li><a href="link.htm">Otro link</a></li>
   <li><a href="1337.htm">1337</a></li>
   <li><a href="creacionismo.htm">iDIotas</a></li>
</ul>
```

  
Y un contenedor donde cargaremos el HTML externo en este caso un div con id show:

**Código :**

```
<div id="show"></div>
```

  
Pero este código HTML es suficiente para que funcione, hace falta jQuery. Lo primero que hacemos es bajarnos la última versión de [aquí](http://code.jquery.com/jquery-latest.pack.js) (comprimido) y lo colocamos en nuestra página entre las etiquetas head así:

**Código :**

```
<script type="text/javascript" src="http://code.jquery.com/jquery-latest.pack.js"></script>
```

  
Falta colocar el script que hará funcione, entre etiquetas <script> que es este:

**Código :**

```
<script type="text/javascript">
$(document).ready(function(){
   $("#nav a").each(function(){
      var href = $(this).attr("href");
      $(this).attr({ href: "#"});
      $(this).click(function(){
         $("#show").load(href);
      });
   });
});
</script>
```

  
La "magia" del código está en **$("#show").load(href);**. Funciona parecido al include() de PHP. Primero seleccionamos el lugar donde se cargará el contenido y luego el contenido a cargar. ([Aquí la documentación de jQuery](http://docs.jquery.com/Ajax#load.28_url.2C_params.2C_callback_.29)). En nuestro caso, al hacer click en los elementos a que estén incluidos en #nav, #show se cargará las páginas a las que enlazan éstas.  
  
[Aquí el ejemplo funcionando.](http://ryuz.freehostia.com/JqueryExperiment/experiment.html)