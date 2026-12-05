---
title: "Eventos click y doble click en un botón con Actionscript 3"
author: Zguillez
date: 2007-05-30
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 61232
originalUrl: https://www.cristalab.com/tutoriales/eventos-click-y-doble-click-en-un-boton-con-actionscript-3-c40163l/
---

Siguiendo el tema abierto por [tomydb](https://www.cristalab.com/foros/profile.php?mode=viewprofile&u=30874), en el que explicaba [cómo detectar un doble click sobre un botón en flash](https://www.cristalab.com/tips/40088/evento-dobleclick-en-un-boton-con-actionscript) con [actionscript 2](https://www.cristalab.com/tips/tags/actionscript), explicaré cómo hacerlo con [actionscript 3](https://www.cristalab.com/tips/tags/actionscript_3) ya que ahora es más sencillo gracias a que la **clase MouseEvent** nos permite detectar directamente el evento dobleclick.  
  
El uso de la clase MouseEvent es muy simple y ya ha sido explicada en [otros tips](https://www.cristalab.com/tips/29767/actionscript-3.0-parte-2-botones-eventos-geturl-y-enlaces). Únicamente hemos de crear un listener que detecte el evento y ejecutar una acción.  
  

**Código :**

```
clip.doubleClickEnabled = true
clip.addEventListener(MouseEvent.DOUBLE_CLICK, onDobleClick);
function onDobleClick(event:MouseEvent)
{
   trace("doble click");
}
```

  
  
Hemos de fijarnos en la propiedad **doubleClickEnabled** que es la que nos indica si la acción de doble click está activa o no. **Por defecto la propiedad está con valor false**, con lo que debemos pasarla a **true** en caso contrario el dobleclick no se ejecutaría.  
  
Ahora, para hacer el tip más interesante (y para que a [Bleend](https://www.cristalab.com/foros/profile.php?mode=viewprofile&u=18225) el tip no le parezca [demasiado corto](https://www.cristalab.com/foros/viewtopic.php?p=272779#272779)...) explicaré cómo detectar si hemos hecho un **click** o un **dobleclick** sobre el mismo botón. Es decir, que **si clicamos sobre el botón una vez ejecute una acción y si clicamos doble ejecute otra distinta**.  
  
Siguiendo lo explicado en este [otro tip](https://www.cristalab.com/foros/viewtopic.php?t=39922) empezaremos el código creando la clase para nuestro botón. Crearemos la clase **Boton.as**  
  
A este botón le añadiremos los eventos de **click** y **double\_click**.  
  

**Código :**

```
package 
{
   import flash.display.MovieClip;
   import flash.events.MouseEvent;
   //-----------------------------------------
   public class Boton extends MovieClip
   {
      //-----------------------------------------
      public function Boton()
      {
         doubleClickEnabled = true;
         addEventListener(MouseEvent.CLICK, onClick);
         addEventListener(MouseEvent.DOUBLE_CLICK, onDobleClick);
      }
      //-----------------------------------------
      private function onClick(event:MouseEvent):void
      {
         trace("click");
      }
      private function onDobleClick(event:MouseEvent):void
      {
         trace("doble click");
      }
      //-----------------------------------------
   }
}
```

  
  
Si publicasemos ahora este botón veríamos el siguiente problema... **al ejecutar el dobleclick tambien se ejecutaría el click normal**, ya que los dos listeners son detectados. En el panel salida nos marcaría esto:  

**panel salida :**

  
click  
doble click

  
  
Esto no es lo que nos interesa, solo queremos que se ejecute una de las dos. Para solucionar el problema ampliaremos la clase siguiendo este proceso:  
  
Crearemos una variable boleana donde indicaremos si hemos realizado un click o un dobleclick  
  

**Código :**

```
private var isDobleClick:Boolean;
```

  
  
El valor de la variable lo cambiaremos a través de las funciones de los eventos:  
  

**Código :**

```
private function onClick(event:MouseEvent):void
{
   isDobleClick = false;
}
private function onDobleClick(event:MouseEvent):void
{
   isDobleClick = true;
}
```

  
  
Escribiremos una tercera función que ejecute las acciones según el valor de la variable.  
  

**Código :**

```
private function controlaClick(event:TimerEvent):void
{
   if (isDobleClick == false) {
      trace("click");
   } else {
      trace("doble click");
   }
}
```

  
  
Esta función **controlaClick()** la ejecutaremos desde la función **onClick()**, pero hemos de darle un margen de tiempo para detectar si hemos realizado un dobleclick, así que la ejecutaremos desde un intervalo. La función quedaría así:  
  

**Código :**

```
private function onClick(event:MouseEvent):void
{
   isDobleClick = false;
   espera = new Timer(200, 1);
   espera.addEventListener(TimerEvent.TIMER, controlaClick);
   espera.start();
}
```

  
  
Cómo añadido podemos hacer que si damos **un solo click** sobre el botón **pulsando la tecla "Ctrl"** se ejecuten las acciones de un dobleclick, para eso utilizaremos la **propiedad ctrlKey** del evento MouseEvent. Esta propiedad devuelve true o false según esté pulsada la tecla en el momento del click. (Esta propiedad también está para "shift" y "Alt")  
  

**Código :**

```
if (event.ctrlKey) {
   isDobleClick = true;
}
```

  
  
La clase completa sería esta:  
  

**Código :**

```
package 
{
   import flash.display.MovieClip;
   import flash.events.MouseEvent;
   import flash.utils.Timer;
   import flash.events.TimerEvent;
   //-----------------------------------------
   public class Boton extends MovieClip
   {
      private var isDobleClick:Boolean;
      private var espera:Timer;
      //-----------------------------------------
      public function Boton()
      {
         doubleClickEnabled = true;
         addEventListener(MouseEvent.CLICK, onClick);
         addEventListener(MouseEvent.DOUBLE_CLICK, onDobleClick);
      }
      //-----------------------------------------
      private function onClick(event:MouseEvent):void
      {
         isDobleClick = false;
         espera = new Timer(200, 1);
         espera.addEventListener(TimerEvent.TIMER, controlaClick);
         espera.start();
         if (event.ctrlKey) {
            isDobleClick = true;
         }
      }
      private function onDobleClick(event:MouseEvent):void
      {
         isDobleClick = true;
      }
      private function controlaClick(event:TimerEvent):void
      {
         if (isDobleClick == false) {
            trace("click");
         } else {
            trace("doble click");
         }
      }
      //-----------------------------------------
   }
}
```

  
  
![^^](/foros/images/smiles/icon_miau.gif)  
  
PD. zguillez no se hace responsable del suicidio de ningún diseñador.