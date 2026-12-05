---
title: "Centrar SWF en xHTML con CSS"
author: baccxus
date: 2006-05-11
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 82592
originalUrl: https://www.cristalab.com/tutoriales/centrar-swf-en-xhtml-con-css-c22868l/
---

Este pequeño tutorial es sobre "como centar una película SWF usando xHTML y CSS", lo hago debido a que existe un tutorial similar, pero hecho con tablas ([Centrado de SWF de Flash en HTML](https://www.cristalab.com/tutoriales/159/centrado-de-swf-de-flash-en-html)), así que para los que deseen aprender el correcto uso del CSS y XHTML, ahí les va:  
  
Sin importar la resolución del monitor, sistema operativo o navegador en que veamos la película, esta se ajustará a la mitad de la pantalla, como ejemplo tomaré las mismas medidas del otro tutorial, 720x420px, una imagen que cabe perfectamente en un monitor con una resolución mínima de 800x600.  
  
El documento puede estar declarado como stricto o transicional, para este ejemplo usaré Transicional:  
  

**Código :**

```
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" " http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
```

  
  
Ahora colocaremos entre las etiquetas body del documento una división y le colocaremos una clase llamada "swfcentro" y dentro de esta división colocaremos nuestra pelicula SWF (no importa el [metodo de inserción de SWF](https://www.cristalab.com/tutoriales/154/insertando-swf-de-flash-en-xhtml-valido), personalmente uso el método SATAY):  
  

**Código :**

```
<body>
<div class="swfcentro">
<object type="application/x-shockwave-flash" data="contenedor.swf?path=flash.swf" width="720" height="420">
<param name="movie" value="contenedor.swf?path=flash.swf" />
<param name="quality" value="high" />
<img src="flash.png" width="720" height="420" alt="Imagen en reemplazo de flash" />
</object>
</div>
</body>
```

  
Ahora viene el CSS:  
  
Entre las etiquetas <head></head>, colocamos lo siguiente:  
  

**Código :**

```
<style type="text/css">
<!--
.swfcentro {
position: absolute; /*Posicionamiento absoluto*/
top: 50%; /*Desde arriba, colocar al 50% de la pantalla*/
left: 50%; /*Desde la izquierda, colocar al 50% de la pantalla*/
margin-top: -210px; /*Restamos la mitad de alto del SWF para centrarlo verticalmente*/
margin-left: -360px; /*Restamos la mitad de ancho del SWF para centrarlo horizontalmente*/
}
-->
</style>
```

  
  
Guardan el documento y listo