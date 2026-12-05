---
title: "Clase para Contar Palabras en Actionscript 3"
author: unknown
date: 2007-10-03
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 23813
originalUrl: https://www.cristalab.com/tutoriales/clase-para-contar-palabras-en-actionscript-3-c46520l/
---

En este [tip](https://www.cristalab.com/tips/) les mostraré una pequeña Clase en [Actionscript 3](https://www.cristalab.com/tips/tags/actionscript_3) para contar las palabras en un campo de texto.  
  
Este es el código:  

**Código :**

```
package Classes
{
   import flash.text.TextField;
   
   public class CountWords
   {
      private var wordsArray:Array = new Array(); //Array donde se almacenan las palabras.
      private var wordsNumber:String; //Aqui se guarda el número de palabras.
      
      public function count(target:TextField):String //Donde "target" es el nombre de instancia del campo de texto
      {
         wordsArray = target.text.split(" "); //Lo que hace "split()" es dividir un String, usando como separador el contenido de los parentesis.
         wordsNumber = new String(wordsArray.length - 1); //Restamos 1 al numero de palabras, ya que las arrays comienzan a contar desde 0.
         
         return wordsNumber + " Words";
      }
   }
}
```

  
  
Aquí está el ejemplo:  
  

     
_Escribe sobre las lineas, las palabras se contarán automáticamente._