---
title: "Detectar inactividad o ausencia de un usuario en Adobe AIR"
author: leobaraldi
date: 2010-10-22
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 11210
originalUrl: https://www.cristalab.com/tutoriales/detectar-inactividad-o-ausencia-de-un-usuario-en-adobe-air-c92116l/
---

Hay aplicaciones que son sensibles a tareas como pueden ser controles de producción por tiempo, en esos casos es adecuado que nuestra aplicación pueda detectar que nos ausentamos o hay inactividad por cierto periodo de tiempo.  
  
Para ello vamos a utilizar el evento userIdle de la clase NativeApplication en [Adobe AIR](https://www.cristalab.com/tags/air/) para saber cuando el usuario se ausentó y cuando volvió.  

**Código :**

```
//creamos una variable con NativeApplication
      var natApp:NativeApplication = NativeApplication.nativeApplication
      //establecemos el tiempo de limite en segundos
      natApp.idleThreshold = 60
      //evento para cuando se detecto la inactividad
      natApp.addEventListener(Event.USER_IDLE,userOff)
      //evento para cuando se detecto actividad nuevamente
      natApp.addEventListener(Event.USER_PRESENT,userOn)
      ///
      function userOff (e:Event):void {
          trace("No estoy usando la pc")
      }
      function userOn (e:Event):void {
          trace("Ya regrese!!!")
      }
```