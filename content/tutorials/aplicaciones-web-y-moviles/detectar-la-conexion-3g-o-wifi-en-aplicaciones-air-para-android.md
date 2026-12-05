---
title: "Detectar la conexión 3G o Wifi en aplicaciones AIR para Android"
author: Zguillez
date: 2011-06-03
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 14522
originalUrl: https://www.cristalab.com/tutoriales/detectar-la-conexion-3g-o-wifi-en-aplicaciones-air-para-android-c98197l/
---

Es probable que en una aplicación para teléfono móvil nos interese saber si estamos conectando a la red a través de la conexión 3G o a través de WIFI, para ejecutar diferentes acciones, permitir descargas de contenido etc.. O simplemente para saber si disponemos de conexión a internet o no.  
  
Con la clase **NetworkInfo** de [AIR 2](https://www.cristalab.com/tags/air/) nos permite acceder a todos los accesos a la red que tenemos disponibles en el dispositivo. Cada uno de ellos estará incluido en un objeto **NetworkInterface** con la propiedad **active** en valor _true_ o **false** según sea el acceso en uso.  
  
La siguiente clase que muestro es un ejemplo de uso:  
  
Supongamos que tenemos un MovieClip con tres fotogramas. En el primero tendremos un icono para el estado "sin conexión", en el segundo un icono para 3G, y el tercero un icono para Wifi.  
  
Ahora nos interesará que el MovieClip nos muestre el fotograma que indica que tipo de conexión estamos utilizando en nuestro dispositivo móvil.  
  
Esta sería la clase para asignar al MovieClip:  
  

**Código :**

```
package com.cristalab.controls.mobile
{
   import flash.display.MovieClip;
   import flash.events.Event;
   import flash.net.NetworkInfo;
   import flash.net.NetworkInterface;
   //------------------------------------------------------
   public class NetworkInterfaceUI extends MovieClip
   {
      private var ni:NetworkInfo = NetworkInfo.networkInfo;
      public var active:String = "none";
      //------------------------------------------------------
      public function NetworkInterfaceUI()
      {   
         ni.addEventListener(Event.NETWORK_CHANGE,checkNetworkInterface);
         checkNetworkInterface();   
      }
      private function checkNetworkInterface(event:Event = null):void
      {
         var interfaceVector:Vector.<NetworkInterface > = ni.findInterfaces();
         for each (var item:NetworkInterface in interfaceVector)
         {
            active = (item.active == true) ? item.name : active;
         }
         switch (active)
         {
            case "mobile" :
               this.gotoAndStop(2);
               break;
            case "WIFI" :
               this.gotoAndStop(3);
               break;
            default :
               this.gotoAndStop(1);
               break;
         }
      }
   }
}
```

  
  
Como podemos ver estamos guardando todas las NetworkInterfaces disponibles en un vector y realizamos una comprobación de cual es la que está activa.  
  
Tambien detectamos los cambios en la red para actualizar nuestro icono.  
  
Listo!