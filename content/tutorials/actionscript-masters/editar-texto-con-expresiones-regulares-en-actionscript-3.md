---
title: "Editar texto con expresiones regulares en Actionscript 3"
author: Zguillez
date: 2009-01-10
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 14345
originalUrl: https://www.cristalab.com/tutoriales/editar-texto-con-expresiones-regulares-en-actionscript-3-c66816l/
---

La clase String dispone de un método **replace()** que nos permite reemplazar parte del texto por otro. Esto nos puede resultar muy útil no solo para editar campos de texto grandes, si no para realizar simples acciones de programación.  
  
Un ejemplo podría ser utilizar este método para saber el ID del botón que ejecutó una acción. Por ejemplo, tenemos una serie de botones con un nombre secuencial que todos ejecutan la misma acción, pero que debe pasar como parámetro el numero de la secuencia para ejecutar la acción de manera diferente.  
  

**Código :**

```
boton1.addEventListener(MouseEvent.CLICK, onClickBoton);
boton2.addEventListener(MouseEvent.CLICK, onClickBoton);
boton3.addEventListener(MouseEvent.CLICK, onClickBoton);
//etc..

function onClickBoton(e:Event):void
{
   var id:uint = uint(e.target.name.replace(RegExp(/boton/), ""));   
   trace("me clicó el botón numero " + id);
}
```

  
  
Dando uso de las [expresiones](https://www.cristalab.com/tips/expresiones-regulares-en-actionscript-3.-tip-1-c30867l/) [regulares](https://www.cristalab.com/tips/expresiones-regulares-en-actionscript-3-tip-2-c30909l/) se crea un patrón que le dice al método replace() que sustituya el texto "boton" del nombre del botón por nada, con lo que nos quedamos solo con el numero de la secuencia... A partir de ahi ejecutamos las acciones que queramos.  
  
Otro ejemplo de uso práctico de método es editar partes de direcciones URL. Por ejemplo, tenemos una serie de archivos XML situados en diferentes carpetas con la misma estructura:  
  
http://www.dominio.com/usuarios/1320/datos/archivo.xml  
http://www.dominio.com/usuarios/1321/datos/archivo.xml  
http://www.dominio.com/usuarios/1322/datos/archivo.xml  
etc..  
  
En este caso podríamos tener un URL genérica de acceso global definiendo que esa carpeta en concreto será variable:  
  

**Código :**

```
private var _xmlURL:String = "http://www.dominio.com/usuarios/#id#/datos/archivo.xml"
```

  
  
Y para utilizar esta url, unicamente sustituiremos el nombre de la carpeta por la que necesitemos en cada llamada.  
  

**Código :**

```
_urlRequest.url  = Global.getXmlURL().replace(RegExp(/#id#/), _id);
```

  
  
Donde "getXmlURL" es un getter de la clase donde guardamos los datos globales que nos devuelve la cadena de texto, y "\_id" es la variable que define el nombre de la carpeta real.  
  
Espero les sea útil ![;)](/foros/images/smiles/icon_wink.gif)