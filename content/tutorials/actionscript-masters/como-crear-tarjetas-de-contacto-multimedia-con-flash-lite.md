---
title: "Cómo crear tarjetas de contacto multimedia con Flash Lite"
author: Elecash
date: 2008-08-04
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 21539
originalUrl: https://www.cristalab.com/tutoriales/como-crear-tarjetas-de-contacto-multimedia-con-flash-lite-c59438l/
---

Si una cosa buena tiene [Flash Lite](https://www.cristalab.com/tips/tags/flashlite), es que como [Flash](https://www.cristalab.com/tips/tags/flash), es bonito y se pueden crear contenidos animados muy fácilmente. Gracias a ello podemos crear una tarjeta de contacto multimedia para nuestros clientes de una manera muy sencilla.  
  
Veamos cómo crear una tarjeta multimedia con tres sencillos pasos:  
  
1\. Creamos un diseño a nuestro agrado, con las animaciones que queramos.  
  

![](http://www.elecash.org/noweb/disenyo.png)

  
  
2\. Ponemos un botón con nombre de instancia contact\_btn y añadimos este código en un fotograma del Escenario.  
  

**Código :**

```
//Activamos la vista en fullscreen
fscommand2("fullscreen", "true");
//Quitamos el focusrect de los botones de toda la película
_focusrect = false;

contact_btn.onPress = function()
{
   //Enviamos el mensaje
   var mensaje:String = "sms:600843203?body=Please, contact me.";
   getURL(mensaje);
}
```

  
  
3\. Publicamos para **Flash Lite 2.0** y **ActionScript 2.0**, cambiando la opción de Local Playback Security a Network access only. Esto es importante para que funcione correctamente con el SandBox de seguridad de Flash Lite 3.  
  

![](https://www.cristalab.com/images/tips/flashlite/tarjeta-multimedia/exportar.png)

  
  
Y ya podemos ver los resultados en Device Central y pasar nuestro archivo .swf a la carpeta Others de nuestro teléfono.  
  

![](http://cristalab.com/images/tips/flashlite/tarjeta-multimedia/resultado.png)

  
  
Esta tarjeta se la podremos enviar a nuestros clientes y contactos a través de MMS y Bluetooth, lo que la convierte en una herramienta perfecta de imagen de marca y nos ahorra un montón de dinero creando tarjetas impresas.  
  
Descargar los archivos de [tarjeta multimedia en Flash Lite](https://www.cristalab.com/images/tips/flashlite/tarjeta-multimedia/tarjeta.rar)  
  
Un saludo!! ![^^](/foros/images/smiles/icon_miau.gif)