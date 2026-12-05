---
title: "Crear una animación de forma con guía de movimiento en Flash"
author: Siriö
date: 2008-12-14
category: flash-basico
categoryName: "Flash Básico"
views: 47768
originalUrl: https://www.cristalab.com/tutoriales/crear-una-animacion-de-forma-con-guia-de-movimiento-en-flash-c65685l/
---

En este [tip](https://www.cristalab.com/tips/) sencillo explicaré cómo para realizar una animación para cambiar la forma de un objeto y moverlo a lo largo del escenario en Adobe [Flash](https://www.cristalab.com/tips/tags/flash) CS3. Es un tip básico para los novatos iniciados en Flash.  
  

## La Forma

  
No, esto no es el grupo francés, en este caso se crea un Clip de Película con la animación por forma, es decir, dibujamos dentro del clip un [rectángulo, ovalo o poliedro](https://www.cristalab.com/flash/dibujar-circulos-ovalos/), una forma abstracta, la silueta de mi pareja (Ojo con eso) y otros que se les ocurran.  
  
Se puede editar a su vez los cambios de colores, un poco de conocimiento de colorimetría para ir cambiando los colores entre [aspecto radial y lineal](https://www.cristalab.com/flash/transformar-rellenos-degradados/) de manera continua y sincronizada.  
  

## Guía de Movimiento

  
Una vez terminada la forma en el clip de película, se procede a la Interpolación por forma (Insertar > Línea de Tiempo > Crear [interpolación de forma](https://www.cristalab.com/tutoriales/227/animacion-interactiva-de-morphing-en-flash.html)) y se ejecuta en la línea de tiempo para ver si esto funciona, de lo contrario habrá un fotograma clave vacío, se crearan aquí todos los Fotogramas Claves posibles, entre un fotograma y otro bastante espaciado para diferenciar la transición del cambio de las formas y colores (Fotograma Clave en 1, 15, 30, 48, 64, etc).  
  
Se dirige a [escena 1](https://www.cristalab.com/flash/escenas/) y el Clip se encuentra en la biblioteca, lo arrastramos al escenario y se añade con el icono de _Añadir Guía de movimiento_ para dibujar el trazado del camino.  
  
El trazado debe ser totalmente continuo, porque de esta manera se vinculan todas las curvas sus ángulos y esquinas, si el trazado no es continuo la guía de movimiento no funciona, para eso cuando se selecciona asegúrense de que se marque todo el trazado.  
  
Se puede editar le trazado uniendo las piezas, eliminando un trazado que no esta conectado, mediante la herramienta subselección, o uniendo las esquinas con otras.  
  
Finalmente, creada la [interpolación por guía de movimiento](https://www.cristalab.com/tutoriales/119/interpolacion-de-movimiento-y-guias-en-flash.html) en la [capa](https://www.cristalab.com/flash/capas-layers/) en donde esta nuestro clip de película, se prueba la película y se disfruta de la creación de nuestras formas en movimientos.  
  
Moviéndome con movimiento.  
Saludos, Siriö