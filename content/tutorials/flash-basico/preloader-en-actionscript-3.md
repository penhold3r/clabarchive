---
title: "Preloader en ActionScript 3"
author: nestorrente
date: 2009-09-04
category: flash-basico
categoryName: "Flash Básico"
views: 36387
originalUrl: https://www.cristalab.com/tutoriales/preloader-en-actionscript-3-c78183l/
---

Para aquellos que hayan visto mi tip sobre [Cómo crear una precarga "inteligente" en AS3](https://www.cristalab.com/tips/crear-una-precarga-en-actionscript-3-con-porcentaje-c77292l/) y se hayan preguntado como crear una precarga simple (como [aquélla que hacíamos en AS2](https://www.cristalab.com/tutoriales/precarga-en-flash-c3l/)), les dejo el código necesario:  

**Código :**

```
//Paramos la reproducción
stop()
//Creamos una variable que represente el porcentaje de la descarga
var porcentaje:int
//Iniciar la función "cargaInteligente" mediante
//un escuchador mientras se carga la película
this.loaderInfo.addEventListener(ProgressEvent.PROGRESS, precarga)
//Función "precarga" (calcula el porcentaje cargado)
function precarga(e:ProgressEvent){
   //bytes cargados
   var cargados:Number = e.bytesLoaded
   //bytes totales
   var totales:Number = e.bytesTotal
   //porcentaje de carga
   porcentaje = cargados*100/totales
}
//Iniciar la función "completado" mediante un
//escuchador cuando se ha cargado la película
this.loaderInfo.addEventListener(Event.COMPLETE, completado)
//Cuando la carga se haya completado...
function completado(e:Event):void{
   //Reproducimos la película)
   this.play()
   //Eliminamos los escuchadores
   this.loaderInfo.removeEventListener(ProgressEvent.PROGRESS, precarga)
   this.loaderInfo.removeEventListener(Event.COMPLETE, completado)
}
//
//Como extra, añadimos un código para que se muestre
//el "porcentaje" en un campo de texto del escenario
this.addEventListener(Event.ENTER_FRAME, mostrarPorcentaje)
function mostrarPorcentaje(e:Event){
   if(this.currentFrame == 1){
      //Mientras que el fotograma actual sea el 1
      //(que es donde debe situarse este código)
      porcentaje_txt.text = String(porcentaje) + "%"
   }else{
      //En caso contrario, eliminamos el escuchador
      this.removeEventListener(Event.ENTER_FRAME, mostrarPorcentaje)
   }
}
```

  
Éste código crearía una **precarga** y la mostraría en un **campo de texto** llamado **_porcentaje\_txt_**. Si quieren agregar algo más (por ejemplo, una barra que indique el porcentaje de carga), solo tienen que añadirlo a la función "mostrarPorcentaje", por debajo de la siguiente linea (línea **36** del código):  

_**porcentaje\_txt.text = String(porcentaje) + "%"**_

  
  
Al igual que hice en el otro tip, les dejo el código sin comentarios, listo para un **_copy-paste_** ![;)](/foros/images/smiles/icon_wink.gif)  

**Código :**

```
stop()
var porcentaje:int
this.loaderInfo.addEventListener(ProgressEvent.PROGRESS, precarga)
function precarga(e:ProgressEvent){
   var cargados:Number = e.bytesLoaded
   var totales:Number = e.bytesTotal
   porcentaje = cargados*100/totales
}
this.loaderInfo.addEventListener(Event.COMPLETE, completado)
function completado(e:Event):void{
   this.play()
   this.loaderInfo.removeEventListener(ProgressEvent.PROGRESS, precarga)
   this.loaderInfo.removeEventListener(Event.COMPLETE, completado)
}
this.addEventListener(Event.ENTER_FRAME, mostrarPorcentaje)
function mostrarPorcentaje(e:Event){
   if(this.currentFrame == 1){
      porcentaje_txt.text = String(porcentaje) + "%"
   }else{
      this.removeEventListener(Event.ENTER_FRAME, mostrarPorcentaje)
   }
}
```

  
_**NOTA**_: La línea que antes era la **36** es ahora la **18**.  
  
Espero que les ayude!! ![:P](/foros/images/smiles/icon_razz.gif)