---
title: "Detectar la conexión a internet desde una aplicación AIR"
author: Zguillez
date: 2009-12-05
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 14807
originalUrl: https://www.cristalab.com/tutoriales/detectar-la-conexion-a-internet-desde-una-aplicacion-air-c82022l/
---

Cómo hace tiempo que no escribo ningún [tip](https://www.cristalab.com/tips), aquí va uno de [AIR](https://www.cristalab.com/tips/tags/air). Se trata de cómo detectar si disponemos de conexión de internet al ejecutar una aplicación AIR.  
  
Esta comprobación es muy sencilla ya que disponemos de una clase de [actionscript](https://www.cristalab.com/tips/tags/actionscript_3) especifica para realizarla. La clase [URLMonitor](http://livedocs.adobe.com/flex/3/html/help.html?content=network_connectivity_1.html).  
  
Al instanciar la clase URLMonitor de deberemos pasarle como parámetro un URLRequest con una dirección web válida con la que realizar la comprobación de la conexión a internet.  
  

**Código :**

```
var _urlForRequest:URLRequest = new URLRequest("http://www.cristalab.com");
var _monitor:URLMonitor = new URLMonitor(_urlForRequest);
```

  
  
Una vez iniciado el URLMonitor, este lanzará un evento cada vez que detecte cambios de conexión.  
  

**Código :**

```
_monitor.addEventListener(StatusEvent.STATUS, onStatusChange);
_monitor.start();
```

  
  
La disponibilidad de conexión a internet quedará guardada en un parámetro booleano dentro del objeto que podremos recuperar y actuar en consecuencia.  
  

**Código :**

```
function onStatusChange(e:StatusEvent):void
{
   if(_monitor.available == true)
   {
      //loquesea
   }
   else
   {
      //loquesea
   }
}
```

  
  
Este evento se disparará siempre que haya un cambio en el estado de la conexión, con lo que podremos detectar si perdimos la conexión (o la recuperamos) durante la ejecución de nuestra aplicación, y evitar así posibles fallos de funcionamiento.