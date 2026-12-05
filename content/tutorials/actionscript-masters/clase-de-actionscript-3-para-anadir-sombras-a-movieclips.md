---
title: "Clase de ActionScript 3 para añadir sombras a MovieClips"
author: Zguillez
date: 2007-08-14
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 25473
originalUrl: https://www.cristalab.com/tutoriales/clase-de-actionscript-3-para-anadir-sombras-a-movieclips-c44014l/
---

Esta es una sencilla clase de [ActionScript 3](https://www.cristalab.com/tips/tags/actionscript_3) que he escrito para **añadir y modificar fácilmente sombras a MovieClips**.  
  
Lo que hago básicamente es implementar la clase [DropShadowFilter](http://livedocs.adobe.com/flash/9.0_es/ActionScriptLangRefV3/flash/filters/DropShadowFilter.html) para añadirle un filtro de sombra al clip.  
  
Primero de todo crearemos la clase e importaremos los packages que necesitaremos:  

**Código :**

```
package
{
   import flash.display.Sprite;
   import flash.filters.BitmapFilter;
   import flash.filters.BitmapFilterQuality;
   import flash.filters.DropShadowFilter;
   //------------------------------------------
   public class Sombra extends Sprite
   {
      private var _ruta:Sprite;
      private var _clip:Object;
      //------------------------------------------
      public function Sombra(clip:Object)
      {
         _ruta = clip.parent;
         _clip = clip;
      }
}
```

  
Como vemos, la clase la extenderemos de la clase Sprite, y desde el constructor le pasaremos la referencia del MovieClip al que le queremos añadir la sombra.  
  
Crearemos dos funciones privadas, una en la que añadiremos los valores por defecto para el filtro de sombra "i**niSombra()**"  

**Código :**

```
private function iniSombra():void
{
   _color = 0x000000;
   _angulo = 45;
   _alfa = 0.7;
   _blurX = 5;
   _blurY = 5;
   _distancia = 5;
   _strength = 0.65;
   _inner = false;
   _knockout = false;
   _calidad = BitmapFilterQuality.HIGH;
}
```

  
Y otra función para crear la instancia de la sombra "**update()**". Aqui creamos la instancia de la clase DropShadowFilter que será la que aplique el filtro al MovieClip  

**Código :**

```
private function update():void
{
   _filtros = new Array();
   _sombra = new DropShadowFilter(_distancia,_angulo,_color,_alfa,_blurX,_blurY,_strength,_calidad,_inner,_knockout);
   _filtros.push(_sombra);
   _clip.filters = _filtros;
}
```

  
Estas dos funciones serán llamadas desde el constructor de la clase  

**Código :**

```
public function Sombra(clip:Object)
{
   _ruta = clip.parent;
   _clip = clip;
   iniSombra();
   update();
}
```

  
Llegados a este punto la clase ya es funcional, pero con valores por defecto. Así que añadiremos unos _setters_ para poder modificar los parámetros del filtro.  

**Código :**

```
public function set color(color:Number):void
{
   _color = color;
   update();
}
```

  
Haremos una función para cada parámetro.  
  
En todas estas funciones haremos una llamada a la función "**update()**" para que cada vez que modifiquemos un parámetro se actualice el filtro de sombra.  
  
Y listo ![^^](/foros/images/smiles/icon_miau.gif)  
  
Para utilizarlo en nuestro .fla sería así:  

**Código :**

```
import Sombra;
var sombra1:Sombra = new Sombra(logo1);
var sombra2:Sombra = new Sombra(logo2);
var sombra3:Sombra = new Sombra(logo3);
sombra2.blurX = 15;
sombra2.blurY = 15;
sombra2.angulo = 90
sombra2.distancia = 20;
sombra3.alfa = 1
sombra3.color = 0x0066CC
sombra3.blurX = 15;
sombra3.blurY = 15;
sombra3.distancia = 0;
```

  
Resultado del ejemplo:  
     
  
Esta sería la clase completa:  

**Código :**

```
package
{
   import flash.display.Sprite;
   import flash.filters.BitmapFilter;
   import flash.filters.BitmapFilterQuality;
   import flash.filters.DropShadowFilter;
   //------------------------------------------
   public class Sombra extends Sprite
   {
      private var _ruta:Sprite;
      private var _clip:Object;
      private var _filtros:Array;
      private var _sombra:BitmapFilter;
      private var _color:Number;
      private var _angulo:Number;
      private var _alfa:Number;
      private var _blurX:Number;
      private var _blurY:Number;
      private var _distancia:Number;
      private var _strength:Number;
      private var _inner:Boolean;
      private var _knockout:Boolean;
      private var _calidad:Number;
      //------------------------------------------
      public function Sombra(clip:Object)
      {
         _ruta = clip.parent;
         _clip = clip;
         iniSombra();
         update();
      }
      //------------------------------------------
      private function iniSombra():void
      {
         _color = 0x000000;
         _angulo = 45;
         _alfa = 0.7;
         _blurX = 5;
         _blurY = 5;
         _distancia = 5;
         _strength = 0.65;
         _inner = false;
         _knockout = false;
         _calidad = BitmapFilterQuality.HIGH;
      }
      //------------------------------------------
      private function update():void
      {
         _filtros = new Array();
         _sombra = new DropShadowFilter(_distancia,_angulo,_color,_alfa,_blurX,_blurY,_strength,_calidad,_inner,_knockout);
         _filtros.push(_sombra);
         _clip.filters = _filtros;
      }
      //------------------------------------------
      public function set color(color:Number):void
      {
         _color = color;
         update();
      }
      //------------------------------------------
      public function set angulo(angulo:Number):void
      {
         _angulo = angulo;
         update();
      }
      //------------------------------------------
      public function set alfa(alfa:Number):void
      {
         _alfa = alfa;
         update();
      }
      //------------------------------------------
      public function set blurX(blurX:Number):void
      {
         _blurX = blurX;
         update();
      }
      //------------------------------------------
      public function set blurY(blurY:Number):void
      {
         _blurY = blurY;
         update();
      }
      //------------------------------------------
      public function set distancia(distancia:Number):void
      {
         _distancia = distancia;
         update();
      }
      //------------------------------------------
      public function set strength(strength:Number):void
      {
         _strength = strength;
         update();
      }
      //------------------------------------------
      public function set inner(inner:Boolean):void
      {
         _inner = inner;
         update();
      }
      //------------------------------------------
      public function set knockout(knockout:Boolean):void
      {
         _knockout = knockout;
         update();
      }
      //------------------------------------------
      public function set calidad(calidad:Number):void
      {
         _calidad = calidad;
         update();
      }
      //------------------------------------------
   }
}
```

  
  
Espero que les sea útil ![^^](/foros/images/smiles/icon_miau.gif)