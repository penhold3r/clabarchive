---
title: "Crear DVD con Adobe Premiere Pro"
author: Sisco
date: 2007-10-21
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 193795
originalUrl: https://www.cristalab.com/tutoriales/crear-dvd-con-adobe-premiere-pro-c236l/
---

La mayoría de nosotros nos hemos tenido que enfrentar alguna vez con la realización de un proyecto de vídeo, ya sea para crear un DVD o para publicar en Internet. O quizás la suegra nos pidió que le hiciéramos un vídeo de su nieto. Nosotros encantados accedimos. En el trabajo encontramos la magnífica aplicación de Adobe Premiere. Pero al abrir el programa nos llevamos una sorpresa, es mucho más complejo de lo que esperábamos.

Así que la ayuda está en [Cristalab](https://www.cristalab.com/). En este tutorial vamos a desarrollar un proyecto que pueda servir como aprendizaje para empezar con el mundo de la vídeo producción y que nuestra suegra esté satisfecha con nosotros.

En este tutorial no me detendré mucho en explicar las partes del programa y su uso. Necesitaría un tomo de 800 páginas y un par de años de trabajo. Para ello ya existe una excelente ayuda en el programa que podemos consultar en el caso que que necesitemos saber sobre alguna tarea en concreto o vocabulario. Aquí nos encontraremos mediante indicaciones con las herramientas y los paneles necesarios mientras se desarrollan los ejercicios.

### Flujo de trabajo de AP (Adobe Premiere Pro)

El esquema de trabajo es normalmente el mismo:

1.  Iniciar o abrir un proyecto.
2.  Importar o capturar archivos multimedia.
3.  Organizar y editar secuencias.
4.  Agregar los títulos.
5.  Agregar transiciones entre las secuencias y efectos de vídeo
6.  Incorporar y mezclar audio.
7.  Exportar a algún formato el resultado.

Y este tutorial está organizado así:

### En la I parte

1.  Iniciaremos un proyecto e importaremos los archivos multimedia.
2.  Crearemos y editaremos las secuencias.

### En la II parte

1.  Añadiremos transiciones y efectos a las secuencias.
2.  Agregaremos los títulos.
3.  Insertaremos el audio.

### En la III parte

1.  Crearemos los capitulos para un DVD
2.  Configuraremos el menú del disco y realizaremos la producción.

## I Parte

### Iniciar el proyecto

#### Preliminares

Después de leer todo lo anterior estarás pensando que es mucho el trabajo que tiene que hacerse para producir un DVD o cualquier vídeo producción, pues si es así estás en lo cierto. Que nadie te engañe, si no quieres que te salga una chapuza, y que te tiren el DVD en la cara, pero de lado que duele más, o que acabe como un bonito posavasos, te lo tienes que currar. Bueno pongámonos serios que empieza la aventura.

Para realizar cualquier trabajo con vídeo se presupone que disponemos de material gráfico y audio con el que realizar el proyecto. En este tutorial haremos lo siguiente:

*   _Título: Paseo por el río Ebro,_ a la altura de una población llamada _Benifallet_. (que por cierto, me costó el paseo 8 euros, y un mordisco de mosca negra, sí mordisco, porque no pican sino que muerden)
*   Bien pues, tenemos 4 clips, que son:
    1.  Navegando, con un primer plano de una boya roja lateral, que es la que amortigua la embarcación cuando amarra.
    2.  Vista a la orilla navegando, ¿está claro no?
    3.  Zoom de cámara con sensación de aceleración, es el título que le he puesto al uso del potente zoom que lleva mi cámara nuevecita. Y por último.
    4.  Plano de un puente que cruza el río llamado _el puente del Llaguter_ (un llagut es una pequeña embarcación antigua que usaban los ribereños para llevar mercancías de un lado a otro del río).
*   Un tema musical llamado _Rojo profundo_, de mi CD _12 colores_ _o Escala Cromática_ (sólo existe una copia, y la tengo yo XD).
*   3 fotografías jpg de 720x576 píxeles, recortadas con Photoshop (aunque también se puede realizar el ajuste de tamaño con AP) y tomadas para la ocasión.

Tanto los clips de vídeo como el audio están libres de derechos, puesto que son de producción propia. En la carpeta _archivos\_tutorial_ puedes encontrar los archivos de medios para poder realizar el tutorial. Los archivos de proyecto de AP tal como quedan habiendo finalizado cada parte del tutorial (_parte 1.prproj, parte2.prproj y parte3.prproj_) se hallan en la carpeta _tuto_, y los archivos generados por AP. El proyecto es muy pequeño y sólo dura 1 minuto. (Sí ya sé que es ridículo, pero el trabajo con vídeo de larga duración ocupa mucho espacio para la web, así que lo he reducido todo a su mínima expresión)

#### Crear un proyecto y importar los archivos multimedia.

Cuando iniciamos AP vemos una pantalla de bienvenida donde podemos abrir o iniciar un _Nuevo proyecto_. Observemos que existe también la lista de los _Proyectos Recientes_ editados (Imagen: 1.A). En esta imagen no existe ninguno.

![Nuevo proyecto](/images/tutos/premiere/img-1.jpg)  
1\. Nuevo proyecto.

Bien pues, en esta ventana, elegiremos el botón _Nuevo proyecto_ (Imagen: 1.B) .

Aparece un nuevo panel con la pestaña activada _Cargar ajustes preestablecidos._ Crearemos una película estándar DV-PAL Standard 48kHz, ya que en Europa se usa este tipo de archivo. En América quizás puedes utilizar DV-NTSC Standard 48kHz.

En la parte inferior podemos poner el nombre y la ruta para guardarlo. Escribiremos _parte 1._ Y a continuación pulsaremos _Aceptar._

Ya podemos empezar a importar los archivos que utilizaremos en el tutorial. Para ello crearemos primero 3 _bandejas_ (son como carpetas) (Imagen: 2.A) donde pondremos de forma ordenada los distintos archivos. Estas serán:

1.  Vídeo
2.  Audio
3.  Fotos

Existe una _Secuencia 01_ por defecto, a la que le pondremos el nombre de _Intro_ (Imagen: 2.B). Para ello usaremos el botón secundario del ratón. Podremos observar como la línea de tiempo (Imagen: 2.C) cambia su nombre.

![Creando bandejas multimedia](/images/tutos/premiere/img-2.jpg)  
2\. Creando bandejas multimedia.

Importaremos los videos que vienen con el tutorial y los arrastraremos dentro de su carpeta. Repetiremos la operación con las fotos y el audio.

Crearemos 2 secuencias más. Hacemos clic en _Archivo > nuevo > secuencia_. Aparece el cuadro de diálogo nueva secuencia. Dejamos las opciones por defecto y la titulamos _navegando_.

Creamos otra con el nombre _sobrevolando._ Ahora que ya tenemos las 3 secuencias, crearemos otra bandeja y las colocaremos dentro.

Ya tenemos todo el material importado en el proyecto, ha sido fácil. Es buen momento para guardarlo, y pulsamos en el teclado la combinación Ctrl+S. El paso siguiente es editar los clips de vídeo e insertarlos en las secuencias.

#### Insertar los clips a las secuencias.

Por motivos de organización, los proyectos suelen contener varias secuencias. Todas las secuencias comparten la misma base de tiempo. En nuestro tutorial, una vez acabados de insertar todos los clips de vídeo y las imágenes, la primera secuencia durará 13 segundos y 7 fotogramas. La segunda 31 segundos y 0 fotogramas, la tercera unos 12 segundos exactos. Son tres secuencias con un tiempo total de 56 segundos.

Clicamos en la carpeta _Fotos_ y escogemos _puente.jpg_. La arrastramos hasta la línea de tiempo. Veremos que en el panel _Programa_ arriba a la derecha existe el número 00:00:06:00. Este significa la duración de la película:

*   horas : minutos : segundos : fotogramas

Nos indica que la foto será visualizada durante 6 segundos. Como queremos poner un título aquí, tendremos que alargar el tiempo a 10 segundos. Para ello pulsaremos en el botón del _Zoom_ para aumentar la línea de tiempo tres veces (Imagen: 3.A) después arrastraremos desde el extremo derecho del rectángulo (Imagen: 3.B) de la línea de tiempo que representa la foto y la llevaremos hasta la altura de los 10 segundos, que podemos ver (Imagen: 3.C) en la parte superior de la línea de tiempo.

![Editar la duración de la fotografía](/images/tutos/premiere/img-3.jpg)  
3\. Editar la duración de la fotografía.

Clicamos ahora el botón _Reducir_ del _Zoom_ 3 veces. Seguiremos con una secuencia de vídeo. Clicamos en la carpeta vídeo y seleccionamos _boya_ y lo arrastramos, esta vez, al panel _Origen_, que está en la parte superior (Imagen: 2).

Tenemos que editar este clip de vídeo porque en la parte final aparece una manita que nos tapa la imagen. Aproximadamente aparece a los 3 segundos y 8 fotogramas. Para solucionar este inconveniente, arrastramos la cabeza lectora de color azul (Imagen: 4.A) hasta un instante antes de que aparezca, es decir en 3 segundos y 6 fotogramas (Imagen: 4.B).

Clicamos el botón _Definir punto de salida_ (Imagen 4.C) para establecer ese tiempo como final del clip.

![Panel origen](/images/tutos/premiere/img-4.jpg)  
4\. Panel origen, editando el clip.

Arrastramos el clip desde el panel _Origen_ hasta la línea de tiempo _Intro_ la acercamos y situamos lentamente en la derecha de la foto (Imagen: 5.A), y veremos como aparece en el panel _Programa_ la foto de un tamaño más pequeña (Imagen 5.B) que nos indica que el vídeo estará situado a continuación.

![Añadiendo vídeo a la línea de tiempo](/images/tutos/premiere/img-5.jpg)  
5\. Añadiendo vídeo a la línea de tiempo.

Guardamos el proyecto y de momento damos por finalizada la primera secuencia. Repetiremos las operaciones para las demás secuencias, y lo haremos como sigue.

Clicamos la línea de tiempo _Navegando_ para activarla. luego arrastramos el clip de vídeo _navegando.mpg_ al panel _Origen_ y arrastramos la cabeza lectora hasta el segundo 10 fotograma 11 (00:00:11:10). A partir de ese tiempo la imagen se tambalea, así que no queremos que se vea el final y pulsaremos _Definir el punto de salida._ Seguidamente lo arrastramos a la línea de tiempo _Navegando_.

El siguiente vídeo será _puente.mpg_. Editaremos el principio y el final, para quitar una mano que señala al principio, y al final cortaremos justo antes de cuando se ven los adornos de la embarcación. Esos tiempos corresponden a 00:00:00:12 (12 fotogramas) y 00:00:05:14 (5 segundos y 14 fotogramas) respectivamente.

Añadimos el clip editado a la línea de tiempo _Navegando._ El vídeo _zoom.mpg_ lo podemos insertar íntegro a la misma línea de tiempo.

Y finalizaremos con la última escena, _sobrevolando_. Aquí insertaremos 2 fotos, que son _voltor1.jpg_ y _voltor2.jpg_ (voltor es el nombre de esos pajarracos, según creí escuchar mientras filmaba las imágenes, aunque no estoy seguro) de la bandeja _Fotos._ Guardamos el proyecto.

#### Quitar el audio de los videos.

Lo siguiente será quitar el audio de los videos, puesto que añadiremos música de fondo. Pulsamos sobre la pista _Audio_, en la línea de tiempo con el botón secundario del ratón y escogemos la opción desvincular. Volveremos a escoger en el mismo menú la opción borrar. Repetiremos la acción en todos los clips de vídeo  

Guardamos el proyecto.

## II parte

Nuestro trabajo va de cine, así que añadiremos entre los videos y las imágenes las transiciones, para mezclarlos suavemente o con un efecto sorprendente. Después, trabajaremos con la música que acompañará a las imágenes. Según los sentimientos queramos que transmita la película, escogeremos una melodía adecuada.

Nota. La música intentará transmitir en mi caso diversión y libertad. En este proyecto tan corto, la música de fondo se tendría que poner una vez creadas las tres secuencias de video, en la secuencia que crearemos para hacer los capitulos del DVD, pero puesto que esto es un tutorial, lo que haremos será dividir el tema musical en tres secciones contíguas, para ver como se puede editar el audio, lo que permitirá después que se escuche todo el tema seguido mientras se ve el vídeo.

El título inicial tiene que resumir el proyecto, y en esta ocasión no pondremos créditos al final, puesto que la duración del vídeo en global es de 59 segundos aproximadamente, por razones de tráfico y espacio en un servidor web no será más largo. En resumen:

1.  Añadiremos transiciones y efectos a las secuencias.
2.  Agregaremos los títulos.
3.  Insertaremos el audio, y crearemos subclips para cada escena.

#### Las transiciones

Transitar quiere decir pasar de un lugar a otro, en nuestro caso es desplazar una escena de un clip al siguiente. Todos sabemos como está el tráfico hoy día, así que nosotros, para dar fluidez al vídeo, que va sobre la navegación fluvial, aplicaremos el efecto _disolver_ siendo ésta una mezcla suave entre las imágenes.

Guardaremos ahora el trabajo como _parte 2_.

#### Espacio de trabajo

AP incluye varios espacios de trabajo predefinidos para realizar diferentes tareas. Edición de vídeo, audio, creación de DVD, etc. Están pensados para facilitar el acceso y visibilidad a las numerosas herramientas que posee. Podemos incluso crear nuestro propio espacio de trabajo. Yo he arrastrado la barra de herramientas que existe en la derecha de la línea de tiempo y la he situado a su izquierda, porque así los botones son más accesibles y se ven mejor. Una vez hemos situado los paneles como queramos, podemos guardar el _espacio de trabajo_ clicando en el menú _Ventana > espacio de trabajo > guardar espacio de trabajo_ asignándole el nombre poco imaginativo de _mi espacio._

Usaremos el espacio de trabajo _efectos_ para aplicar las transiciones. _Ventana > espacio de trabajo > efectos._

En el panel _efectos_, abajo en la derecha, abriremos la carpeta _transiciones de vídeo_ y escogeremos la carpeta _disolver_. Elegimos _disolución cruzada_ (Imagen: 6)_._ Éste va a ser el efecto utilizado en todo el proyecto. Soy de la opinión de que tenemos que ser prudentes a la hora de añadir efectos a los trabajos, ya que de otra forma, se parecería más a una presentación de diapositivas de esas que se hacen con el Power Point.

![Disolución cruzada](/images/tutos/premiere/img-7.jpg)  
6\. Efecto de transición Disolución cruzada

Seleccionamos la línea de tiempo _Intro_ y aumentamos el _Zoom_ de la línea de tiempo clicando 3 veces y desplazamos la línea de tiempo con la barra deslizante hasta que veamos el final de la primera imagen y el principio del vídeo que va después. Ahora arrastraremos la transición (Imagen: 7) _Disolver_ justo en el inicio de vídeo

![Arrastar la transición entre los clips](/images/tutos/premiere/img-8.jpg)  
7\. Arrastar la transición entre los clips

Cuando soltemos la transición, observaremos en el panel efectos como aparecen las opciones para la transición. En _Alineación_ veremos _Iniciar en corte_, ya que queremos se inicie la transición en ese punto. Si desplegamos el control (Imagen: 8) veremos que se pueden escoger 3 posiciones, _iniciar en corte_, _centrar en corte_ y _terminar en corte_ entre los clips.

![Opciones de la transición](/images/tutos/premiere/img-9.jpg)  
8\. Opciones de la transición.

Si desplazamos la cabeza lectora (Imagen: 9) por la línea de tiempo en el panel _controles de efectos_ podremos ver como la mezcla se efectúa con suavidad entre los os clips.

![Cabeza lectora del panel Controles de efectos](/images/tutos/premiere/img-10.jpg)  
9\. Cabeza lectora del panel Controles de efectos

Repetiremos la operación con todos los clips y guardaremos el proyecto.

#### Escalando las imágenes.

En la última secuencia (sobrevolando), las fotografías no encajan exactamente en la pantalla. Necesitamos escalar la imagen para que no se vean esos bordes negros tan feos. Para ello, primero haremos un clic en la imagen primero en la _línea de tiempo_, y luego en el panel _Programa_, asegurándonos de que tenemos la cabeza lectora en esa imagen. Luego, en el panel _Controles de efectos_, _efectos de vídeo_, _movimiento_, _escala_, arrastraremos _escala_ (clicando en el número) hasta 107 que es como queda perfecto (Imagen: 10). Esto lo haremos en las dos imágenes.

![Escalando una imagen](/images/tutos/premiere/img-11.jpg)  
10\. Escalando una imagen

#### Efectos a las secuencias y corrección del color.

Existen centenares e efectos que podemos aplicar a los videos y a las fotografías. Para este tutorial vamos a escoger de la carpeta _Ajustes preestablecidos_ del panel _Efectos_ la subcarpeta _desenfoques > desenfoque rápido dentro._ Lo arrastraremos en la primera imagen de la línea de tiempo Intro. Podemos modificar diversos parámetros, pero en este caso, dejaremos las opciones por defecto.

#### Corregir el color.

Primero escogeremos en el menú _ventana > espacios de trabajo > Corrección de color_. Esto permite trabajar cómodamente al reorganizarse los paneles adecuadamente. En la secuencia _Intro_ seleccionamos la foto _puente.jpg_ haciendo doble clic en ella, para que de este modo aparezca en el panel _Origen_.

Desde el panel _Efectos_, ahora situado arriba a la izquierda, escogeremos la carpeta _efectos de vídeo > ajustar_ y arrastraremos _Color automático_ al _Panel Control de efectos_.

Podemos modificar si queremos los ajustes de cada color. Hacemos lo mismo con _Contraste automático_. Y ahora para finalizar, desplegamos en el _Panel Controles de efectos_ _color automático_ y seleccionaremos la opción mediante la casilla de verificación _ajustar medios tonos neutros._

Nota. Si lo estimamos necesario, los paneles se pueden modificar tanto en altura como en anchura, para facilitar, por ejemplo la lectura de las diferentes propiedades que se pueden modificar en los efectos de color u otros (Imagen: 11).

![Cambiar el tamaño de los panales](/images/tutos/premiere/img-11b.jpg)  
11\. Cambiar el tamaño de los panales.

#### Crear un título.

Volvemos al espacio de trabajo _edición_ y seleccionamos la primera imagen de la secuencia _Intro_. El título que vamos a crear será un texto superpuesto en esta imagen. Accedemos al menú _Titulo > titulo nuevo > imagen fija predeterminadas_ y dejamos el nombre por defecto _Titulo 01_. Aparecen las herramientas de títulos. Ahora, clicamos sobre la imagen y escribimos _Paseo por_, volvemos a hacer otro clic abajo y escribimos _el río Ebro_. Tenemos dos textos listos para manipular. Escogeremos una fuente adecuada y un color y algún efecto, veamos.

Posicionamos y centramos los textos seleccionando primero, de las herramientas, la flecha. Colocamos y centramos los textos tal como se muestra en la imagen 12. En el panel de _estilos del titulador_, abajo, con el texto seleccionado clicamos en el estilo _Info Bronze_, en la cuarta fila, novena columna aproximadamente.

![Textos bien situados](/images/tutos/premiere/img-12.jpg)  
12\. Textos alineados.

Como se indica en la imagen 13:

A. Clicamos mostrar/ocultar vista de la línea de tiempo.

B. Opacidad

C. Situamos la cabeza lectora justo en el inicio del título.

![Desplegar opacidad](/images/tutos/premiere/img-13.jpg)  
13\. Desplegar opacidad y desplazar la cabeza lectora.

Ahora crearemos una interpolación para que el título aparezca suavemente y luego vuelva a desaparecer, simple pero efectivo. En ese punto de origen del título, desplazamos la opacidad hasta cero, y observaremos que se crea un fotograma clave (También podemos crearlo pulsando el botón que existe a la izquierda del título del efecto). Avanzamos hasta el segundo 3 y volvemos a poner la opacidad a 100. Se vuelve a crear un fotograma clave automáticamente. Después desplazamos la cabeza lectora hasta el segundo 6 y pulsamos, sin desplazar, el controlador de deslizamiento creando otro fotograma clave. Finalmente movemos hasta el punto final la cabeza lectora y a opacidad cero (Imagen: 14). Podemos ver el efecto de aparición y desvanecimiento recién creado pulsando _play_ desde el panel _Programa_.

![Interpolación y fotogramas clave](/images/tutos/premiere/img-14.jpg)  
14\. Interpolación y fotogramas clave. Efecto de aparición y desaparición del título.

También podemos probar a desplazar el texto suavemente hacia abajo en los instantes finales con la misma técnica, pero en _Movimiento._ Finalmente, creamos una _bandeja_ llamada _Título_ arrastramos _Título 01_ dentro, en el panel _Proyecto_.

#### Música maestro, editar e insertar el audio.

Elegimos en el menú _Ventana > Espacios de trabajo > Audio_, y los paneles se reorganizarán adecuadamente. Para crear el primier subclip de audio, arrastraremos clicando primero en el _panel origen_ en el audio _rojo-profundo.mp3_, mostrándose en forma de onda. Crearemos el punto de origen al inicio 00:00:00:00 y el punto final en el tiempo 00:00:13:07 que es la duración de la primera secuencia. Después creamos un subclip haciendo clic en el menú _recorte > crear subclip_, dejamos el nombre por defecto y aceptamos. Esto se realiza exactamente igual con un clip de vídeo en el que quisiéramos crear un subclip. Por ejemplo, si tenemos una escena muy larga que queremos dividir en dos o más.

Para colocar el subclip recién creado lo arrastramos hasta la pista audio de la primera secuencia, justo en el inicio de ésta para que quede alineado. Podemos hacer _play_ para ver como ha quedado. Seguidamente crearemos los dos subclips para las otras secuencias, en los siguientes tiempos, repitiendo la misma operación:

*   el 2 subclip del audio empieza en 00:00:13:07 y acaba en 00:00:43:24.
*   el 3 empieza en 00:00:43:24 y acaba en 00:00:59:24.

#### Añadiendo efectos al final de la última secuencia.

Ajustaremos el final añadiendo un efecto _blur_ a la imagen y bajando el volumen gradualmente. Dando el toque final la segunda parte del proyecto.

Con la segunda foto seleccionada de la pista de vídeo, de la tercera secuencia, situamos la cabeza lectora de la línea de tiempo en 00:00:10:24. En el _panel efectos_ seleccionamos a_justes preestablecidos > desenfoque > desenfoque rápido fuera_ y lo arrastramos a _Controles de efectos._ Automáticamente se crea un desenfoque gradual hasta el final de la reproducción del vídeo

![Crear fotograma clave en la pista de audio](/images/tutos/premiere/img-15.jpg)  
15\. Crear fotograma clave en la pista de audio.

Nos dirigimos al final clicando _ir al punto de salida_ del panel _Programa._ Activamos el panel _Controles de efectos_ y a continuación, _volumen_. Clicamos para cambiar el volumen y escribimos -18.0 para bajar el volumen progresivamente como muestra la imagen 16.

![Bajar el volumen de audio mediante fotogramas clave](/images/tutos/premiere/img-16.jpg)  
16\. Bajar el volumen de audio mediante fotogramas clave.

Guardamos la segunda parte y la damos por finalizada.

## III parte

1.  Crearemos los capítulos para un DVD
2.  Configuraremos el menú del disco y realizaremos la producción.

Guardamos el proyecto como parte 3.

#### Marcadores de capítulo

Para crear capitulos debemos definir marcadores de capítulo de DVD. Esta acción la realizaremos en una nueva secuencia de forma automática. Primero creamos una nueva secuencia en el panel _Proyecto_ desde el menú _Archivo > nuevo > secuencia_. La llamamos _Menú DVD_. En su línea de tiempo arrastraremos las secuencias que hemos creado una tras otra. A continuación, clicamos en el menú _Marcador_ y elegimos la primera opción _Generar marcadores de DVD automáticamente_. En el cuadro de diálogo que aparece elegimos la opción _En cada escena_ y podremos observar como aparecen unos iconos pequeños en forma de disco tal como muestra la imagen 17.

![Definir marcadores de DVD](/images/tutos/premiere/img-17.jpg)  
17\. Definir marcadores de DVD

Cuando clicamos este icono haciendo doble clic, aparece el cuadro de diálogo _Marcador de DVD_. Usaremos los siguientes parámetros para cada secuencia, usando el botón _Siguiente_ para ir cambiando de marcador:

1.  Secuencia Intro
    *   **Nombre**: Intro
    *   **Tipo de marcador**: marcador de escenas.
    *   **Desplazamiento de miniatura**: 00:00:03:00
    *   Pulsaremos siguiente.
2.  Secuencia Navegando
    *   **Nombre**: Navegando
    *   **Tipo de marcador**: marcador de escenas.
    *   **Desplazamiento de miniatura**: 00:00:00:00
    *   Pulsaremos siguiente.
3.  Secuencia Sobrevolando
    *   **Nombre**: Sobrevolando
    *   **Tipo de marcador**: marcador de escenas.
    *   **Desplazamiento de miniatura**: 00:00:00:00
    *   Pulsaremos aceptar.

#### Diseño del DVD

AP tiene una serie de plantillas variadas para diferentes acontecimientos. Vamos ahora a diseñar nuestro menú de disco. En el menú _Ventana_ escogemos la opción _Diseño DVD_. Aparece un cuadro de diálogo y pulsaremos el botón _Cambiar plantilla_. Aquí escogemos _Aplicar plantilla para un DVD con menús_. Y elegimos el tema _Viajar_. A continuación el diseño _Agua_. pulsamos _Aceptar_.

Sólo tenemos que cambiar los textos que aparecen por defecto:

*   Hacemos doble clic en _Main title_ y escribimos _Paseo por el Ebro_
*   Editaremos de la misma forma todos los títulos tal como se muestra en las siguientes imágenes. También desplazaremos algunos títulos para que se sitúen dentro de la zona segura de TV, el rectángulo interior, simplemente clicando y arrastrando.

![Pantalla Principal](/images/tutos/premiere/img-18.jpg)  
18 Pantalla Principal

![Selección de escenas](/images/tutos/premiere/img-19.jpg)  
19\. Selección de Escenas

Podemos usar el botón Previsualizar DVD para ver como ha quedado nuestra obra maestra. Y a continuación, guardamos el proyecto.

Por último, nos queda crear el DVD, y pulsamos el botón Grabar DVD. El siguiente cuadro de diálogo nos permite escoger entre crear el disco DVD, crear la estructura en una carpeta, o bien una imagen de disco ISO. Como ésto es un ejercicio, no creo que sea necesario grabar la imagen ISO , puesto que pesaría 67,4 MB.

## Conclusiones

Creo que la felicidad inmensa que tenemos cuando vemos realizado un proyecto merece la pena todo el esfuerzo que nos ha costado. Claro que a partir de ahora, no podremos parar de hacer magníficos DVD.

AP es un programa inmenso. Permite personalizar efectos y transiciones y su espacio de trabajo está muy bien logrado, ya que podemos personalizarlo a nuestro antojo. El método de trabajo también permite realizar efectos complejos con interpolaciones de múltiples fotogramas para las transiciones con fotografías y vídeo o audio, que de otra forma sería imposible. El titulador también es muy completo e intuitivo.

Con este proyecto básico ya realizado, ahora es el momento para explorar los efectos que tiene el programa, mezclándolos y llegando al límite de esta estupenda aplicación. Así que ahora debemos escoger entre:

1.  Vender la cámara de vídeo, y con el dinero que nos den, viajar para ver el río Ebro.
2.  Comernos los pasteles que nos ha hecho la suegra, y tragarte de paso también todos los vídeos de tu sobrino, y maldecir al autor por haber hecho este tutorial.
3.  Podrías beberte una cerveza, pero no. Mejor un zumo de naranja. Tienes que conducir.
4.  Dormir un poco, o mejor un día y medio seguido. Después, contactar con algún fotógrafo para ofrecerles nuestros servicios.

O bien:

1.  Grabar buenos vídeos para poder usar.
2.  Aprender a usar todas las opciones del programa.
3.  Editar correctamente los vídeos realizando una buena historia y escogiendo los momentos clave.
4.  Crear otro tutorial mejor que éste.

[Descargar Archivo](/files/ejemplos/premiere/premiere.rar)