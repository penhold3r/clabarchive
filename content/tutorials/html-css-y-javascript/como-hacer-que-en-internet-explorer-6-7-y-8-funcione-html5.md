---
title: "Cómo hacer que en Internet Explorer 6, 7 y 8 funcione HTML5"
author: MmO
date: 2011-03-24
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 100827
originalUrl: https://www.cristalab.com/tutoriales/como-hacer-que-en-internet-explorer-6-7-y-8-funcione-html5-c96287l/
---

En el diseño y desarrollo de sitios web es importante mantenernos actualizados y migrar a las nuevas posibilidades que nos ofrecen los estándares web. Hoy se buscan que desarrolladores y diseñadores web apliquen ya [HTML5](https://www.cristalab.com/tags/html5/) y [CSS3](https://www.cristalab.com/tags/css3/) a sus sitios, específicamente a HTML5 que le permite una codificación más cómoda y aparentemente, una semántica ideal para la indexación de nuestro contenido en los buscadores.  
  
Sin embargo, las versiones antiguas de nuestro navegador favorito Internet Explorer no reconocen los nuevos elementos de HTML5 de forma natural.  
  
Así que, durante mi proceso de actualización a HTML5 y experimentos con CSS3, encontré esta **bella, simple y mágica solución para poder utilizar un mark-up de HTML5 en versiones anteriores a la 9 de Internet Explorer**.  

Lean la [introducción a HTML5](https://www.cristalab.com/tutoriales/introduccion-a-html5-c92171l/) de Freddie

  

## HTML5 en IE6, IE7 e IE8 en 2 minutos

  
Lo que necesitamos hacer definir estos elementos como parte del documento y la única forma de lograrlo es con JavaScript, apoyado del famoso comentario condicionado **<!--\[if lt IE 9 \]>**. Para esto, solo tenemos que colocar el siguiente código, dentro de la etiqueta _<head>_  

**Código :**

```
<!--[if lt IE 9]>
<script type="text/javascript">
   document.createElement("nav");
   document.createElement("header");
   document.createElement("footer");
   document.createElement("section");
   document.createElement("article");
   document.createElement("aside");
   document.createElement("hgroup");
</script>
<![endif]-->
```

  
  

## ¿Qué hace este código Javascript por HTML5 en IE?

  
Este script crea soporte para las etiquetas **<nav>**, **<header>**, **<footer>**, **<section>**, **<article>**, **<aside>** (Que NO es para sidebars, es para contenidos relacionados de los articles) y **<hgroup>**. Las cuales ahora podrán ser renderizadas (por IE) en el Mark-up de nuestro sitio como cualquier navegador decente.  
  
Seguimos teniendo otras limitaciones, podemos asegurar 2 cosas:  

*   Cada sección de nuestro sitio estará en su lugar para los usuarios de IE.  
    
*   Podremos beneficiarnos de las bondades SEO del Mark-up de HTML5 sin perder usuarios "**vintage**".

  
  
Disfrutenlo =)