---
title: "La Clase Timer, el setInterval de AS3"
author: Zguillez
date: 2006-10-28
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 68976
originalUrl: https://www.cristalab.com/tutoriales/la-clase-timer-el-setinterval-de-as3-c30176l/
---

Haciendo pruebas con **Flash 9** descubrí la clase **Timer**, que es el sustituto del **setInterval** en [AS3](https://www.cristalab.com/tips/tags/actionscript_3).  
  
En realidad no lo sustituye del todo ya que un **setInterval** tal cual lo usábamos en AS2 nos seguirá funcionando en AS3. Pero la clase **Timer** tiene una gran ventaja sobre **setInterval** y es que podemos indicarle como parámetro cuantas veces queremos que ejecute la acción antes de parar, con lo que no tendremos que eliminar el intervalo con **clearInterval()**.  

### Ejemplo de setInterval en Actionscript 2

**Código :**

```
function movimiento ()
{
   clip1._x += 10;
}
intervalo = setInterval(this, "movimiento", 1000);
```

  

### Ejemplo de clase Timer en Actionscript 3

**Código :**

```
function movimiento(event:TimerEvent):void
{
   clip1.x += 10
}
var intervalo:Timer = new Timer(1000, 0);
intervalo.addEventListener(TimerEvent.TIMER, movimiento);
intervalo.start();
```

  
Como vemos el constructor de la clase **Timer** necesita dos parámetros, el tiempo en milisegundos y el numero de repeticiones (colocando 0 será indefinido).  
  
El intervalo necesitará ser inicializado con la función **start()** y podremos pararlo en cualquier momento con la función **stop()**.  
  
PD. otra característica de AS3 que podemos ver en este código es que todas las propiedades de MovieClip ( \_x , \_y , \_rotation , etc..) han sido sustituidas por **flash.display.DisplayObject**, con lo que el "**clip1.\_x**" pasa a ser "**clip1.x**" (sin el guión bajo)