---
title: "Detectar click derecho en Flash con ASnative"
author: unknown
date: 2006-11-12
category: flash-basico
categoryName: "Flash Básico"
views: 23646
originalUrl: https://www.cristalab.com/tutoriales/detectar-click-derecho-en-flash-con-asnative-c30826l/
---

Recurriendo a una función "secreta" de Actionscript, ASnative, podemos saber si un usuario dio click derecho sobre nuestra película. Funciona en Flash 8 o inferior.  

**Código :**

```
this.onEnterFrame = function(){
   if ( ASnative(800, 2)(2)){
      trace("has pulsado el botón derecho");
   }
};
```

Si cambiamos el 2 por el 1 las acciones las atrapa el botón izquierdo y si lo cambiamos por 4 puede atrapar el botón del medio. ![^^](/foros/images/smiles/icon_miau.gif)