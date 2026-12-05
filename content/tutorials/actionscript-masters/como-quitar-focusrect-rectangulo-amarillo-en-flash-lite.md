---
title: "Como quitar focusRect (rectangulo amarillo) en Flash Lite"
author: Elecash
date: 2008-12-11
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 16931
originalUrl: https://www.cristalab.com/tutoriales/como-quitar-focusrect-rectangulo-amarillo-en-flash-lite-c65543l/
---

El focusRect es un rectángulo de color amarillo bastante odioso que aparece cuando hacemos tabulador en un player web o navegamos con las flechas en una aplicación [Flash Lite](https://www.cristalab.com/tags/flashlite/) en un teléfono móvil.  
  
La apariencia normal de este molesto cuadro es la siguiente:  
  

![](https://www.cristalab.com/images/tips/flashlite/focusrect/focusrect01.jpg)

  
Lo bueno de esto, es que con una simple línea podemos acabar con semejante aberración contra el diseño.  

**Código :**

```
_focusrect = _global._focusrect = false;
```

  
Y listo, fuera rectángulos amarillos.  
  

![](https://www.cristalab.com/images/tips/flashlite/focusrect/focusrect02.jpg)

  
Deu!! ![^^](/foros/images/smiles/icon_miau.gif)