---
title: "Cómo usar las nuevas opciones de animación de Flash CS4"
author: M@U
date: 2008-11-16
category: flash-basico
categoryName: "Flash Básico"
views: 32472
originalUrl: https://www.cristalab.com/tutoriales/como-usar-las-nuevas-opciones-de-animacion-de-flash-cs4-c64294l/
---

En este [tip](https://www.cristalab.com/tips/) pretendo mostrar a fondo la nueva característica de [Flash CS4](https://www.cristalab.com/blog/61334/adobe-flash-cs4-top-8-de-novedades.html), **[la animación basada en objetos](https://www.cristalab.com/blog/61334/adobe-flash-cs4-top-8-de-novedades.html)**.  
  
Retomando, **[en mi Tip anterior](https://www.cristalab.com/tips/62348/motion-presets-reusar-animaciones-en-flash-cs4.html)** mostré el proceso para agregar las **[animaciones](https://www.cristalab.com/tags/animacion/)** predeterminadas de **[Flash](https://www.cristalab.com/tags/flash/)** **[CS4](https://www.cristalab.com/tags/cs4/)**, aprovechando el nuevo modelo basado en los objetos que ofrece.  
  
Bien, se me hizo un par de días semanas tarde pero al fin está listo! Aunque quedó algo extenso...  
  
  
**//-** _OOT_ <-- Object Oriented Tweening !  
  

## Conociendo el espacio de trabajo

  
Antes que nada, considero que es vital conocer el espacio sobre el cual estaremos desarrollando todo. Este es el conjunto de paneles que viene por defecto en Flash CS4, en la parte superior de la ventana:

*   _Linea de Tiempo/Time Line_  
    
*   _Editor de Movimiento/Motion Editor_  
    
*   _Acciones/Actions_  
    
*   _Compiler Errors_  
    
*   _Output_

  
Quizá, como ya te podrás imaginar, solamente serán utilizados los dos primeros paneles; la Linea de Tiempo y el Editor de Movimiento.  
  
Aquí dejo estos screenShots para que puedan empezar a conocer los paneles. Solo da **click** para cambiar a la siguiente imagen:  
  

     
En el _fade_ entre cada imagen, utilicé una técnica que explicare más adelante !

  
Como podrás ver, los paneles facilitarán mucho el trabajo fluido entre ellos, por su proximidad.  
  

## Explorando a fondo

  
Para los siguientes ejemplos utilizaré **[la misma imagen del Tip anterior](https://www.cristalab.com/tips/62348/motion-presets-reusar-animaciones-en-flash-cs4.html)**:  
  

![](https://www.cristalab.com/images/tips/flash/animacion-cs4/animacion-cs401.png)

  
  

## Crear una simple Interpolación de Movimiento

En Flash CS4 crear una Interpolación de Movimiento se puede hacer por dos vías diferentes;

1.  La primera es la manera _clásica_; la misma de cualquier otra versión de Flash. Solo se debe de crear en la linea de tiempo, un fotograma del tamaño deseado en base a su duración. Damos click derecho, y elegimos Crear _Interpolación de Movimiento/Create Motion Tween_.  
    
2.  La segunda es menos conocida ya que es nueva, donde debes dar click derecho sobre el Clip de Película en el escenario y seleccionar la opción _Interpolación de Movimiento/Create Motion Tween_.  
    
    *   **NOTA:** Aquí se agregaran automáticamente varios fotogramas como parte del objeto, en base a la _Velocidad de Reproducción/Frame Rate_.
    
    _(Ej. frameRate:30 = 30 Fotogramas Clave = 1 seg de duración)_

  
Listo, ahora tenemos nuestro nuevo objeto de Animación.  
  

## Modificando la Interpolación

Aquí un aspecto crucial: TODOS podemos hacer una Interpolación de Movimiento, lo difícil es saber modificarla para adecuarla a nuestras necesidades.  
  
Por ello daremos click al final de nuestra Interpolación de Movimiento dentro de la Linea de Tiempo, y abriremos el panel _Editor de Movimiento/Motion Editor_.  
  
Una vez ahi encontraremos varios subPaneles bajo la siguiente estructura:

*   _Movimiento Basico/Basic Motion_
    *   X
    *   Y
    *   Rotación en eje Z/Rotation Z
*   _Transformación/Transformation_
    
    *   Sesgar/Skew X
    *   Sesgar/Skew Y
    *   Escala/Scale X
    *   Escala/Scale Y
    
    *   _Efectos de Color/Color Effect_
    *   _Filtros/Filters_
*   _Ease_
    *   _Simple Slow_

  
  

### *   Movimiento Básico / Basic Motion:

Aquí podremos modificar la localización de nuestro Clip de Película en el escenario a lo largo de la Interpolación de Movimiento, basados en sus coordenadas X, Y, o Z. Bastara con arrastrar el Clip en el escenario y ver como los valores cambian automáticamente, o modificarlos desde aquí directamente.  
  
Aunque la siguiente imagen está modificada para que quepa dentro de los limites del foro, no ha perdido su enfoque.  
Se puede apreciar así siempre la misma estructura base, incluso en los demás subpaneles, de izquierda a derecha: _Propiedad (Ej: Y), Variable (Ej: 205px), Ease, Gráfica_.  
  

![](https://www.cristalab.com/images/tips/flash/animacion-cs4/animacion-cs402.jpg)  
Vista previa general de los elementos dentro de cada subPanel. En este caso **Basic Motion**

  
  

*   **NOTA:** La propiedad _"Ease"_ es un poco compleja como para poder mostrarlo aquí mismo, ya que además de que aparecerá en todos los demás subpaneles será necesario entender primero cómo funcionan los mismos sin intervención de este. Planeo profundizar en el tema un poco mas adelante.

  
  

![](https://www.cristalab.com/images/tips/flash/animacion-cs4/animacion-cs403.jpg)  
Modificando manualmente el Clip de Película: **Posición y Rotación**

  
  

### *   Transformación / Transformation:

Aquí podremos (como su nombre deja claro), modificar la apariencia de nuestro Clip de Película, ya sea sesgándolo (Skew), o escalándolo (Scale), tal y como si lo hiciéramos manualmente en las versiones de Flash anteriores. Para ello podremos, al igual que en el caso anterior, hacerlo manualmente con la herramienta _Transformación Libre/Free Transform_, o cambiando los valores aquí, directamente.  
  
  

![](https://www.cristalab.com/images/tips/flash/animacion-cs4/animacion-cs404.jpg)  
Vista previa general del subPanel **Transform**

  
  

![](https://www.cristalab.com/images/tips/flash/animacion-cs4/animacion-cs405.jpg)  
Herramienta Transformación Libre, y su vecina; Transformación de Gradiente  

  
  

![](https://www.cristalab.com/images/tips/flash/animacion-cs4/animacion-cs406.jpg)  
Modificando manualmente el Clip de Película: **Escala y Sesgado**

  
  

### *   Suavizado / Ease:

Este en lo personal, me parece que es uno de los aspectos mas innovadores y mejor implementados de todos los anteriormente mencionados, ya que te permite "importar" el tipo de Movimiento que se podrá efectuar durante alguna de las Interpolaciónes de Movimiento previamente especificadas.  
  
Para dejar una idea mas clara sobre su funcionamiento imagina que estas usando de **[manera gráfica la clase Tween](https://www.cristalab.com/tips/42258/movimientos-dinamicos-con-la-clase-tween-en-actionscript-3.html)**.  
  

![](https://www.cristalab.com/images/tips/flash/animacion-cs4/animacion-cs407.jpg)  
Vista previa del Subpanel _Ease_. Fíjense en la propiedad que tiene como default: **Simple (Slow)**

  
Habrás notado que en todos los subpaneles se repite la presencia de **Simple (Slow)**, el cual representa la manera en la que se reproduce la Interpolación de Movimiento, es decir suavemente de atrás hacia adelante sin ningún tipo de rebote o singular efecto.  
  
Prueba cambiando esto por cualquier otra propiedad y observa las diferencias.

  
  
Como podrás notar, se pueden dar cambios muy sutiles e impactantes, de saber manejar esta nueva característica en Flash CS4. Es por ello que en breve planeo postear mi otro Tip que esta arrumbado por ahí para profundizar aun mas en el subpanel Transform y cómo puede trabajar en conjunto con el subpanel Ease.  
  
Quizá **[este video sobre la animación en flash](https://www.cristalab.com/foros/t64261_flash-cs4---nueva-forma-de-animar.html)** te pueda ser de utilidad.