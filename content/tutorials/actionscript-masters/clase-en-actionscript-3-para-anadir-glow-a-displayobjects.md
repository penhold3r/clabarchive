---
title: "Clase en Actionscript 3 para añadir Glow a DisplayObjects"
author: unknown
date: 2007-10-21
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 16580
originalUrl: https://www.cristalab.com/tutoriales/clase-en-actionscript-3-para-anadir-glow-a-displayobjects-c47385l/
---

En este [Tip](https://www.cristalab.com/tips/) crearemos una Clase que simplifica el proceso de añadir el filtro **Glow** a un **DIsplayObject** en [Actionscript 3](https://www.cristalab.com/tips/tags/Actionscript_3).  
  
Comenzaremos por importar los paquetes necesarios:  

**Código :**

```
package Classes
{
   import flash.display.DisplayObject;
   import flash.filters.BitmapFilter;
   import flash.filters.BitmapFilterQuality;
   import flash.filters.GlowFilter;
```

  
  
Después creamos la Clase Glow y añadimos la función constructora:  

**Código :**

```
public class Glow
   {
      public function Glow(target:DisplayObject, color:uint, alpha:Number, blurX:Number, blurY:Number, strength:Number, inner:Boolean, knockout:Boolean, quality:Number):void
      {   
         var bmpFilter:BitmapFilter = new GlowFilter(color, alpha, blurX, blurY, strength, quality, inner, knockout);
   
         var newFilter:Array = new Array();
         newFilter.push(bmpFilter);

         target.filters = newFilter;
      }
   }
```

  
  
En si la Clase en bastante sencilla, veamos el código completo:  

**Código :**

```
package Classes
{
   import flash.display.DisplayObject;
   import flash.filters.BitmapFilter;
   import flash.filters.BitmapFilterQuality;
   import flash.filters.GlowFilter;
   
   public class Glow
   {
      function Glow(target:DisplayObject, color:uint, alpha:Number, blurX:Number, blurY:Number, strength:Number, inner:Boolean, knockout:Boolean, quality:Number):void
      {   
         var bmpFilter:BitmapFilter = new GlowFilter(color, alpha, blurX, blurY, strength, quality, inner, knockout);
   
         var newFilter:Array = new Array();
         newFilter.push(bmpFilter);

         target.filters = newFilter;
      }
   }
}
```

  
  
Con esto nos será mucho más fácil y rápido añadir este filtro ya sea a un MovieClip, Botón, TextField o cualquier clase de DisplayObject.  
  

![](https://www.cristalab.com/images/tips/actionscript_3/GlowFilter/GlowFilter.gif)