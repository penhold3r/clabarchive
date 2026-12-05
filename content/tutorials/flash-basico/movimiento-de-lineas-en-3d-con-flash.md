---
title: "Movimiento de lineas en 3D con Flash"
author: King
date: 2007-07-18
category: flash-basico
categoryName: "Flash Básico"
views: 47145
originalUrl: https://www.cristalab.com/tutoriales/movimiento-de-lineas-en-3d-con-flash-c42687l/
---

En este sencillo [tip](https://www.cristalab.com/tips/) explicaré como hacer un dibujo con lineas en 3D con [Flash](https://www.cristalab.com/tips/tags/flash).  
  
Abrimos un nuevo documento de Flash, y dibujamos un objeto sin color de fondo (circulo, ovalo, cuadrado...). En mi caso yo dibujé un ovalo azul :  
  

![](https://www.cristalab.com/images/tips/actionscript/lineas-3d/parte1kn9.png)

  
  
Lo convertimos en MovieClip y le ponemos nombre de instancia "**linea**".  
  

![](https://www.cristalab.com/images/tips/actionscript/lineas-3d/parte2iw9.png)

  
  
Y ahora la parte de [ActionScript](https://www.cristalab.com/tips/tags/actionscript). Introducimos en el Mc las siguientes acciones:  
  

**Código :**

```
onClipEvent (enterFrame) {
    this._rotation += 10;
}
```

  
  
Y en el fotograma, estas acciones :  
  

**Código :**

```
a = 100;
b = 1;
_root.linea._visible = false;
while (a>0) {
        duplicateMovieClip (_root.linea, "linea"+b, b);
        setProperty ("linea"+b, _x, a+220);
        setProperty ("linea"+b, _y, a+150);
        setProperty ("linea"+b, _rotation, a+100);
        a--;
        b++;
}
```

  
  
El resultado es [este](https://www.cristalab.com/images/tips/actionscript/lineas-3d/circuloou3.swf).