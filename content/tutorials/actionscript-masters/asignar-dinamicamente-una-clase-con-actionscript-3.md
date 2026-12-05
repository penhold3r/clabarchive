---
title: "Asignar dinámicamente una clase con Actionscript 3"
author: Juanlu_001
date: 2008-12-24
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 14766
originalUrl: https://www.cristalab.com/tutoriales/asignar-dinamicamente-una-clase-con-actionscript-3-c66171l/
---

Podría darse el caso que quisiéramos, en función de una entrada del usuario o cualquier cosa, crear diferentes objetos, instancias de clases distintas. Podríamos hacer esto de diversas maneras: tal vez un switch, o algo por el estilo, pero hay una manera mucho más práctica y que puede dar mucho juego.  
  
Supongamos que tengo una película con dos símbolos: un cuadrado y un triángulo, cada uno de los cuales tiene como clase base Forma y como clase individual Cuadrado y Triangulo, respectivamente (no me hizo falta romperme mucho la cabeza). Por ejemplo, el usuario tiene que decidir si quiere añadir un cuadrado o un triángulo al escenario. Yendo a lo fundamental:  
  

**Código :**

```
import clases.Forma;
var choice:String; // Esta será la elección del usuario
var Clase:Class = getDefinitionByName (choice) as Class; 
// Esta es la línea clave; se define una variable
// con la clase Class y mediante la functión
// getDefinitionByName que recibe una cadena
// obtenemos una referencia a la clase deseada
var forma:Forma = new Clase();
// Y esta es la magia del truco :)
// La variable, de todas maneras, siempre ha de ser
// de una superclase de la clase elegida
addChild (forma);
```

  
  
Es muy general, pero sé que dará grandes ideas; a mí me sacó de un aprieto ![:)](/foros/images/smiles/icon_happy.gif)  
  
¡Saludos!