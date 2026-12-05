---
title: "Evento doble click en un botón con Actionscript"
author: tomydb
date: 2007-05-29
category: flash-basico
categoryName: "Flash Básico"
views: 27170
originalUrl: https://www.cristalab.com/tutoriales/evento-doble-click-en-un-boton-con-actionscript-c40088l/
---

Mientras buscaba en [google](https://www.google.com) como "emular" el **evento dobleClick** en un botón en [flash](https://www.cristalab.com/tips/tags/actionscript), llegué al [Tutorial del evento doble click en un botón de flash](https://www.cristalab.com/tutoriales/54/tutorial-del-evento-doble-click-en-un-boton-de-flash) que escribió [\_conejo](https://www.cristalab.com/foros/profile.php?mode=viewprofile&u=241). Funciona perfecto, pero me parece demasiado complejo.  
  
Entonces busqué si había algo en [Flashkit](http://www.flashkit.com) y entre las movies, encontre uno que ponía "_True Doble Cick_"... el código es muy sencillo y me pareció bueno postearlo. No se si el del tutorial de \_conejo tendrá alguna ventaja sobre este que encontré, pero igual lo comento:  
  

**Código :**

```
on (release) {
   //en el evento release de cualquier boton
   if (Number(getTimer()-ultimoClick)<500) {
      //el 500 es el tiempo en milisegundos para detectar el doble click
      //Acciones a ejecutar en el dobleClick
   } else {
      ultimoClick = getTimer();
      //Acciones a ejecutar en el Click Simple
   }
}
```

  
  
Eso es todo.  
Espero que les sirva =)  
  
Saludos!