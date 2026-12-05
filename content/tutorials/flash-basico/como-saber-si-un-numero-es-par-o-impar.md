---
title: "Cómo saber si un numero es par o impar"
author: Cep
date: 2006-06-24
category: flash-basico
categoryName: "Flash Básico"
views: 140028
originalUrl: https://www.cristalab.com/tutoriales/como-saber-si-un-numero-es-par-o-impar-c25098l/
---

Si alguna ves te lo has preguntado, pues he aqui la respuesta jeje ![xD](/foros/images/smiles/icon_lol.gif) ![:P](/foros/images/smiles/icon_razz.gif)  
  
(Codigo en Flash, adaptable a C++ u otros lenguajes similares)  

**Código :**

```
function esPar(num:Number):Boolean{ return !(num%2); }
```

  
  
¿Cómo se usa?  
  

**Código :**

```
var num:Number = 159;
var par:Boolean = esPar(num);
trace(par); //false
//-------
var num:Number = 2;
var par:Boolean = esPar(num);
trace(par); //true
```

  
  
Saludos!! ![^^](/foros/images/smiles/icon_miau.gif)