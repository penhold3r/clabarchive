---
title: "Cómo duplicar MovieClips con gráficos en ActionScript 3"
author: Zguillez
date: 2008-01-03
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 23352
originalUrl: https://www.cristalab.com/tutoriales/como-duplicar-movieclips-con-graficos-en-actionscript-3-c50599l/
---

Escribo este [tip](https://www.cristalab.com/tips/) a raíz de [una pregunta](https://www.cristalab.com/foros/t50550.html) en el [foro](https://www.cristalab.com/foros/) donde se mostraba un problema a la hora de **duplicar MovieClips que contienen gráficos creados con código**.  
  
Ya escribí un tip en que mostraba cómo [duplicar un MovieClip](https://www.cristalab.com/tips/47686/como-duplicar-un-movieclip-en-actionscript-3), en el que se veía que había que para duplicar el clip lo que hay qu hacer es crear otra instancia de la misma clase y aplicarle todas las propiedades del clip original al clip duplicado.  
  
El problema viene cuando la **propiedad graphics no puede ser copiada directamente**, por lo que no podemos hacer esto:  

**Código :**

```
duplicado.graphics = target.graphics;
```

  
  
De manera que al duplicar el clip los gráficos que hayan sido creados por código no se visualizaran.  
  
Navegando por [Kirupa](http://www.kirupa.com) vi un método de solucionar este problema. Consiste en crear un objeto Proxy que irá guardando un registro de la propiedad graphics del clip original, y se utilizará para asignarla al clip duplicado.  
  
Esta es la clase que utilizaremos como Proxy:  

**Código :**

```
package com.zguillez.display
{
   import flash.display.Graphics;
   import flash.utils.flash_proxy;
   import flash.utils.Proxy;
   //-----------------------------
   public class GraficoDuplicado extends Proxy
   {
      private var _graphics:Graphics;
      private var historial:Array = new Array();
      //-----------------------------
      public function GraficoDuplicado(graphics:Graphics)
      {
         _graphics = graphics;
      }
      //-----------------------------
      public function get graphics():Graphics
      {
         return _graphics;
      }
      public function set graphics(g:Graphics):void
      {
         _graphics = g;
         copy(this);
      }
      //-----------------------------
      public function copy(graficos:GraficoDuplicado):void
      {
         var hist:Array = graficos.historial;
         historial = hist.slice();
         if (_graphics) {
            var i:int;
            var n:int = hist.length;
            _graphics.clear();
            for (i=0; i<n; i += 2) {
               _graphics[hist[i]].apply(_graphics, hist[i + 1]);
            }
         }
      }
      //-----------------------------
      //-----------------------------
      override flash_proxy function callProperty(metodo:*, ... args):*
      {
         metodo = String(metodo);
         switch (metodo) {
            case "clear" :
               historial.length = 0;
               break;
            default :
               historial.push(metodo, args);
         }
         if (_graphics && metodo in _graphics) {
            return _graphics[metodo].apply(_graphics,args);
         }
      }
      //-----------------------------
   }
}
```

  
En la que en el contructor pasaremos la referencia de la propiedad graphics del clip original.  
  
lo importante de esta clase es el método **override flash\_proxy function callProperty** con el que asignaremos los métodos al proxy para que guarde en un Array el historial de graficos del clip original a medida que se van creando, y los asignaremos al clip duplicado a través del método **copy()**;  
  
Creada esta clase deberemos instanciarla dentro de los objetos gráficos que creemos, así que para un clip en el que vayamos a crear gráficos por código que posteriormente queramos duplicar escribiremos esta otra clase:  

**Código :**

```
package com.zguillez.display
{
   import flash.display.Shape;
   import com.zguillez.display.GraficoDuplicado;
   //-----------------------------
   public class Grafico extends Shape
   {
      private var _graficos:GraficoDuplicado;
      //-----------------------------
      public function Grafico()
      {
         _graficos = new GraficoDuplicado(graphics);
      }
      //-----------------------------
      public function get graficos():GraficoDuplicado
      {
         return _graficos;
      }
      //-----------------------------
   }
}
```

  
Únicamente es una clase que extiende de Shape que incluye un objeto de la clase anterior.  
  
Ahora en el documento .FLA escribiremos así tanto el clip original como las sucesivas copias:  

**Código :**

```
import com.zguillez.display.Grafico;

//original
var grafico1:Grafico = new Grafico();
Object(grafico1.graficos).beginFill(0xFFFFFF);
Object(grafico1.graficos).lineStyle(1, 0);
Object(grafico1.graficos).drawRect(0, 0, 50, 50);
grafico1.x = 10;
grafico1.y = 10;
addChild(grafico1);

//duplicado
var grafico2:Grafico = new Grafico();
grafico2.graficos.copy(grafico1.graficos);
grafico2.x = 100;
grafico2.y = 10;
addChild(grafico2);
```

  
Así de fácil ![^^](/foros/images/smiles/icon_miau.gif)