---
title: "Insertar SWF de Flash en XHTML valido"
author: NEO_JP
date: 2006-02-06
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 209166
originalUrl: https://www.cristalab.com/tutoriales/insertar-swf-de-flash-en-xhtml-valido-c154l/
---

Los evangelistas del código abierto (open source) y estandaristas (evangelistas por lo estándar) siempre han estado en plena guerra a ciegas contra flash por muchos aspectos ya discutidos en el articulo "[Usas flash, entonces te odio](https://www.cristalab.com/blog/1531/asi-que-usas-flash-entonces-te-odio)". Pero creemos que flash puede ser muy bien usado y complementar una web basada en estándares.

Por lo tanto, este tutorial expondrá brevemente cómo introducir flash en páginas XHTML y mantener el código estándar.

**Nota:** Para éste tutorial necesitas tener [previos conocimientos sobre XHTML](https://www.cristalab.com/tutoriales/143/tutorial-basico-de-xhtml).

### ¿Por qué usarlo? Pros y Contras

**Pros:**

Nuestro código será XHTML estándar, el código pasará satisfactoriamente las pruebas de validación, el código será más chico, fácil de entener, escribir y memorizar.

**Contra:**

Aunque no todo es maravillas, Internet Explorer no crea el _streaming_ en la animación flash, pero tiene solución y hablaremos de ésto más adelante.

### Método _Twice-Cooked_

Éste es el nombre del método que usan los programas de [Macromedia](http://www.macromedia.com/) para insertar una animación flash en una página HTML.

```
<object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=7,0,19,0" width="230" height="100">
	<param name="movie" value="flash.swf" />
	<param name="quality" value="high" />
	<embed src="flash.swf" quality="high" pluginspage="http://www.macromedia.com/go/getflashplayer" type="application/x-shockwave-flash" width="230" height="100"></embed>
</object>
```

Algo complejo ¿No creen? Ahora veamos una forma más sencilla y estándar, el _método Satay_.

### Método _Satay_

```
<object type="application/x-shockwave-flash" data="flash.swf" width="230" height="100">
	<param name="movie" value="flash.swf" />
	<param name="quality" value="high" />
	<img src="flash.png" width="230" height="100" alt="Imagen en reemplazo de flash" />
</object>
```

Ahorrandonos las largas explicaciones técnicas, veran que éste código es mucho más simple, sencillo y fácil de manejar. Lo único que habrá necesidad de modificar es:

**data, movie :**

En este atributo agregaremos la URL del archivo flash (.swf).

**width, height :**

El ancho y alto del archivo flash y la imagen.

**img:**

Agregamos una imagen por si el usuario no tenga el flash player instalado.

Y eso es todo, para Firefox, Opera, Safari y el resto de navegadores con el mismo nucleo, pero **recuerden** que hay un _ligero_ problema con Internet Explorer. No hay _streaming_.

### Agregandole _streaming_

¿Qué necesitamos para que funcione correctamente y obtenga streamming nuestra animación flash? La respuesta es, un contenedor.

Para lograr esto crearemos un flash completamente vacío, excepto por el siguiente código actionscript en el primer frame.

```
_root.loadMovie(_root.path,0);
```

Y variamos un poco la ruta del XHTML

```
<object type="application/x-shockwave-flash" data="contenedor.swf?path=flash.swf" width="230" height="100">
	<param name="movie" value="contenedor.swf?path=flash.swf" />
	<param name="quality" value="high" />
	<img src="flash.png" width="230" height="100" alt="Imagen en reemplazo de flash" />
</object>
```

### Enlaces

El método Satay fue creado por [Drew McLellan](http://www.allinthehead.com/ "Ir a su sitio web [en]") y publicado por primera vez en [A List Apart](http://www.alistapart.com/ "A List Apart, para los que hacen sitios web [en]"). Para mayor información tecnica sobre este _"método"_ pueden revisar el artículo en A List Apart, [Flash Satay: Embedding Flash While Supporting Standards](http://www.alistapart.com/articles/flashsatay "Flash Satay [en]").