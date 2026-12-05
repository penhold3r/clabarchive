---
title: "Desplazar un MovieClip sobre un gráfico con hitTest()"
author: HernanRivas
date: 2007-06-10
category: flash-basico
categoryName: "Flash Básico"
views: 24583
originalUrl: https://www.cristalab.com/tutoriales/desplazar-un-movieclip-sobre-un-grafico-con-hittest-c40675l/
---

Este es el resultado de 5 minutos de experimentación en Flash, **un MovieClip que camina por los bordes de un dibujo**. Aunque se adapta bastante bien a cualquier situación, es experimental y aún surgen un par de errores molestos que se pueden corregir sin demasiada dificultad.  
  

   

  
  
El funcionamiento es sumamente simple: Al presionar las flechas no movemos la caja sino 2 puntos (invisibles). Estos puntos se ubican en la siguiente posición posible hacia arriba o hacia abajo en la dirección deseada.  
  
Usando algo de [trigonométrica](https://www.cristalab.com/tutoriales/177/trigonometria-en-flash-y-clases) [básica](https://www.cristalab.com/tutoriales/18/trigonometria-basica-en-flash), colocamos la caja a la mitad de camino entre los puntos con un ángulo igual al ángulo formado por estos puntos.  
  
Para evitar errores que congelen el procesador, empleo **for()** y no **whiles** para realizar los **hitTests** que determinan la siguiente posición posible.  
  
El resultado es aceptablemente bueno, considerando la simpleza y la escasa cantidad de recursos que emplea. Igualmente, es muy mejorable.  
  
[Éste es el .fla](https://www.cristalab.com/images/tips/actionscript/linea-hittest/caminabordesru2.fla)  
  
Njoy!