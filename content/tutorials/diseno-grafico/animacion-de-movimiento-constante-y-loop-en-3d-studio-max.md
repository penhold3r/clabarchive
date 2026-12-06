---
title: "Animación de movimiento constante y loop en 3D Studio Max"
author: CarlosRuminott
date: 2008-09-16
category: diseno-grafico
categoryName: "Diseño gráfico"
views: 87353
originalUrl: https://www.cristalab.com/tutoriales/animacion-de-movimiento-constante-y-loop-en-3d-studio-max-c61091l/
---

En este [tip](https://www.cristalab.com/tips/) mostraré como de realizar movimientos, del tipo loop, ping-pong y otros en [3d](https://www.cristalab.com/tips/tags/3d) Max, gracias a **Parameter Curve out - of – Range Types**. Esto puede ser de gran ayuda al realizar una animación compleja, que necesite que ciertas partes se repitan de forma constante, sin afectar los demás objetos.  
  
En **3d Max** existe una línea de tiempo para animar (como en [Flash](https://www.cristalab.com/tips/tags/flash) o [Premier](https://www.cristalab.com/tutoriales/236/crear-dvd-con-adobe-premiere-pro.html)), pero no es la única forma de lograr que un objeto se mueva. También existe un _editor de curvas_, que en este caso, nos ayudará a la realización de un loop o movimiento constante.  
  

## Primer paso

  
  
Creamos un objeto, en mi caso un cubo. Lo seleccionamos, y presionamos **Auto Key** para que al movernos en la línea de tiempo, y mover el objeto, nos genere los fotogramas. Nos ubicamos en el fotograma 50 y desplazamos el cubo en la dirección que sea. Automáticamente se genera el fotograma clave:  
  

![](https://www.cristalab.com/images/tips/3dmax/range-types/img1jp0.jpg)

  

Imagen de cubo y Auto Key

  
  
Si presionan _play_, verán que ya tenemos una mini-animación. Entonces, ya tenemos lo principal para generar un loop, repetición relativa y demás.  
  
Presionamos nuevamente _Auto Key_, para no modificar sin querer nuestra animación.  
  

## Creación del loop y repetición relativa

  
  
Seleccionamos el objeto animado y hacemos click derecho para abrir el menú contextual, y nos dirigimos a **curve editor** (editor de curvas). Les aparecerá una ventana como la siguiente:  
  

![](https://www.cristalab.com/images/tips/3dmax/range-types/img2ei1.jpg)

  

Imagen del editor de curvas

  
  
En la gráfica, se ven unas líneas unidas por vectores, donde los vectores vendrían a ser los fotogramas, y la línea, la curva que representa el movimiento. Además, las líneas representan los movimientos en **z**, **x** e **y** respectivamente.  
  
Nos dirigimos al botón: **Parameter Curve out - of – Range Types**  

  
![](https://www.cristalab.com/images/tips/3dmax/range-types/img3un1.jpg)

  

Imagen del botón

  
  

### Aquí nos salen varias opciones para crear:

  

  
*   Constant (por defecto)  
    
*   Cycle  
    
*   Loop  
    
*   Ping Pong  
    
*   Linear  
    
*   Relative Repeat  
    

  
  

![](https://www.cristalab.com/images/tips/3dmax/range-types/img4hp9.jpg)

  

Imagen de la ventana

  
  
Y simplemente con **presionar el grafico** y darle al botón **OK**, se genera. Los gráficos son muy ilustrativos, y aquí les dejo unos ejemplos de los que para mí, son mejores.  
  

#### Loop

  

   

  
  

#### Relative Repeat

  

   

  
  

#### Ping Pong