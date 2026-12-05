---
title: "Suavizar imágenes con Actionscript 3"
author: M@U
date: 2008-11-09
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 27452
originalUrl: https://www.cristalab.com/tutoriales/suavizar-imagenes-con-actionscript-3-c63880l/
---

Cuando **[trabajabamos con imágenes muy grandes, o con cierto grado de calidad](http://mau.cristalab.com/Tips/SmoothFla/Example.jpg)** (por ejemplo en una galería dinámica), en Flash Player 8.5 y anteriores, aparecía un horrendo pixeleado (Bug) resultado de escalar, rotar, o mover la imagen.  
  
No fue sino hasta la aparición de **[AS3](https://www.cristalab.com/tags/actionscript_3/)**, que se volvió sencillo solucionar ese problema. Es por ello que en este **[Tip](https://www.cristalab.com/tips/)**, muestro una simple solución; tan solo agregando un evento al final de la carga de la imagen:  

**Código :**

```
var imageRequest:URLRequest = new URLRequest("imagen ext");
var loader:Loader = new Loader();
//
loader.load(imageRequest);
loader.contentLoaderInfo.addEventListener(Event.COMPLETE, fix_image);
//
function fix_image(e:Event):void {
var bitmap:Bitmap = e.target.content;
if (bitmap != null) {bitmap.smoothing = true;}
addChild(loader);}
```

Esta es la estructura básica para cargar una imagen externa, donde:  

*   **imageRequest:** va a hacer la llamada a la imagen, aquí nombrada como _"imagen ext"_. Obviamente ahí va una ubicación real de una imagen a cargar.  
    
*   **loader:** es el objeto creado donde se carga la imagen, y el cual; al terminar de cargarla se le asignara el Evento para activar la función.  
    
*   **contentLoaderInfo:** va a funcionar para crear el Evento para llamar a la función _fix\_image_; encargada de arreglar la imagen.

  
  
Como podrás ver, _bitmap.smoothing_ es el centro de toda la función, ya que se encarga de evitar el Bug dentro del Player, aquí les dejo un pequeño ejemplo del código mostrado:  
  

     
**Arrastra** la imagen de arriba para ver el resultado