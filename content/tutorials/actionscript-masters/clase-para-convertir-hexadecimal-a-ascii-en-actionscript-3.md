---
title: "Clase para convertir Hexadecimal a ASCII en Actionscript 3"
author: unknown
date: 2007-08-23
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 46403
originalUrl: https://www.cristalab.com/tutoriales/clase-para-convertir-hexadecimal-a-ascii-en-actionscript-3-c44481l/
---

Siguiendo con mi trauma sobre [bases](https://www.cristalab.com/tips/41975/conversor-de-bases-numericas-en-actionscript-3) [numéricas](https://www.cristalab.com/tips/44354/convertir-una-cadena-de-texto-a-codigo-binario-en-flash-cs3), les dejo esta clase en [Actionscript 3](https://www.cristalab.com/tips/tags/actionscript_3) que convierte cadenas [Hexadecimales](https://es.wikipedia.org/wiki/Hexadecimal) a [ASCII](https://es.wikipedia.org/wiki/ASCII).  
  

**Código :**

```
package Classes
{
   public class HTA
   {
      private var output:String = "";
      private var inputArray:Array = new Array();
      
      public function toAscii(input:String):String
      {
         output = "";
         inputArray = input.split(" ");
         
         for(var i:int = 0; i < input.length; i ++)
         {
            output += String.fromCharCode(new int("0x" + inputArray[i]).toString(10));
         }
         
         return output;
      }
   }
}
```

  
  
**Importante.**  
**Antes de utilizar el ejemplo toma en cuenta que:**  
1.Sólo hay **UN** campo de texto de entrada. (Input).  
2.Debes escribir cada caracter en Hexadecimal **seguido de un espacio**. Por ejemplo:  
La cadena Hexadecimal 43 72 69 73 74 61 6C 61 62, regresa "Cristalab", si la introduces sin espacios no regresará nada.  
3.Para obtener la cadena en ASCII presiona la tecla ENTER después de introducir la cadena en Hexadecimal, no hay ningun botón.  
  
Si no sabes nada de Hexadecimal y quieres comprobar el ejemplo puedes checar una tabla [aquí](http://publib.boulder.ibm.com/infocenter/pseries/v5r3/index.jsp?topic=/com.ibm.aix.commadmn/doc/commadmndita/conversion_table.htm).  
Puede regresar cualquier caracter desde el 20 (aunque es un espacio y no se verá) hasta el 7E, ambos números hexadecimales.