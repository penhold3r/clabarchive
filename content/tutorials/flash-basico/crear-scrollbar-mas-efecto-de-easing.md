---
title: "Crear scrollbar más efecto de easing"
author: dQ
date: 2005-11-15
category: flash-basico
categoryName: "Flash Básico"
views: 324010
originalUrl: https://www.cristalab.com/tutoriales/crear-scrollbar-mas-efecto-de-easing-c135l/
---

Muchas veces al visitar otros sitios y al usar un scroll de estos sitios, uno ve el efecto de easing en el scroll y nos da una sensación a suavidad muy buena, es agradable que las cosas _"scrolleen"_ con ese suavizado tan particular, bueno asi que me puse mano a la obra para poder tener el mio, pero quise hacerlo de tal manera de que lo pueda reutilizar **SIEMPRE**, que ejecute una función determinada en cualquier nivel de mi película.

 

Para lograrlo a esta función debemos de pasarle un par de parámetros, veamos...

Primero vamos a hacer un _include_ de un ActionScript (este archivo es necesario para que funcione el scroll porque tiene todo el código necesario), se lo pueden bajar de [aquí](https://www.cristalab.com/files/ejemplos/DinamicScroll_easyn/scroll_easyn.as "scroll_easyn.as") y ponen ese archivo en la misma carpeta del .FLA.  
Hacemos por única vez un _INCLUDE_ en nuestro fla en el _\_ROOT_

**#include "scroll\_easyn.as"**

Luego en nuestro fla cada vez que quisieramos generar éste scroll solo vamos a convocar a una función que se encuentra dentro del archivo que incluimos ... de ésta manera:

```
_root.generarScrollEasyn(nivel, clip, anchoScroll, suavizado);
```

Bueno la función requiere un par de parámetros:

**nivel:** Es en donde vamos a generar el scroll por ejemplo: "\_root.", \_root.mcCont, etc.

**clip:** Este parametro es la ruta del _CLIP CONTENEDOR_, o sea el nombre de instancia del clip en donde dentro del que tenemos nuestro contenido que queremos _scrollar_. (Es importante que en nivel, y clip quede algo como por ejemplo: Nivel: "\_root.mc" Clip: "\_root.mc.contenedor")

**anchoScroll:** Es un valor numérico en el cual le _seteamos_ el ancho que va a tener la barrita de scroll, si el valor es menor a 3, el valor va a ser por _default_ 3.

**Suavizado** (_Opcional_) Valor numérico en donde _seteamos_ la velocidad del suavizado cuando frenamos el scroll, si obviamos éste parámetro el valor por _default_ es 10.

Bueno eso es todo pueden ver una prueba, [acá](https://www.cristalab.com/files/ejemplos/DinamicScroll_easyn/dinamicScroll_easyn.htm "Ejemplo") de como funciona.  
Los sources se los pueden descargar desde [aquí](https://www.cristalab.com/files/ejemplos/DinamicScroll_easyn/DinamicScroll_easyn.zip "Archivos").

Entonces cada vez que quisieramos usar el scroll solo escribimos ésto:

```
var nivel = _root.mc
var clip = _root.mc.contenedor
var anchoScroll= 8
var suavizado = 3
_root.generarScrollEasyn(nivel, clip, anchoScroll, suavizado );
```

O bien directamente:

```
_root.generarScrollEasyn(_root.mc, _root.mc.contenedor, 8, 3);
```

El scroll funciona tanto para texto, enmascarado con _"SETMASK"_ o bien para texto e imágenes.

Saludos y espero que les sirva  
**dQ** (Digital Designer)

[Descargar Archivo](https://www.cristalab.com/files/ejemplos/DinamicScroll_easyn/DinamicScroll_easyn.zip)