---
title: "Eliminar la Tabulación en una película Flash"
author: Hernán
date: 2010-06-30
category: flash-basico
categoryName: "Flash Básico"
views: 14143
originalUrl: https://www.cristalab.com/tutoriales/eliminar-la-tabulacion-en-una-pelicula-flash-c88994l/
---

Este [tip](https://www.cristalab.com/tips/) que voy a escribir, debe ser el más corto de la historia, pero me volvió loco encontrar la función. Incluso le pregunté a [Eldervaz](https://www.cristalab.com/usuario/185-eldervaz) (Un dev [AS3](https://www.cristalab.com/tips/tags/actionscript_3) al que le tengo bastante respeto) y no supo tampoco la existencia de una función capaz de **eliminar la tabulación**.  
  
Si quieren eliminar un objeto de ser tabulado prolijamente, deben hacer:  
  

**Código :**

```
target.tabEnabled = false;
```

  
  
A su vez, si quieren habilitar/deshabilitar, solo deben poner _true/false_ respectivamente.  
  
Saludos, Hernán . -