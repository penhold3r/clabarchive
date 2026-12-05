---
title: "Crear mariposas con Illustrator y After Effects CS3"
author: elchininet
date: 2008-09-13
category: diseno-grafico
categoryName: "Diseño gráfico"
views: 106267
originalUrl: https://www.cristalab.com/tutoriales/crear-mariposas-con-illustrator-y-after-effects-cs3-c252l/
---

En el momento de trabajar con videos una de las limitantes es que los [mapas de bits](https://es.wikipedia.org/wiki/Mapa_de_bits) no deben escalarse a dimensiones mayores de las que este trae por defecto, ya que esto provoca que el resultado no presente la calidad necesaria. Unas de las facilidades que tiene After Effects es la posibilidad de trabajar con ficheros de [Illustrator](https://www.cristalab.com/tips/tags/illustrator), este tipo de gráficos al estar generados por medio de vectores pueden ser escalados sin que sufran pérdida de calidad. A continuación trataré de explicar por medio de la realización de la animación de una mariposa, cómo realizar este tipo de tarea.

Para desarrollar todo el tutorial he trabajado con un trace automático para facilitar la realización en menos tiempo del mismo, pero es importante resaltar que los vectores para que tengan la máxima calidad deben construirse haciendo los trace necesarios manualmente.

## Proceso en Illustrator  

Comenzaremos con una imagen de mariposas de las que intentaré extraer un ala.

![](/images/tutos/mariposas/01gv8.jpg)

Llevamos la imagen a Illustrator **File > Place**, la seleccionamos y presionamos en la barra superior **Live Trace**.

![](/images/tutos/mariposas/02nf3.jpg)

Por defecto Illustrator hará un trace de la imagen en blanco y negro, así que con la imagen todavía seleccionada presionaremos **Tracing Options Dialog**.

![](/images/tutos/mariposas/03kx6.gif)

Nos saldrá un menú del cual marcaremos la opción **Preview** para ir observando los cambios que va sufriendo nuestra imagen, cambiaremos el **Mode** a Color y **Max Colors** a 32, si la imagen se ve bastante cercana a la original presionamos **Trace**.

![](/images/tutos/mariposas/04ct8.gif)

Y nuestra imagen estará representada ahora por pequeñas manchas que simulan una apariencia bastante cercana al _bitmap_ original.

![](/images/tutos/mariposas/05vg4.jpg)

Ahora para convertir este objeto a vectores editables presionaremos **Expand**.

![](/images/tutos/mariposas/06jp3.jpg)

El resultado será un grupo de disímiles vectores, los desagrupamos **CTRL+SHIFT+G** e iremos borrando todo lo que sobre, excepto el ala que necesitamos.

![](/images/tutos/mariposas/07fc4.jpg)

Cuando tengamos el ala lo más limpia posible, procederemos a rotarla para darle la inclinación necesaria con respecto a la horizontal.

![](/images/tutos/mariposas/08sm1.jpg)

Lo siguiente será hacer una copia reflejada del ala, vamos a **Object > Transform > Transform Each**.

![](/images/tutos/mariposas/09kr9.jpg)

Y nos saldrá un menu como el siguiente, del cual marcaremos **Preview** para ver los cambios, y **Reflect X** para que nuestra ala se refleje con respecto al eje de las **"x"**, marcamos también entre estas dos opciones el centro de nuestra ala, escogeremos al punto medio derecho y a continuación presionamos **Copy**.

![](/images/tutos/mariposas/10lg6.jpg)

Nos debe quedar algo como esto:

![](/images/tutos/mariposas/11xu2.jpg)

Seleccionamos las dos alas, damos click derecho y del menú emergente marcamos **Transform > Reset Bounding Box**.

![](/images/tutos/mariposas/12ui2.jpg)

Procedemos entonces a cambiar la escala en las **"x"** de las alas para darle una mejor apariencia, obteniendo como resultado algo así:

![](/images/tutos/mariposas/14qw1.jpg)

Creamos un nuevo layer.

![](/images/tutos/mariposas/15at3.jpg)

Le ponemos un nombre para identificarlo y presionamos **OK**.

![](/images/tutos/mariposas/16ur0.jpg)

Ahora cortamos el ala derecha **CTRL+X** y la pegamos en el layer que hemos creado nuevo, seleccionamos el layer y presionamos **CTRL+F**.

![](/images/tutos/mariposas/17gh2.jpg)

De la misma manera creamos un nuevo layer por debajo de las dos alas, le llamamos **cuerpoV** y dibujamos un cuerpo más o menos como el siguiente:

![](/images/tutos/mariposas/18zh3.jpg)

Duplicamos el layer de **cuerpoV** arrastrándolo hacia el icono de **Create New Layer**, Al nuevo layer resultante le llamamos **cuerpoH.**  

![](/images/tutos/mariposas/19ch7.jpg)

A continuación dibujaremos las antenas de la mariposa, para ello utilizaremos la herramienta **Spiral Tool**.  

![](/images/tutos/mariposas/20xj5.jpg)

Trazaremos una espiral en la escena y sin soltar el mouse presionamos los botones de arriba y abajo para incrementar o decrecer las espirales y ayudándonos de **CTRL** haremos que esta adquiera una apariencia más alargada.  

![](/images/tutos/mariposas/22mb0.jpg)

Haremos el mismo proceso de duplicar el layer de la antena y le ponemos un nombre que lo identifique a cada uno.  

![](/images/tutos/mariposas/23cj9.jpg)

A continuación ocultamos los layers de las alas y dibujamos tres pares de patas y los separamos en dos layers (patas izquierdas y patas derechas), tal y como se muestra en la figura.  

![](/images/tutos/mariposas/24aj3.jpg)

Después de trasladadas las patas a sus respectivos layers volvemos a mostrar los layers de las alas y salvamos el documento, en mi caso lo nombré **mariposa 01.ai**

## Proceso en After Effects  

Lo primero que debemos hacer es crear una nueva composición, nos dirigimos a **Composition > New Composition**.  

![](/images/tutos/mariposas/25op4.gif)

Nos saldrá una ventana donde configuraremos nuestra composición, de nombre escogeré movimiento, como el sistema que uso es el **NTSC** configuro el **Preset** en **NTSC DV**, y escojo como duración del video **30 segundos**.  

![](/images/tutos/mariposas/26aw2.gif)

Vamos ahora a la pestaña **Advanced**, aquí solo cambiamos el **Shutter Angle** a **360**, esto provocará que el **blur** producido por los movimientos aumente y tratándose de la animación de una mariposa es algo que nos favorecerá en gran medida, al culminar presionamos **OK**.  

![](/images/tutos/mariposas/27pj4.gif)

Ahora vamos a la ventana **Project** y damos doble click en el espacio vacío que esta presenta, de esta manera nos abrirá el cuadro de importar, lo cual se logra también por medio de **File > Import > File**.  

![](/images/tutos/mariposas/28qi4.gif)

Buscaremos entonces nuestro fichero de Illustrator con la mariposa, lo seleccionaremos y presionamos Open, nos saldrá una pequeña ventana en la que escogeremos como **Import Kind** _Composition_ y presionamos **OK**.  

![](/images/tutos/mariposas/29yy1.gif)

Podremos ver que a nuestra ventana de proyecto se ha añadido una nueva composición con el nombre de nuestro documento de Illustrator y una carpeta la cual contiene cada uno de los layers presentes en el mismo.

![](/images/tutos/mariposas/30nx4.gif)

Daremos doble click entonces en la nueva composición (mariposa 01) para abrirla, notaremos que esta está compuesta por todas las capas de nuestro Illustrator listas para ser animadas por separado.  

![](/images/tutos/mariposas/31nm8.gif)

Marcaremos en todas las capas las opciones de **Continuously Rasterize, Motion Blur y 3D Layer**.  

![](/images/tutos/mariposas/32lu7.gif)

Mas tarde seleccionamos con la ayuda de **SHIFT** todos los layers.  

![](/images/tutos/mariposas/33uo4.gif)

En el visor de la composición a la imagen de la mariposa le saldrán alrededor unos nodos de edición, entonces la achicaremos arrastrando uno de los nodos de las esquinas e inmediatamente presionando **SHIFT** para que la escala se realice a partir del centro y de manera proporcional, realizamos esta operación hasta que nuestra mariposa se encuentre pequeña.  

![](/images/tutos/mariposas/34fl0.gif)

Mas tarde desplegaremos las transformaciones del layer **cuerpoH** y en **YRotation** situaremos 90º.  

![](/images/tutos/mariposas/35cx3.gif)

Desplegamos el layer patas der y ponemos su propiedad de **YRotation** en -60º.  

![](/images/tutos/mariposas/36au8.gif)

De esta misma manera realizamos las siguientes transformaciones:

*   En el layer patas izq ponemos la propiedad de **YRotation** en 60º.
*   En el layer antena izq ponemos la propiedad de **YRotation** en -40º.
*   En el layer antena der ponemos la propiedad de **YRotation** en 40º.

Después seleccionaremos con la ayuda de **SHIFT** los dos layers de las alas y al desplegar las transformaciones del primero también se desplegarán las del segundo, presionamos el icono de **Time-Vary** en la sección de **YRotation** del primero y en los dos se creará un **KeyFrame** en el primer frame (tiempo 0).

![](/images/tutos/mariposas/38yc7.gif)

Ahora seleccionamos solo el _KeyFrame_ del layer ala derecha (Debemos estar seguros de que no está seleccionado ala izquierda) y ponemos su propiedad de **YRotation** en -70º, más tarde seleccionamos el de ala izquierda y ponemos su propiedad de **YRotation** en 70º. Podemos ver entonces como las alas de la mariposa se han trasladado hacia abajo.  

![](/images/tutos/mariposas/42pk2.gif)

Presionamos el botón de **Current Time** y ponemos 0;00;00;05 o nos despalzamos en la línea de tiempo hasta el frame 5. Ya situados en el frame 5 presionamos el boton de _Add KeyFrame_ perteneciente a **YRotation** del layer ala derecha, esto nos creará un nuevo _KeyFrame_.  

![](/images/tutos/mariposas/45yo0.gif)

Ponemos la propiedad de **YRotation** en 70º, de la misma manera situados en este mismo frame vamos al layer ala izquierda y ponemos la propiedad de **YRotation** en -70º.  

![](/images/tutos/mariposas/46bk6.gif)

Hemos creado una animación de las dos alas desde abajo hacia arriba, ahora necesitamos repetir esta animación a lo largo de la línea de tiempo, empezaremos con ala derecha, seleccionamos con la ayuda de **SHIFT** los dos _KeyFrames_ y presionamos **CTRL+C**, después vamos al frame 15 y pegamos la animación **CTRL+V**, después al frame 25 y pegamos otra vez **CTRL+V** y así consecutivamente, cuando tengamos la cantidad de segundos que necesitamos de animación en ala derecha entonces vamos al frame ala izquierda y realizamos la misma operación.  

![](/images/tutos/mariposas/48mt4.gif)

Si trasladamos el cursor por la línea de tiempo se debe ver la mariposa en vista superior aleteando.  
Ya terminamos la animación de las alas de la mariposa, ahora debemos centrarnos en la animación de la mariposa en si, para ello nos debemos dirigir a la composición movimiento.  

![](/images/tutos/mariposas/49ru1.gif)

Estando en la composición le cambiamos el color de fondo a blanco para que se vea el colorido de la mariposa **CTRL+SHIFT+B**.

![](/images/tutos/mariposas/50vf2.gif)

Arrastramos la composición _mariposa 01_ desde la ventana **Project** hacia la composición en que estamos (_movimiento_), cuando se haya añadido marcamos las opciones de **Constinuously Rasterize, 3D Layer y Enables Motion Blur**.

![](/images/tutos/mariposas/52vp8.gif)

Desplegamos entonces las transformaciones del layer mariposa 01 y presionamos todas las transfromaciones con que vamos a trabajar, vamos a rotar la mariposa en cualquiera de sus ejes y a trasladarla a cualquier posición de la pantalla y ella dentro tendrá la animación de las alas moviéndose.

![](/images/tutos/mariposas/53uv8.gif)

La filosofía de trabajo es desplazarse en la línea de tiempo al tiempo que se desea, después arrastrar con el mouse la mariposa hasta las coordenadas de la pantalla que querramos pudiendo variar con los nodos la curvatura que queremos que tome su recorrido y después variamos las rotaciones de la mariposa, automáticamente los KeyFrames se irán creando a medida que realicemos las transformaciones en la línea de tiempo, a continuación pueden ver en las imágenes un proceso de animar la mariposa de un punto a otro.

![](/images/tutos/mariposas/54kc2.gif)

![](/images/tutos/mariposas/55ci3.gif)

![](/images/tutos/mariposas/56cq2.gif)

![](/images/tutos/mariposas/57tc6.gif)

Ya lo que falta es creatividad y habilidad para ir situando _KeyFrames_ e ir animando poco a poco a la mariposa.

Trabajar con vectores tiene la gran ventaja de que la calidad de la imagen es impecable y no presenta ninguna dificultad a la hora de editar, al igual que cualquier otro elemento se puede variar en cualquier momento y la animación se actualizaría con la edición que sobre ellos se realizara, solo tendríamos que ir a la ventana **Project**, abrir la carpeta que contiene los Illustrators, seleccionar uno cualquiera y presionar **CTRL+E**, automáticamente se abriría Illustrator con el fichero original, podremos cambiar lo que querramos y al salvar y volver a AfterEffects estaría toda nuestra animación con el nuevo cambio realizado.

Para culminar el trabajo después de realizada la animación solo faltaría añadir esta a una cola de render para exportar el video **CTRL+SHIFT+/**. Aqui se configura la salida, formato, calidad entre otras cosas de nuestro video final.

Aqui pueden ver un resultado de ejemplo con varios layers de _mariposa 01_ cada uno animado por separado.