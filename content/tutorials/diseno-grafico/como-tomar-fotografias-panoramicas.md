---
title: "Cómo tomar fotografías panorámicas"
author: susomartinez
date: 2008-06-18
category: diseno-grafico
categoryName: "Diseño gráfico"
views: 128466
originalUrl: https://www.cristalab.com/tutoriales/como-tomar-fotografias-panoramicas-c245l/
---

En este tutorial explicaremos las formas de hacer un panorama esférico en función de la técnica y equipo utilizado:

![](/images/tutos/fotografiaEsferica/camara.png)

## ¿Qué necesitamos?

![](/images/tutos/fotografiaEsferica/camara2.png)  

*   Cámara compacta: Nikon 8700
*   Lente: convertidor de ojo de pez Nikon FC-E9
*   Acoplador de lente: Nikon UR-E12
*   Cabezal rotatorio: Agnos M-rotator-b
*   Trípode

Para realizar un [imagen panorámica](https://es.wikipedia.org/wiki/Imagen_panorámica) con este equipo, vamos a capturar 3 imágenes completamente circulares, realizando una toma cada 120º con los mismos parámetros para cada una.

Aquí tenemos las imágenes:

![](/images/tutos/fotografiaEsferica/norea1.png)  
Toma 1

![](/images/tutos/fotografiaEsferica/norea2.png)  
Toma 2

![](/images/tutos/fotografiaEsferica/norea3.png)  
Toma 3

Una vez descargadas en el ordenador vamos a unir las imágenes con el fin de obtener una imagen _equirectangular_ que es como se domina el archivo resultante que interpreta los visores de fotografía esférica: devalvr, flash, quicktime, etc.

Vamos a unir estas 3 imágenes para componer el panorama.

Para la unión de las imágenes utilizaremos [Ptgui](http://www.ptgui.com/) (versión 7 o mayor), este es uno de los programas de creación de panoramas más utilizado, aunque existen muchos [otros](https://www.cristalab.com/blog/32785/media-temple-y-porque-apesta-grid-server-).

Al abrir el programa aparece una ventana que se denomina _Panorama editor_. Si no se activa, la podemos abrir desde la barra de herramientas _Tools-Panorama Editor_ o con el atajo de teclado Ctrl+E:

![](/images/tutos/fotografiaEsferica/ptgui1.png)  

En esta ventana seleccionaremos el tipo de proyección _spherical: 360x180 equirectangular_ o utilizando el atajo de teclado Ctrl+Alt+S.

![](/images/tutos/fotografiaEsferica/ptgui2.png)  

El paso siguiente es cargar las imágenes desde su destino:

![](/images/tutos/fotografiaEsferica/ptgui-f1.png)  

Cargadas las imágenes se abre la ventana _Camera/lens data_, hacemos clic en Cancel e introducimos los siguientes datos, en el apartado situado a la izquierda denominado _Cámara/lens parameters_ desactivando al opción Automatic:

![](/images/tutos/fotografiaEsferica/ptgui-f2.png)  

Por encima de la pestaña que utilizamos para cargar nuestras imágenes _1.Load images_, tenemos otras tres, hacemos clic sobre _Crop_ y ajustamos la circunferencia para delimitar los bordes de foto. Clic en la pestaña de la derecha _apply to all images_, para aplicar los mismos parámetros a las otras dos.

![](/images/tutos/fotografiaEsferica/ptgui-f3.png)  

Clic sobre _Project Assistant_ para volver a la ventana principal. Ahora presionamos en _2.Align imágenes_ automáticamente se abrirá la ventana de _Panorama Editor_ con el panorama en formato _equirectangular_.

![](/images/tutos/fotografiaEsferica/ptgui-f4.png)  

Pero para comprobar si las uniones están bien hechas, recurriremos a la opción _Preview_, que al hacer clic sobre ella, lanzará el panorama en el visor de QuickTime (evidentemente es necesario tener este visor instalado).

![](/images/tutos/fotografiaEsferica/ptgui-f5.png)  

Navegando por el panorama podemos detectar si existen zonas mal unidas. En este caso tenemos una manera para ajustar las uniones. Clic sobre _Control point assistant…_ para insertar nuevos puntos de control que nos ayuden a mejorar el resultado final.

![](/images/tutos/fotografiaEsferica/ptgui-f6.png)  

Probamos de nuevo y si el resultado nos convence, generamos la imagen _equirrectangular_ final. Click en _3.Create Panorama_ e introducimos los parámetros de salida para el archivo final que vamos a crear.

![](/images/tutos/fotografiaEsferica/ptgui-f7.png)  

Aquí está la imagen equirectangular final:

![](/images/tutos/fotografiaEsferica/equi.png)  

Aqui la vemos en Adobe Flash (versión 9)