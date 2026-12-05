---
title: "Obtener la resolución de pantalla en Flash"
author: Blackdragon
date: 2007-03-31
category: flash-basico
categoryName: "Flash Básico"
views: 29289
originalUrl: https://www.cristalab.com/tutoriales/obtener-la-resolucion-de-pantalla-en-flash-c37124l/
---

Este tip mostrará una manera sencilla de recuperar la resolución que tiene actualmente nuestra pantalla con [actionscript](https://www.cristalab.com/tips/tags/actionscript). Para ello abriremos un **documento nuevo** en [Flash](https://www.cristalab.com/tips/tags/flash) y crearemos un símbolo de tipo **Botón** (Ctrl + F![8)](/foros/images/smiles/icon_cool.gif) y ahí colocamos un cuadro el cual va a ser nuestro botón. Que no se nos olvide cambiar el **nombre de instancia** del símbolo, para nuestro ejemplo le daremos el nombre de instancia "boton".  
  
Luego volvemos a la escena y en la **ventana de Acciones** escribimos el siguiente código:  
  

**Código :**

```
boton.onRelease = function(){
   anchoPixeles=System.capabilities.screenResolutionX;
   altoPixeles=System.capabilities.screenResolutionY;
   trace(anchoPixeles);
   trace(altoPixeles);
}
```

  
  
Cómo resultado de los **trace()** se mostrará en el **panel Salida** la resolución actual de nuestra pantalla, en mi caso me salió:  
  

  
1024  
768  

  
  
Obetener esta información nos será útil en el caso de querer realizar un [diseño líquido](https://www.cristalab.com/blog/34147/fallos-miserables-del-disenyo-web-liquido-y-elastico) para nuestra página web.  
  
Espero les haya servido... ![:wink:](/foros/images/smiles/icon_wink.gif)