---
title: "Eliminar dobles saltos de línea en XML con actionscript 3"
author: penHolder
date: 2009-02-28
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 19734
originalUrl: https://www.cristalab.com/tutoriales/eliminar-dobles-saltos-de-linea-en-xml-con-actionscript-3-c69506l/
---

Cuando en [Flash](https://www.cristalab.com/tips/tags/flash) cargamos un [XML](https://www.cristalab.com/tags/xml/) donde los textos contienen saltos de línea, se duplican los saltos. Osea que si en el [XML](https://www.cristalab.com/tags/xml/) hemos puesto dos líneas separadas por un salto, en Flash nos aparecen separadas por dos.  
  
La solución es muy simple:  

**Código :**

```
var texto:String;
texto.split("\n").join("");
```

  
  
la variable _texto_ es la que recibirá el contenido del [XML](https://www.cristalab.com/tags/xml/).