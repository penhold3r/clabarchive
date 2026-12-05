---
title: "Alternativa a \"margin-top\" en CSS"
author: unknown
date: 2012-10-19
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 49095
originalUrl: https://www.cristalab.com/tutoriales/alternativa-a-margin-top-en-css-c108326l/
---

A veces cuando [posicionamos un elemento con CSS](https://www.cristalab.com/tags/css/), pasa que al querer bajar un título o un párrafo estando insertado en la primera línea de su contenedor, se baja o se corta el contenedor, dejando un espacio no deseado.  
  
En el ejemplo insertaré en el HTML un un header y dentro un título.  
  

**Código :**

```
<body>
  <header>
    <h1>Título que quiero mover</h1>
  </header>
</body>
```

  
  
Si separo el **h1** de su límite superior:  
  

**Código :**

```
*{margin: 0;}
body{background: #BBB;}
header{background: #000;}
h1{margin-top: 40px;}
```

  
  
Pasa esto:  

  
![](http://l4c.me/fullsize/margin-top2-1350676581.png)  

  
  
Lo cual es un error. Quiero que el negro comience **desde** el límite de la ventana. La mayoría dirá: _pon un padding-top a header y listo._ Sí, es la solución que utilizaba. Pero moviendo y agregando estilos en el inspector de Chrome, hubo algo que lo arregló "_sin querer queriendo_".  
  
Hay que agregarle un **padding-top** a header, pero sólo de 1px.  
  

**Código :**

```
*{margin: 0;}
body{background: #BBB;}
header{background: #000; padding-top: 1px;}
h1{margin-top: 40px;}
```

  
  
Resultando lo siguiente:  

  
![](http://l4c.me/fullsize/margin-top-1350676622.png)  

  
  
Aunque de todos modos hay que agregar un padding-top.  
  
No se si sea solución por eso en el título del tip le puse "alternativa", siempre se pueden encontrar varios modos de hacer lo mismo.