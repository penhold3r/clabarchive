---
title: "Cambiar el brillo de DisplayObjects con ActionScript 3"
author: unknown
date: 2009-01-05
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 18289
originalUrl: https://www.cristalab.com/tutoriales/cambiar-el-brillo-de-displayobjects-con-actionscript-3-c66545l/
---

Al crear una aplicación, es importante tener el control total de nuestros elementos en pantalla, afortunadamente con [ActionScript](https://www.cristalab.com/tags/actionscript_3/) eso es posible y algunas veces muy sencillo. En este [tip](https://www.cristalab.com/tips/) mostraré cómo cambiar el brillo de cualquier displayObject usando un [componente](https://www.cristalab.com/tags/componentes/) Slider y sin utilizar matrices de color que son un poco más complicadas.  
  

## Seleccionando nuestro objetivo

  
Primeramente decidimos a que objeto u objetos queremos modificar, en este caso yo elegí esta imagen de wili\_hybrid:  
  

[![](https://www.cristalab.com/images/tips/actionscript_3/brillo-displayObjects/brillo-displayObjects01.jpg)](http://flickr.com/photos/wili/614590890/)

  
  
No nos preocuparemos sobre como llegó el objeto al escenario, puede ser cargado mediante AS o simplemente arrastrarlo y convertirlo a MovieClip o Button.  
  

## Escribiendo el código

  
Abrimos el panel de acciones y escribimos:  
  

**Código :**

```
/* Importamos los eventos del componente */
import fl.events.SliderEvent;

/* Creamos un objeto ColorTransform el cual utilizaremos para cambiar el brillo */
var colorTransform:ColorTransform = new ColorTransform();

/* Escribimos la función que hace el trabajo y que será ejecutada cuando el Slider tenga un cambio.
Estos códigos se encargan de modificar los canales RGB añadiendo el valor del Slider, el cual ha sido establecido en -150, 150,
pero pueden tener un valor maximo de -255, 255. */
function updateBrightness(e:SliderEvent):void
{
colorTransform.redOffset = e.value;
colorTransform.greenOffset = e.value;
colorTransform.blueOffset = e.value;

/* Aplicamos los cambios */
img.transform.colorTransform = colorTransform;
}

slider.addEventListener(SliderEvent.CHANGE, updateBrightness);
```

  
  
Este es el ejemplo: