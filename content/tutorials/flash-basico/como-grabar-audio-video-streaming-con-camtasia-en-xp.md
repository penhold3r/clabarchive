---
title: "Como grabar Audio/Video streaming con Camtasia en XP"
author: Jorgelig
date: 2006-05-07
category: flash-basico
categoryName: "Flash Básico"
views: 381510
originalUrl: https://www.cristalab.com/tutoriales/como-grabar-audio-video-streaming-con-camtasia-en-xp-c22631l/
---

Muchas veces ahi por ahi algunos videotutoriales que nos gustaria guardar en nuestro HD, para poder verlos con calma despues. O simplemente se viene [CO3](https://www.cristalab.com/blog/21726/conferencias-en-linea-de-desarrollo-web-cristalab-ozon3) y nos gustaria guardar un poco de las conferencias en nuestros HD. El problema de grabar tal y como la mayoria de nosotros tenemos configurado el equipo es que el sonido lo recibe desde el microfono, algo no muy bueno cuando el ambiente donde se desea grabar no es muy silencioso que digamos. Estos son los pasos a seguir para el Camtasia Studio 3 \[Version en Ingles\].  
  
![](http://static.flickr.com/48/141624054_034ad8e24a_o.png)  
  
Abrimos Camtasia\[Inicio->Programas->Camtasia->Camtasia Studio\]. Al iniciar nos sale una ventana de bienvenida, con algunas opciones, elegiremos "Start a new project by recording the screen".  
  
![](http://static.flickr.com/46/141624058_0cb27c1a9d_o.png)  
  
Nos aparecerá un asistente, le damos click en cancelar; porque aun nos faltan configurar algunas cositas. Damos click en el menu Tools y luego en options...  
![](http://static.flickr.com/49/141619055_78a12c3190_o.png)  
  
Y nos saldra una ventana como esta:  
  
![](http://static.flickr.com/56/141619060_242403dc71_o.png)  

Nota: Si alguno tiene varias particiones\[Datos & Sistema\] por default el camtasia guarda los temporales en la partición del sistema; si tienes poco espacio ahí, elige otra particion

  
  
Damos click en la pestaña Streams y desactivamos la casilla "Auto Configure", en el cuadro de texto "Capture frame rate" cambiamos a 25 los frames/Sec...  
  
![](http://static.flickr.com/51/141619059_5b242b4fdb_o.png)  
  
Ahora damos click en el boton "Video Setup"... y cambiamos el compresor por XDiv MPEG-4 Codec\[O cualquier otra opcion mejor...\] y damos click en OK.  
  
Ahora en la seccion de Audio. "Activamos Interleave audio every" y le dejamos 1 Sec, depues en "Audio Capture device.." elegimos nuestra tarjeta de sonido\[Es probable que ya este seleccionada\] y damos click en el boton "Audio Setup...": En formato elegimos "MPEG Layer-3" y en atributos Elegimos "56 KBits/s 24,000, Stereo 6Kb/s" y damos click en aceptar y nuevamente en aceptar para salir de la ventana "Tools Options".  
  
![](http://static.flickr.com/44/141628657_d73df716b2_o.png)  
  
Damos Aceptar para cerrar la configuracion del audio, y nuevamente aceptar para salir de las configuraciones de camtasia.  
  
Ahora configuraremos XP para que camtasia pueda capturar el sonido de la tarjeta, y no del microfono como esta por default. Damos doble click al icono de sonido \[o la ruta larga: inicio->Programas->Accesorios->Entretenimiento->Control de volumen\].  
  
![](http://static.flickr.com/51/141624055_763b0e8c6b_o.png)  
  
Una vez abierta la "ventana de control de volumen" damos click en opciones, luego en Propiedades; Como dispositivo mezclador elegimos nuestra tarjeta de sonido y Activamos la casillita de Grabación en "Ajustar volumen de...", la lista de abajo cambiara por los controles disponibles para grabación, activaremos la casilla "Mezcla de salida de Onda" y damos click en aceptar para salir de la configuarcion.  
  
![](http://static.flickr.com/53/141624056_0000ae19fd_o.png)  
  
Activamos el control Mezcla de salida y el volumen lo ponemos entre la segunda y tercera graduación\[Haz algunas pruebas y subele un poco mas si es necesario\] y cerramos la Ventana de "Control de grabación".  
  
![](http://static.flickr.com/52/141624057_0e0c6f7c3e_o.png)  
  
Regresamos a camtasia y antes de grabar recuerda activar el boton "Record Audio". Para empezar a grabar damos click al boton rojo arriba del boton "Record Audio". Seleccionamos el area a grabar\[O la ventana dependiendo de como configuraste la captura\] y comenzamos las pruebas antes de CO3 ![:wink:](/foros/images/smiles/icon_wink.gif)