---
title: "Implementar fácil trace en Flex con Alert"
author: unknown
date: 2008-01-30
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 26675
originalUrl: https://www.cristalab.com/tutoriales/implementar-facil-trace-en-flex-con-alert-c51816l/
---

Cuando uno empieza en Flex, lo primero que se extraña es el querido _trace("Hola Mundo");_ del mundo de Flash. Ya que en flex no es fácil utilizar el trace, toca activar modos de depuración o utilizar el Alert con:  
  

**Código :**

```
import mx.controls.Alert;
Alert.show("Hola Mundo"))
```

  
  
Hasta ahí todo bien. Pero el Alert tiene dos problemas, que cuando se utiliza intensivamente para probar cosas, suelen irritar bastante.  

1.  Toca utilizar Alert + show. Con el trace no toca colocar trace.show("Hola Mundo"). Molesto  
    
2.  Si lo que uno quiere mostrar no es un String, entonces toca colocar

**Código :**

```
Alert.show(new String(loQueSea));
```

  
Con el trace no toca colocar eso. El no discrimina objetos de cadenas.  
  
Lo ideal seria que en Flex uno pudiera utilizar el trace como en Flash, pero que apareciera un Alert. Probé una manera para lograr esto, y para mi sorpresa funciono. Solo toca escribir esta función.  

**Código :**

```
private function trace(texto:Object):void
{
    Alert.show(new String(texto))
}
```

  
Y luego, utilizamos en donde necesitemos.  

**Código :**

```
trace("Hola Mundo");
```

  
o para ver propiedades de objetos  

**Código :**

```
trace(objeto.propiedad);
```

  
Y ya está. Funciona!!!. Pensaba que iba a dar conflicto pero sorprendentemente no me dio error.