---
title: "Adobe Edge, el reemplazo HTML5 de Flash: Cómo programar interactividad"
author: Zguillez
date: 2012-10-08
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 33673
originalUrl: https://www.cristalab.com/tutoriales/adobe-edge-el-reemplazo-html5-de-flash-como-programar-interactividad-c108178l/
---

[Adobe Edge Animate](http://html.adobe.com/edge/animate/) no solo es una aplicación para crear animaciones en HTML5, sino que nos permite generar acciones, interactividad y controla eventos del usuario.  
  
Siguiendo el ejemplo mostrado en el [tutorial anterior](https://www.cristalab.com/tutoriales/introduccion-a-adobe-edge-animate-1-animacion-c108174l/) en el que animamos el logo de Cristalab generando un giro de 360 grados, procederemos a añadirle un poco de [interactividad con Adobe Edge](https://www.cristalab.com/tags/edge/). Concretamente haremos que el logo aparezca fijo y que realice el giro una vez que el usuario pase el cursos sobre él.  
  
Teniendo la animación generada en nuestro timeline el primer paso será hacer que l animación no se reproduzca de entrada. Para ello únicamente aplicaremos una acción de stop(); en el primer fotograma.  
  
Con el cabezal situado en el primer fotograma pulsaremos sobre el icono de acciones situado a la derecha de la capa acciones.  
  

![](http://clabie.com/uploads/5073096b668ad67a6800001c_o.png)

  
  
Esto nos abrirá el panel de acciones. Este panel nos permite añadir de manera rápida atajos a los códigos más básicos. En este caso pulsaremos en el botón "Detener" lo que nos añadirá al panel el código necesario para pausar la animación en ese fotograma.  
  

![](http://clabie.com/uploads/50730981668ad67a6800001d_o.png)

  
  
Podemos añadir interactividad a la animación detectando el paso del cursos sobre un objeto. Pulsaremos el botón derecho del mouse sobre la imagen del logo y en el menú desplegable seleccionaremos "Abrir acciones".  
  

![](http://clabie.com/uploads/5073099b668ad67a6800001e_o.png)

  
  
Volveremos a tener abierto el panel de acciones, pero esta vez aplicadas al objeto. Por lo que en este caso podremos seleccionar un evento como es el "Mouseover".  
  

![](http://clabie.com/uploads/507309b3668ad67a6800001f_o.png)

  
  
Seleccionado el evento asignaremos las acciones arrealizar. Lo que queremos hacer es reproducir la animación.  
  

![](http://clabie.com/uploads/507309e4668ad67a68000022_o.png)

  
  
La última acción a realizar es volver a iniciar la animación una vez finalizada. Para ello moveremos el cabezar al último fotograma y haremos que cuando la animación llegue a ese punto se vuelva al primer fotograma dejando la animación lista para volver a reproducirse.  
  
En el panel de acciones seleccionaremos "Detener en.." y asignaremos el fotograma 1 dentro del código.  
  

![](http://clabie.com/uploads/507310d7668ad67a68000023_o.png)

  
  
En [este enlace](https://www.cristalab.com/images/tips/edge/tip2/tip2.html) podemos comprobar el estado actual de la animación.