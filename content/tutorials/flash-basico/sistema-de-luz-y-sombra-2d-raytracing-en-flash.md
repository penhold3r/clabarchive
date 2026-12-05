---
title: "Sistema de luz y sombra 2D (Raytracing) en Flash"
author: HernanRivas
date: 2007-07-25
category: flash-basico
categoryName: "Flash Básico"
views: 40194
originalUrl: https://www.cristalab.com/tutoriales/sistema-de-luz-y-sombra-2d-raytracing-en-flash-c42987l/
---

Este sistema es ideal para los juegos del tipo [survival horror](https://es.wikipedia.org/wiki/Survival_horror) o para simular la línea de visión al estilo [comandos](https://es.wikipedia.org/wiki/Commandos) (en este último caso, hay que ponderar muy bien la cantidad de enemigos y la calidad del hitTest para no lentificar el programa).  
  
_Muevan el personaje con **W** y **S**, con **+** y **\-** modifican la cantidad de muestras y con arriba y abajo la calidad del hitTest. **Tengan en cuenta que sólo calcula la luz al mover el mouse, para no desperdiciar recursos**._  
  

   

  
  
Básicamente, por cada muestra creamos un rayo, verificamos hasta dónde puede ser extendido, almacenamos esas coordenadas y dibujamos un área delimitada por estos puntos.  
  
Nada difícil, pero puede servir para lograr resultados interesantes. **Tanto la calidad como la performance se pueden modificar sin dificultad**.  
  
[Bajar el .fla](https://www.cristalab.com/images/tips/actionscript/Raytracing/Linterna.fla)