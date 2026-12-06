---
title: "Alternativa a swfobject para insertar Flash en HTML"
author: jripper
date: 2007-10-17
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 34422
originalUrl: https://www.cristalab.com/tutoriales/alternativa-a-swfobject-para-insertar-flash-en-html-c47189l/
---

Se han venido aportando soluciones al [problema que ha surgido](http://www.error500.net/micrsoft-pierde-eolas) a raíz de la ultima actualización de Explorer que pide **hacer click para activar las películas de Flash**. En Adobe nos propusieron algunas soluciones y en Cristalab se curraron un [interesante artículo sobre el problema](https://www.cristalab.com/tips/19891/solucion-a-problema-de-flash-en-internet-explorer-por-eolas) y la solución utilizando [SwfObject](https://www.cristalab.com/foros/search.php?search_keywords=SwfObject&search_terms=any&search_author=&search_forum=-1&search_time=0&search_fields=all&search_cat=-1&sort_by=0&sort_dir=DESC&show_results=topics&return_chars=200). Incluso hay una [actualización de Dreamweaver](https://www.cristalab.com/tips/22931/dreamweaver-genera-script-anti-eolas-para-flash) que corrige el problema.  
  

![](http://www.webintenta.com/wp-content/uploads/Epoca1/Archivos/Abril2006/clic.jpg)

  
  
Lo que ocurre es que nada de lo anterior solucionaba el trabajo de tener que ir cambiando de un modo prácticamente manual todos los flash de trabajos anteriores; sobre todo si la cantidad es grande. La solución la encontré en esta página y es la siguiente:  
  
Creas un fichero **iefix.js** en el que pegas el siguiente código:  

**Código :**

```
objects = document.getElementsByTagName("object" ) ;
for (var i = 0; i < objects.length; i++)
{
objects[i].outerHTML = objects[i].outerHTML;
}
```

  
  
Debajo del último "object", por ejemplo antes de la etiqueta de cierre del "body"  
insertas la siguiente linea:  
  

**Código :**

```
<script type="text/javascript" src="iefix.js"></script>
```

  
  
Espero les sirva! ![:cool:](/foros/images/smiles/icon_cool.gif)