---
title: "Deshabilitar el inicio automático de aplicaciones en Windows"
author: unknown
date: 2007-07-04
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 72335
originalUrl: https://www.cristalab.com/tutoriales/deshabilitar-el-inicio-automatico-de-aplicaciones-en-windows-c42016l/
---

La mayoría de los ordenadores que me traen a revisar o formatear tardan demasiado tiempo en iniciar, esto se debe (entre otras cosas) a que muchos programas agregan una cadena al registro para ejecutarse al iniciar [Windows](https://es.wikipedia.org/wiki/Microsoft_Windows) (por ejemplo [Messenger](https://es.wikipedia.org/wiki/MSN_Messenger)).  
  
Esto lo podemos resolver de 2 formas.  
  

## 1\. MsConfig

  
  
Vamos a **_Inicio>Ejecutar (win+r)_** y escribimos "**msconfig**", nos saldrá un cuadro de dialogo como este:  
  

![](https://www.cristalab.com/images/tips/hack/ini-win/MsConfig.jpg)

  
  
En la pestaña de Inicio (Startup) desmarcamos las casillas de los programas que no queremos que inicien automáticamente, presionamos Aceptar, y nos pedirá reiniciar.  
  
Al hacerlo nos saldrá un cuadro indicándonos que hemos modificado **MsConfig**, marcamos la casilla de "_No volver a mostrar este mensaje_" y hacemos click en Aceptar.  
  

## 2\. Regedit

  
  
Yo recomiendo este método ya que no tenemos que reiniciar.  
  
Vamos a **_Inicio>Ejecutar_** y escribimos "regedit", aparecerá el editor del registro de Windows, en el cual buscaremos la cadena "**HKEY\_LOCAL\_MACHINE/SOFTWARE/Microsoft/CurrentVersion/Run**".  
  

![](https://www.cristalab.com/images/tips/hack/ini-win/Regedit.jpg)

  
  
Aquí simplemente borramos la ruta del archivo (por ejemplo borramos "**C:/Program Files/YzDock/YzDock.exe**", eso hará que _YzDock.exe_ no se inicie junto con Windows).  
  
Incluso tu puedes agregar tus propios programas para que se inicien automáticamente haciendo esto:  
  
En el editor del registro en la parte de la ruta del programa hacemos click derecho y seleccionamos "**Nuevo>Cadena de Valores**" (O algo asi, yo uso Win en Ingles ![^^](/foros/images/smiles/icon_miau.gif) ), después damos click derecho en el valor recién creado y seleccionamos "Modificar" en donde deberás poner la ruta del programa o archivo que quieres que inicie automáticamente.  
  
Espero les sirva y cualquier duda aquí en el foro.