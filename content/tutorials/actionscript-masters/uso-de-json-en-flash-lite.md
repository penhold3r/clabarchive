---
title: "Uso de JSON en Flash Lite"
author: Elecash
date: 2009-01-29
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 13358
originalUrl: https://www.cristalab.com/tutoriales/uso-de-json-en-flash-lite-c67887l/
---

Los que trabajamos con Flash Lite sabemos los grandes problemas que hay a la hora de utilizar XMLs e intentar liberar memoria.  
  
Como alternativa podemos usar [JSON (JavaScript Object Notation)](https://es.wikipedia.org/wiki/JSON), un sistema de intercambio de archivos basado en JavaScript que se puede utilizar en reemplazo a XML.  
  
Las ventajas de JSON enfrente a XML cuando trabajamos con Flash Lite son:  

  
*   Se carga como un archivo de datos y se guarda en un string.  
    
*   Podemos convertirlo en objeto con un parseador.  
    
*   Gracias a que es un objeto y un string, podemos liberarlo fácilmente de la memoria.  
    

  
La gran desventaja es que el parseo se hace en cliente pero he hecho pruebas y lleva unos pocos milisegundos, generalmente menos de 100ms, con lo que estamos ante unos tiempos muy aceptables.  
  
La sintaxis es bastante fácil, por ejemplo, esto sería un archivo XML:  
  

**Código :**

```
<config>
   <item>
      <nombre>Pepito</nombre>
      <apellidos>Grillo</apellidos>
      <edad>120</edad>
   </item>
   <item>
      <nombre>Matusalen</nombre>
      <apellidos>McKenzie</apellidos>
      <edad>4000</edad>
   </item>
</config>
```

  
  
Y esta su versión en JSON:  
  

**Código :**

```
{ "config":
   { "item":
      [
      {
         "nombre" : "Pepito",
         "apellidos" : "Grillo",
         "edad" : "120"
      },
      {
         "nombre" : "Matusalen",
         "apellidos" : "McKenzie",
         "edad" : "4000"
      }
      ]
   }
}
```

  
  
De esta forma podríamos cargar un archivo JSON y parsearlo con una [clase JSON.as de código abierto](http://json.org/json.as) que nos dan en la [web oficial de JSON](http://json.org/).  
  

**Código :**

```
import mx.utils.Delegate;

var oResult:Object;
var dataLoader:LoadVars;
dataLoader = new LoadVars();
dataLoader.onLoad = Delegate.create(this, onLoadData);
dataLoader.sendAndLoad("ot.txt", dataLoader, "POST");

function onLoadData():Void
{
   trace("BEGIN :: " + getTimer());
   var json:JSON = new JSON();
   var jsonStr:String = dataLoader.toString();
   jsonStr = unescape(jsonStr.split("=&onLoad=[type Function]")[0]);
   
   
   oResult = json.parse(jsonStr);
   
   for (var i=0; i<oResult.config.item.length; i++)
   {
      trace("nombre: " + oResult.config.item[i].nombre);
      trace("apellidos: " + oResult.config.item[i].apellidos);
      trace("edad: " + oResult.config.item[i].edad);
      trace("=========================");
   }
   
   dataLoader = null;
   
   trace("END :: " + getTimer());
}
```

  
  
Fácil de usar, ligero y perfecto para aplicaciones Flash Lite.  
  
En BlocketPc publiqué un [análisis sobre lo que ocupa en memoria XML y JSON](http://www.blocketpc.com/2009/01/25/json-vs-xml-en-flash-lite-fight/), así como unos [ejemplos de descarga](http://www.blocketpc.com/descargas/jsonvsxml.rar) que son un buen complemento a este tip ![;)](/foros/images/smiles/icon_wink.gif)  
  
Un saludo!