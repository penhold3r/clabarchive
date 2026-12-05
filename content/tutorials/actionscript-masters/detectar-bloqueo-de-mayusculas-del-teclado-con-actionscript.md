---
title: "Detectar bloqueo de mayúsculas del teclado con Actionscript"
author: unknown
date: 2008-03-13
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 18342
originalUrl: https://www.cristalab.com/tutoriales/detectar-bloqueo-de-mayusculas-del-teclado-con-actionscript-c53759l/
---

En este [tip](https://www.cristalab.com/tips/) les mostraré cómo detectar si la tecla Bloqueo de Mayúsculas está activa usando [Actionscript 3](https://www.cristalab.com/tips/tags/actionscript_3), esto es muy útil cuando se tienen campos de contraseña sensibles a las mayúsculas.  
  
Para hacerlo utilizaremos una propiedad ya definida por Actionscript: _capsLock_.  
  
En este ejemplo he creado un campo de texto de entrada y un clip que contiene un gráfico a mostrar si la tecla esta activa.  
  

![](https://www.cristalab.com/images/tips/actionscript_3/capsLock/CapsContent.png)

  
  
Este es el código:  
  

**Código :**

```
var timer:Timer = new Timer(1000);

function detectCaps(event:TimerEvent):void
{
   if(Keyboard.capsLock)
   {
      capsIcon.visible = true;
   }
   else if(!Keyboard.capsLock)
   {
      capsIcon.visible = false;
   }
}

timer.addEventListener(TimerEvent.TIMER, detectCaps);
timer.start();
```

  
  
Por alguna razón Flash no detecta cuando desactivas la tecla usando _KeyboardEvent_, es por eso que he utilizado _TimerEvent_.  
  
Aqui el ejemplo: