---
title: "Colores aleatorios en objetos de Flash con Actionscript"
author: unknown
date: 2006-12-03
category: flash-basico
categoryName: "Flash Básico"
views: 27039
originalUrl: https://www.cristalab.com/tutoriales/colores-aleatorios-en-objetos-de-flash-con-actionscript-c31870l/
---

Lo primeros que tenemos que hacer antes de programar es crear un clip de pelicula llamado _cuadro_. En el dibujaremos un cuadro cualquiera con algún relleno. Luego crearemos un boton cualquiera, lo llamaremos _boton_ como nombre de instancia.  
  
En la primera parte del código lo que hacemos es crear una función llamada _coloraleatorio_.  
En esta función lo que hacemos es crear un color aleatorio que después asignaremos al objeto _cuadro_.  
  
La ultima parte del código, hace que cada vez que se presiona el _boton_ se ejecuta la función _coloraleatorio_ cambiando de color.  

**Código :**

```
coloraleatorio = function (){
   micolor = Math.round( Math.random()*0xFFFFFF );
   miobjeto = new Color (_root.cuadro);
   miobjeto.setRGB(micolor);
}
coloraleatorio();
boton.onRelease=function(){
   coloraleatorio();
}
```

  
Espero que os sirva ![:lol:](/foros/images/smiles/icon_lol.gif) .