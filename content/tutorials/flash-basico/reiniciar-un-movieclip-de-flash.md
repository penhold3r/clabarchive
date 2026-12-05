---
title: "Reiniciar un movieclip de Flash"
author: Zah
date: 2006-12-16
category: flash-basico
categoryName: "Flash Básico"
views: 36847
originalUrl: https://www.cristalab.com/tutoriales/reiniciar-un-movieclip-de-flash-c32471l/
---

Muchas veces nos encontramos con que hemos declarado y modificado un montón de variables, además de crear un montón de clips con attachMovie, en un clip de película (también en el escenario, \_root). Resulta que si queremos que todo quede como al principio (un botón _Play Again_, por ejemplo) puede hacerse eterno borrar todos los clips y variables "a mano".  
  
Se pueden borrar todas las variables y clips (los que hemos creado) usando el bucle **for..in**, que recorre todas las variables de un objeto, con una variable String que contiene el nombre de cada propiedad. Si queremos saber el valor de esa propiedad, será **objeto\["propiedad"\]**. Así podemos eliminar todas las variables con pocas líneas de código:  
  

**Código :**

```
for (var a in clip) {
   //Si es un clip attacheado, se borra, de lo contrario no hará nada
   clip[a].removeMovieClip();
   //Borra la referencia de la variable
   delete clip[a];
}
```