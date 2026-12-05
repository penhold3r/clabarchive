---
title: "Clase para crear CheatCodes y Combos en ActionScript 2"
author: HernanRivas
date: 2007-08-22
category: flash-basico
categoryName: "Flash Básico"
views: 16996
originalUrl: https://www.cristalab.com/tutoriales/clase-para-crear-cheatcodes-y-combos-en-actionscript-2-c44430l/
---

Este [tip](https://www.cristalab.com/tips/) es una extensión de [un tip anterior](https://www.cristalab.com/foros/t32367.html). Básicamente permite agregar de forma muy simple comandos para ser ejecutados cuando el usuario ingrese una serie de letras definidas. En otras palabras, me refiero a los trucos estilo GTA y no al estilo HL.  
  
Ahora, para usarla, la importamos y simplemente creamos un nuevo truco con el método "nuevo" (esta clase **no se instancia**). Para usar el método "nuevo", simplemente pasamos como parámetros el truco como un String y la referencia a la función que queremos que se ejecute cuando el usuario ingrese ese truco (la clase también admite funciones anónimas).  
  
Ahora, un simple ejemplo para ilustrar el funcionamiento de la clase:

**Código :**

```
import hernan.CheatCode;
//
var god_mode:Boolean = false;
god = function () {
   god_mode = !god_mode;
   trace ("god_mode " + ((god_mode)? "on" : "off"));
};

// Ejemplo: usando funciones anónimas
CheatCode.nuevo ("anonima", function (){trace("función anónima ejecutada");});

// Ejemplo: usando funciones normales
CheatCode.nuevo ("god", god);
```

  
Prueben el archivo con **Ctrl + Enter** y tecleen los trucos "god" y "anonima". Como es lógico, se van a ejecutar las funciones correspondientes.  
  
[Descargar la clase](https://www.cristalab.com/images/tips/actionscript/CheatCode/CheatCode.as)