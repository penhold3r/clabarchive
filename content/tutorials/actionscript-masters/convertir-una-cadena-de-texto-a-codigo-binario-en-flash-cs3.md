---
title: "Convertir una cadena de texto a código binario en Flash CS3"
author: unknown
date: 2007-08-21
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 41869
originalUrl: https://www.cristalab.com/tutoriales/convertir-una-cadena-de-texto-a-codigo-binario-en-flash-cs3-c44354l/
---

En este [tip](https://www.cristalab.com/tips) crearemos un conversor de una cadena de texto a sistema [binario](https://es.wikipedia.org/wiki/Binario).  
  
Abrimos Flash CS3, abrimos un documento nuevo de [ActionScrip 3](https://www.cristalab.com/tips/tags/actionscript_3) y creamos nuestra interface, la cual tendrá dos campos de texto, uno de entrada llamado **inputField** y otro dinámico llamado **outputField**.  
Asimismo contendrá un botón llamado **convertBtn**, convertimos todo en un sólo Movieclip y lo nombramos **main**.  
  
En el primer fotograma colocaremos éste código:  

**Código :**

```
include "StringToBinary.as";
```

  
  
Despues creamos un nuevo documento Actionscript y lo guardamos como STB.as.  
Este archivo contendrá la clase.  
  

**Código :**

```
package Classes
{
   public class STB
   {
      public var output:String = "";//Esta variable guarda los resultados del loop.
      
      public function toBinary(input:String):String//Esta variable será la cadena a convertir
      {
         output = "";//Reestablecemos output para cuando se ejecute la función otravez
//Este loop toma cada letra de una por una convirtiendola en el código de la letra y despues en binario
         for(var i:int = 0; i < input.length; i ++)
         {                                                   
            output += input.charCodeAt(i).toString(2) + " ";
         }
         
         return output;
      }
   }
}
```

  
  
Creamos otro archivo al que llamaremos **StringToBinary.as** y guardamos.  
  

**Código :**

```
import Classes.STB;

var stbObject:STB = new STB();//Creamos el objeto StringToBinary

function convert(event:MouseEvent):void//Función que llama la clase
{
   if(main.inputField.text != "")
   {
      main.outputField.text = stbObject.toBinary(main.inputField.text);
   }
}

main.convertBtn.addEventListener(MouseEvent.CLICK, convert);//Asignamos la función al botón

//Asignamos la función a la tecla Enter.

function catchEnter(event:KeyboardEvent):void
{
   if(event.keyCode == Keyboard.ENTER && main.inputField.text != "")
   {
      main.outputField.text = stbObject.toBinary(main.inputField.text);
   }
}

stage.addEventListener(KeyboardEvent.KEY_DOWN, catchEnter);
```

  
  
Con eso terminamos, he aquí el ejemplo: