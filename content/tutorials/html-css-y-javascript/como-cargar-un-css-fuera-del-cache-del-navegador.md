---
title: "Cómo cargar un css fuera del caché del navegador"
author: NEO_JP
date: 2006-10-12
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 28401
originalUrl: https://www.cristalab.com/tutoriales/como-cargar-un-css-fuera-del-cache-del-navegador-c29461l/
---

La gran ventaja del css es separar el diseño del contenido, manteniendo todo dentro de un solo archivo externo de poco peso (.css) para que luego sea cargado directamente del caché ahorrandonos así ancho de banda y tiempo de carga en la web. Pero esto puede convertirse en una desventaja.  
  
El problema principal es al ser cargado del caché, si una web tipo portal digamos [cristalab](https://www.cristalab.com/), hace un ligero pero importante cambio en el mismo .css el usuario promedio que visita la web varias veces a la semana o día seguirá usando su misma versión del caché a menos que claro refresque ([Ctrl-F5](http://ctrl-f5.vectorice.com/)) o actualice el css.  
  
Entonces, ¿Qué podemos hacer? Sencillo, _"engañamos"_ al navegador.  
  

<link rel="stylesheet" type="text/css" href="styles/cristalab.css?update=12102006" media="screen" />

  
  
La forma más fácil de engañar al navegador es modificando la dirección del css, agregandole una variable update con la fecha de la última actualización, 12-10-2006.  
  
Uno puede agregar la variable que desee, por ejemplo **?V=1** o **?im=1337**. Lo importante es que cambie cada que se ha creado un cambio para que el navegador piense que es otra hoja de estilo diferente y la cargue inmediatamente.  
  
Espero les sirva, hasta el prox tip.