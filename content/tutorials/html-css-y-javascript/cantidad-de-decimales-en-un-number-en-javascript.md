---
title: "Cantidad de decimales en un Number en Javascript"
author: unknown
date: 2010-10-03
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 42561
originalUrl: https://www.cristalab.com/tutoriales/cantidad-de-decimales-en-un-number-en-javascript-c91580l/
---

El método toFixed del objeto Number en [Javascript](https://www.cristalab.com/tags/javascript/), arregla los decimales por nosotros.  
  
**toFixed(N)**: formatea un numero para que tenga N decimales. Los decimales son redondeados.  
  

## Uso de toFixed en Javascript

  

**Código :**

```
var pi = new Number(3.14159265358979323846);
alert("Pi sin decimales:   " + pi.toFixed());  // Pi sin decimales: 3
alert("Pi 1 decimal:       " + pi.toFixed(1)); // Pi 1 decimal: 3.1
alert("Pi 2 decimales:       " + pi.toFixed(2)); // Pi 2 decimales: 3.14
alert("Pi 3 decimales:       " + pi.toFixed(3)); // Pi 3 decimales: 3.142
alert("Pi 4 decimales:       " + pi.toFixed(4)); // Pi 4 decimales: 3.1416
alert("Pi 5 decimales:       " + pi.toFixed(5)); // Pi 5 decimales: 3.14159

var entero = new Number(1);
alert(entero.toFixed(3)); // 1.000
```

  
  
  
El método es soportado por todos los navegadores del arcoiris y no difiere ![^^](/foros/images/smiles/icon_miau.gif). Al menos lo más conocidos ![:P](/foros/images/smiles/icon_razz.gif). Sí, esto incluye Internet Explorer.  
  
Eso es todo amigos, enjoy!