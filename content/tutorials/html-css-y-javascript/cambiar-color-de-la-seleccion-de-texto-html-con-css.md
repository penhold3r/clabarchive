---
title: "Cambiar color de la selección de texto HTML con CSS"
author: frenadoll
date: 2006-10-19
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 46426
originalUrl: https://www.cristalab.com/tutoriales/cambiar-color-de-la-seleccion-de-texto-html-con-css-c29702l/
---

A la eterna espera del lanzamiento de CSS3 ya podemos ir probando cosas en Firefox. Una nueva propiedad de la que se hablará mucho es _**selection**_:  

**Código :**

```
*::-moz-selection{
   background: #fbdbe8;
   color: #F55B99;
}

*::selection {
   background: #fbdbe8;
   color: #F55B99;
}
```

Con \* estamos indicando TODO, y conseguiremos un cambio de Chroma al seleccionar texto. De momento no hay demasiado implementado pero imaginaos cuando seleccionemos texto y podamos hacer un _font-size: 200%;_ o un contraste real de color, como _invertirlo_ o destacar algo concreto como un _strong_ o _em_ o incluso un first-line de un parrafo. En [Unimplemented CSS3 Selectors](http://www.xml.com/pub/a/2003/06/18/css3-selectors.html?page=2) podeis ver la mayoria de cosas que están saliendo.