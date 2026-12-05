---
title: "Resolver problemas de seguridad al cargar imágenes en Flash"
author: Zah
date: 2009-01-07
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 26382
originalUrl: https://www.cristalab.com/tutoriales/resolver-problemas-de-seguridad-al-cargar-imagenes-en-flash-c66619l/
---

Flash Player tiene importantes características de seguridad que intentan limitar los posibles usos negativos que se puedan hacer de él, tales como impedir que otros SWFs poco seguros puedan leer variables en nuestra aplicación, prevenir ataques [XSS](https://es.wikipedia.org/wiki/Cross_Site_Scripting), o simplemente evitar que bugs no detectados puedan resultar peligrosos.  
  
Esto hace que haya que tener muy en cuenta las restricciones de seguridad de las aplicaciones que manejamos, lo cual no es del todo fácil, ya que el tema de seguridad en el Flash Player da para mucho. En esta ocasión cubriré un problema específico que tuvimos en cristalab al cambiar el dominio de los foros, separándolo del del resto del sitio (pasando de _cristalab.com/foros_ a _foros.cristalab.com_).  
  
Cuando intentábamos acceder a [este tip](https://www.cristalab.com/tips/suavizar-imagenes-con-actionscript-3-c63880l/) de [M@U](https://www.cristalab.com/usuario/29734-m@u) desde la [nueva url del foro](http://foros.cristalab.com/suavizar-imagenes-con-actionscript-3-t63880/) veíamos que saltaba el siguiente error de seguridad, que podía verse con la [versión debugger del Flash Player](http://www.adobe.com/support/flashplayer/downloads.html):  
  

  
SecurityError: Error #2122: Violación de la seguridad Sandbox: LoaderInfo.content: [http://www.cristalab.com/images/tips/actionscript/suavizar-imagenes/smoothRotate.swf##](https://www.cristalab.com/images/tips/actionscript/suavizar-imagenes/smoothRotate.swf##) no puede acceder a [http://foros.cristalab.com/images/tips/actionscript/suavizar-imagenes/Example.jpg.](http://foros.cristalab.com/images/tips/actionscript/suavizar-imagenes/Example.jpg.) Se requiere un archivo de política, pero el indicador checkPolicyFile no se definió al cargar este medio.  
at flash.display::LoaderInfo/get content()  
at smoothRotate\_fla::MainTimeline/load\_Complete()  

  
Sin embargo, se podía acceder con normalidad desde la url de la sección de tips, y desde el propio SWF, ambos situados en el mismo servidor que la imagen.  
Lo primero que hicimos fue añadir un archivo **[crossdomain.xml](https://www.cristalab.com/tips/flash-player-10---seguridad-en-crossdomain.xml-c65633l/)**, pero vimos que que el error persistía. Así que tocaba leer la documentación al respecto y ver donde más fallaba.  
  
Encontré que Flash permite cargar imágenes desde cualquier dominio, sin que sea necesario un _crossdomain_. Sin embargo, no permita acceder a la propiedad **content** del _loader_, ni formar un objeto BitmapData con la imagen tal como en el tip de M@U. Para eso **sí** es necesario el **crossdomain.xml**, formado tal como se indica [aquí](https://www.cristalab.com/tips/flash-player-10---seguridad-en-crossdomain.xml-c65633l/). Pero además, tenemos que decirle a flash que busque el archivo de seguridad antes de cargar la imagen, y eso lo hacemos mediante la propiedad **checkPolicyFile** de un objeto **LoaderContext** que pasamos como parámetro de **loader.load**:  

**Código :**

```
var loader:Loader = new Loader ();
var req:URLRequest = new URLRequest ("http://servidor_externo.com/url_de_mi_imagen.jpg");
var context:LoaderContext = new LoaderContext()
context.checkPolicyFile = true;
loader.load (req , context);
```

  
  
De esta manera nos aseguramos de que al cargar la imagen flash busque un archivo crossdomain.xml que le dé permiso para acceder al bitmap del archivo cargado.  
  
Cabe señalar que esto no es válido para archivos swf, que se manejan mediante _Security.allowDomain()_.