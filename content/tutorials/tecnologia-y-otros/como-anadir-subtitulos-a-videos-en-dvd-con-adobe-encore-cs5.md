---
title: "Cómo añadir subtitulos a videos en DVD con Adobe Encore CS5"
author: Zguillez
date: 2010-08-10
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 23544
originalUrl: https://www.cristalab.com/tutoriales/como-anadir-subtitulos-a-videos-en-dvd-con-adobe-encore-cs5-c90085l/
---

Cómo hace tiempo que no escribo ningún [Tip](https://www.cristalab.com/tips/) (y he recibido varias patadas por ello) voy a escribir un par sobre [Adobe Encore CS5](https://www.cristalab.com/tips/tags/encore) dado que estos días ando trabajando en un proyecto con él.  
  
En este caso voy a explicar cómo **añadir subtítulos a nuestros vídeos del DVD**.  
  
El primer paso es tener un archivo de texto (_.TXT_) con los **tiempos de entrada** y **salida** del subtitulo y su **texto**. En mi caso me llegó un archivo _excel_ con la información con lo que tuve que exportarlo a texto y autoformatearlo para dejarlo con el formato adecuado.  
  
El formato del tiempo de entrada y salida debe de ser: **_hora:minuto:segundo:frame_** y deben de estar **separadas por un espacio**, tal cómo se ve en la imagen. Por ejemplo, en este caso el primer subtitulo aparecerá en el segundo 30 y desaparecerá en segundo 34 (el último dígito es el frame rate con lo que la numeración irá de 0 a 25)  
  

![](https://www.cristalab.com/images/tips/encore/subtitulos/p01.png)

  
  
Después de los tiempos, separados por otro espacio, pondremos el texto a mostrar por el subtitulo (En la imagen he emborronado los textos ya que es una captura de un proyecto real y no me interesa mostrarlo ![U\_U](/foros/images/smiles/icon_nah.gif)).  
  
Una vez tenemos el archivo de texto con los subtítulos para cada idioma entraremos en [Encore](https://www.cristalab.com/tips/tags/encore).  
  
Desde la **ventana de Timeline** donde visualizamos la pista de video y audio haremos click en el botón derecho del mouse donde apareceré el menú desplegable que nos permitirá añadir una **pista de subtitulo**.  
  

![](https://www.cristalab.com/images/tips/encore/subtitulos/p02.png)

  
  
Al crear la pista deberemos seleccionar el idioma del subtitulo que queremos añadir.  
  

![](https://www.cristalab.com/images/tips/encore/subtitulos/p03.png)

  
  

![](https://www.cristalab.com/images/tips/encore/subtitulos/p04.png)

  
  
Ahora, con la pista ya creada volveremos a hacer click en el botón derecho del mouse para añadir los subtítulos a esa pista. Cómo nuestros subtítulos se encuentrar dentro de un archivo .TXT seleccionaremos "**_Text Script_**".  
  

![](https://www.cristalab.com/images/tips/encore/subtitulos/p05.png)

  
  
Con el archivo de texto seleccionado se nos abrirá una ventana donde especificar las propiedades de formato de los subtítulos. Podremos elegir color, tipo de letra, posición, etc..  
  

![](https://www.cristalab.com/images/tips/encore/subtitulos/p06.png)

  
  
Introducidos todos estos formatos, nuestra pista de subtítulos ya estará disponible. A partir de aquí podremos añadir tantas pistas de subtítulos como idiomas disponga nuestro DVD.  
  

![](https://www.cristalab.com/images/tips/encore/subtitulos/p07.png)