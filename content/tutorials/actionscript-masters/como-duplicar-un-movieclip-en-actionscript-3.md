---
title: "Cómo duplicar un MovieClip en ActionScript 3"
author: Zguillez
date: 2007-10-26
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 50322
originalUrl: https://www.cristalab.com/tutoriales/como-duplicar-un-movieclip-en-actionscript-3-c47686l/
---

En [ActionScript 3](https://www.cristalab.com/tips/tags/actionscript) ya no existe el método [duplicateMovieClip](http://livedocs.adobe.com/flash/8/main/wwhelp/wwhimpl/common/html/wwhelp.htm?context=LiveDocs_Parts&file=00002452.html), pero eso no quiere decir que no podamos **duplicar un MovieClip** situado en nuestra película.  
  
Con esta pequeña clase podemos conseguir ese duplicado:  
  

**Código :**

```
package com.zguillez.as3
{
   import flash.display.DisplayObject;
   public class Tools
   {
      public static function duplicateMovieClip(target:DisplayObject):DisplayObject
      {
         var targetClass:Class;
         targetClass = Object(target).constructor;
         var duplicado:DisplayObject = new targetClass();

         duplicado.transform = target.transform;
         duplicado.filters = target.filters;
         duplicado.cacheAsBitmap = target.cacheAsBitmap;
         duplicado.opaqueBackground = target.opaqueBackground;

         target.parent.addChild(duplicado);
         return duplicado;
      }
   }
}
```

  
  
Su uso sería este:  
  

**Código :**

```
import com.zguillez.as3.Tools;
var clip2:DisplayObject = Tools.duplicateMovieClip(clip);
clip2.x = 200;
clip2.y = 100;
```

  
  
Lo que estamos haciendo es hacer una copia de la clase pasada como parámetro (**targetClass**) en **duplicado:DisplayObject**, y a esa nueva clase le añadimos los mismo filtros y transformaciones que la clase original.  
  
**Nota:** Para poder crear el duplicado de un MovieClip situado en la librería es necesario que el MovieClip tenga la opción "**Exportar para ActionScript**" activada y con un nombre de clase.