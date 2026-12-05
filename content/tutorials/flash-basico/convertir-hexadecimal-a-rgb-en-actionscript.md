---
title: "Convertir hexadecimal a RGB en Actionscript"
author: unknown
date: 2007-09-17
category: flash-basico
categoryName: "Flash Básico"
views: 23423
originalUrl: https://www.cristalab.com/tutoriales/convertir-hexadecimal-a-rgb-en-actionscript-c45726l/
---

Algunas veces tenemos la necesidad de cambiar un color hexadecimal a RGB (Red, Green, Blue). Para hacerlo podemos utilizar el siguiente código:  

**Código :**

```
var input:String = "000000"; //Esta es la cadena hexadecimal que se convertirá.
var output:String = "";
var temp:int; //Estas variables se pueden cambiar por un array (hice esto rápido)
var temp2:int;
var temp3:int;

for (var i:int = 0; i < input.length; i++)
{
   temp = parseInt(input.charAt(i), 16);
   i++;
   temp2 = parseInt(input.charAt(i), 16)
   temp3 = (temp * 16) + (temp2 * 1);
   output += new String(temp3) + " ";
}

trace(output); // 0 0 0
```

  
  
He creado un ejemplo: