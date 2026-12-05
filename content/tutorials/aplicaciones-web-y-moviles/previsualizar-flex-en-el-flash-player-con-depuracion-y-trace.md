---
title: "Previsualizar Flex en el Flash Player con depuración y trace"
author: phoxer
date: 2008-06-21
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 14835
originalUrl: https://www.cristalab.com/tutoriales/previsualizar-flex-en-el-flash-player-con-depuracion-y-trace-c57644l/
---

Voy a mostrarles como pre visualizar la película de un proyecto en Flex 3 sin tener que esperar que el compilador genere el HTML y poder visualizar todo en el Flash Player como se hace en el Flash cosa que por defecto no viene en el flex ya que al correr la aplicación se nos muestra en el explorador y por lo menos a mi hasta que lo descubrí me tenia medio ![:|](/foros/images/smiles/icon_bofh.gif)  
  
Una vez comenzado con el proyecto vamos a ir a las propiedades, con el botón derecho  
arriba del proyecto y se va a abrir el panel de opciones del mismo.  
Ahí debemos dejarlo asi :  
  

![](https://www.cristalab.com/images/tips/flex/flexdepuracion/1b634e9355.jpg)

  
  
**Punto 1:**  
Esto yo lo deshabilito para evitar que el flex me duplique archivos en el disco rígido ya que esta opción  
copia los archivos del proyecto dentro de una carpeta de buckup generando el doble de espacio.  
  
**Punto 2:**  
Este es el punto más importante para que el Flash player nos pre visualice en el Flex  
ya que por defecto esta opción viene destildada al Debuguear o al correr la aplicación  
se nos muestra en el explorador. Con esta opción tildada el Flash Player será nuestra  
salida de visualización como en el Flash.  
Y también algo muy importante **“PODEMOS HACER TRACE”**  
  
**Paso 3:**  
esta opción es la que genera todo el motor del HTML donde va a estar incrustado la  
película swf, pero por ejemplo como yo ya tengo mi código que reutilizo no necesito  
que el flex me lo genere, al igual que con el flash se puede selecciona que no te genere  
el HTML esta es la misma opción, destilando esto solo generara el Swf.  
  
Una es que aceptamos y aplicamos. Ya podemos usar el Flash Player para pre visualizar  
nuestra aplicación. ![^^](/foros/images/smiles/icon_miau.gif)  
  

![](https://www.cristalab.com/images/tips/flex/flexdepuracion/0a50184dea.jpg)

  
  
Nótese que se puede visualizar el trace en la consola de salida ![:wink:](/foros/images/smiles/icon_wink.gif)  
  
Espero que les sirva como a mí. ![^^](/foros/images/smiles/icon_miau.gif) Saludos.