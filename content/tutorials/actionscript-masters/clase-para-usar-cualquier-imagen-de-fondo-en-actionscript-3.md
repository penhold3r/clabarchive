---
title: "Clase para usar cualquier imagen de fondo en ActionScript 3"
author: M@U
date: 2009-01-06
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 28753
originalUrl: https://www.cristalab.com/tutoriales/clase-para-usar-cualquier-imagen-de-fondo-en-actionscript-3-c66602l/
---

Esta [clase](https://www.cristalab.com/tags/clases/) la tenía escrita para usar una imagen tipo mosaico (tile) en mi biblioteca y fijarla como fondo, similar a lo que se puede hacer con _background:url()_ en **[CSS](https://www.cristalab.com/tags/css/)**. Así esta clase pegará la imagen vinculada y la usará como fondo cuando el stage la requiera.  
  
Su uso es muy sencillo, ya que sólo debes identificar una imagen con el nombre de clase **Pattern** como se muestra en la siguiente imagen.  
  

![](https://www.cristalab.com/images/tips/actionscript_3/clase-imagen-fondo/clase-imagen-fondo01.jpg)  
Bitmap Properties

  
  
Esta es la [clase](https://www.cristalab.com/tags/clases/):  

**Código :**

```
package
{
import flash.display.*;
import flash.events.*;
import flash.display.Sprite;
import flash.geom.Matrix;
//
dynamic public class AddPattern extends MovieClip
{
private var maxWidth:Number;
private var maxHeight:Number;
private var Bitmap:BitmapData;
private var RadialGradient:Sprite;
private var BackGround:Sprite;
//
public function AddPattern() : void
{
stage.scaleMode = StageScaleMode.NO_SCALE;
stage.align = StageAlign.TOP_LEFT;
Bitmap = new Pattern(0, 0);
//
BackGround = new Sprite();
addChild(BackGround);
//
RadialGradient = new Sprite();
RadialGradient.graphics.beginGradientFill(GradientType.RADIAL,[0x000000,0x000000],[0,.5],[0,255],new Matrix().createGradientBox(stage.stageWidth,stage.stageHeight,0,0,0));
RadialGradient.graphics.drawRect(0,0,stage.stageWidth,stage.stageHeight);
addChild(RadialGradient);
//
maxWidth = stage.stageWidth - 1;
maxHeight = stage.stageHeight - 1;
//
stage.addEventListener(Event.RESIZE, fillStage);
stage.addEventListener(Event.ADDED, fillStage);
}
//
public function fillStage(event:Event) : void
{
if (stage != null)
{
if((stage.stageWidth > maxWidth) || (stage.stageHeight > maxHeight))
{
with (BackGround)
{
graphics.beginBitmapFill(Bitmap, null, true, true);
//
if(stage.stageWidth > maxWidth){maxWidth = stage.stageWidth;}
if(stage.stageHeight > maxHeight){maxHeight = stage.stageHeight;}
//
graphics.drawRect(0, 0, maxWidth, maxHeight);
graphics.endFill();
}
}
updateRadialFilter();
}
}
//
public function updateRadialFilter() : void
{
RadialGradient.width = stage.stageWidth;
RadialGradient.height = stage.stageHeight;
}
}
}
```

  
  
Y aquí hay **[un ejemplo de su uso](http://mau.cristalab.com/Tips/AddPattern/)**, que como verás también es sensible a un cambio de tamaño en la ventana del navegador expandiéndose y manteniéndose a pantalla completa.  
  
Finalmente recomendaría que se considere el tamaño de una imagen al vincularla ya que entre más pequeña (_10x10pxs_) sea ésta, mayor será el esfuerzo que hará el procesador para hacerla ajustar al tamaño completo de la pantalla.