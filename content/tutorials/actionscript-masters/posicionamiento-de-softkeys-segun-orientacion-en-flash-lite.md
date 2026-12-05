---
title: "Posicionamiento de SoftKeys según orientación en Flash Lite"
author: Elecash
date: 2008-12-13
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 11864
originalUrl: https://www.cristalab.com/tutoriales/posicionamiento-de-softkeys-segun-orientacion-en-flash-lite-c65667l/
---

Cuando creamos contenido para móviles nos podemos encontrar en muchos casos con terminales que pueden tener varias orientaciones, momento en el cual cambia la posición de las SoftKeys.  
  
![](https://www.cristalab.com/images/tips/flash/softkeys/softkeys01.jpg)  
  
Para ello nosotros podemos hacer uso de un fscommand2 (la función específica de Flash Lite para acceder a propiedades del terminal) que nos devuelve la posición de las SoftKeys y con ello armarnos un método que nos controle el posicionamiento automáticamente.  
  
En este ejemplo he creado dos clips de película con nombre de instancia _softLeft_ y _softRight_ para posicionarlos según su localización real.  
  

**Código :**

```
var screenPos:Number;

fscommand2("FullScreen", true);

Stage.scaleMode = "noScale";
Stage.align = "TL";
Stage.addListener(this);

function onResize():Void
{
   screenPos = fscommand2("GetSoftKeyLocation");

   switch (screenPos)
   {
   case 0:
      //TOP
      softLeft._x = 0;
      softLeft._y = 0;

      softRight._x = Stage.width - softRight._width;
      softRight._y = 0;
      break;

   case 1:
      //LEFT
      softLeft._x = 0;
      softLeft._y = Stage.height - softLeft._height;

      softRight._x = 0;
      softRight._y = Stage.height - softRight._height;
      break;

   case 2:
      //BOTTOM
      softLeft._x = 0;
      softLeft._y = Stage.height - softLeft._height;

      softRight._x = Stage.width - softRight._width;
      softRight._y = Stage.height - softRight._height;
      break;

   case 3:
      //RIGHT
      softLeft._x = Stage.width - softLeft._width;
      softLeft._y = Stage.height - softLeft._height;

      softRight._x = Stage.width - softRight._width;
      softRight._y = 0;
      break;
   }
}
```

  
  
El fscommand2 "**GetSoftKeyLocation**" nos devuelve 0, 1, 2 o 3 según las teclas estén posicionadas arriba, izquierda, abajo o derecha respectivamente.  
  
Así con un simple _switch_ podemos posicionar los clips de película y listos.  
  
![](https://www.cristalab.com/images/tips/flash/softkeys/softkeys02.jpg)  
  
Como dato adicional, al parecer en Device Central CS4 esto **no funciona** muy bien, así que lo recomiendo probar directamente en el terminal. Seguro que funciona ![;)](/foros/images/smiles/icon_wink.gif)  
  
Un saludo!! ![^^](/foros/images/smiles/icon_miau.gif)