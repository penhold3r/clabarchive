---
title: "Drag and Drop de un MovieClip en Actionscript 3"
author: Zguillez
date: 2006-12-04
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 71873
originalUrl: https://www.cristalab.com/tutoriales/drag-and-drop-de-un-movieclip-en-actionscript-3-c31894l/
---

Este es un pequeño ejemplo de como hacer un _arrastrar y soltar_ de un movieclip en [actionscript3](https://www.cristalab.com/tips/tags/actionscript_3).  
  
El primer paso será crear en Flash 9 un Movieclip al que colocaremos el nombre de instancia "clip".  
  
En el fotograma añadiremos el código para **detectar los eventos** de **onPress** y **onRelease** del MovieClip:  

**Código :**

```
clip.addEventListener(MouseEvent.MOUSE_DOWN, onMouse_Down);
clip.addEventListener(MouseEvent.MOUSE_UP, onMouse_Up);
```

  
Ahora a estas funciones que lanzan los **listeners** colocaremos el **startDrag()** y el **stopDrag()** que moverán el MovieClip:  

**Código :**

```
function onMouse_Down(e:Event):void{
clip.startDrag()
}
function onMouse_Up(e:Event):void{
clip.stopDrag();
}
```

  
  
Así de simple será actualizar un drag & drop a Actionscript 3.  
  
Para mejorar este código podríamos colocarlo dentro de una [clase](https://www.cristalab.com/tips/29554/introduccion-basica-a-actionscript-3-clases-tipos-de-datos):  

**Código :**

```
package
{
   import flash.display.*
   import flash.events.*;
   //————————————
   public class Drag extends MovieClip{
      public var clip:MovieClip = new MovieClip();
      //————————————
      public function Drag(queClip){
         clip = queClip
         clip.addEventListener(MouseEvent.MOUSE_DOWN, onMouseDown);
         clip.addEventListener(MouseEvent.MOUSE_UP, onMouseUp);
      }
      //————————————
      private function onMouseDown(e:Event):void{
         clip.startDrag()
      }
      //————————————
      private function onMouseUp(e:Event):void{
         clip.stopDrag();
      }
   }
}
```

  
TODO este código deberá ir dentro de un archivo actionscript que se debe llamar "**Drag.as**", e ir colocado al lado de nuestro archivo .FLA, o dentro de un package:  

**Código :**

```
package nombrecarpeta
{
...
}
```

  
Una vez creado este archivo, utilizaremos el drag & drop en nuestra pelicula de la siguiente manera:  

**Código :**

```
import Drag
var drag:Drag = new Drag(clip);
```

  
Importaremos la clase a la pelicula, crearemos una instancia de la clase y le pasaremos el monbre del MovieClip a mover como parametro... y listo