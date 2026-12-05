---
title: "Reconocimiento de código y autocompletar en Flash CS5"
author: eldervaz
date: 2010-05-10
category: flash-basico
categoryName: "Flash Básico"
views: 17253
originalUrl: https://www.cristalab.com/tutoriales/reconocimiento-de-codigo-y-autocompletar-en-flash-cs5-c87522l/
---

Todos los que que participamos del alpha/beta tester de [Flash](https://www.cristalab.com/tags/flash/) CS5 siempre fuimos muy felices de mencionar sobre el nuevo panel de acciones de [ActionScript](https://www.cristalab.com/tags/actionscript_3/) que reconoce y autocompleta los script que estamos utilizando, quedando muy satisfechos y felices por esta gran mejora. Sin embargo, en ocasiones veía que no funcionaba correctamente y no le prestaba mucha atención por tratarse de una versión alpha.  
  
Hace unas semanas, nuestro amigo Lee Brimelow escribió este [post](http://theflashblog.com/?p=1981) mencionando el problema.  
  

![](https://www.cristalab.com/images/tips/actionscript_3/autocodecs5/autocodecs501.gif)

  
  
Voy a aportar algo a este tema, hagamos una prueba, utilizaré TweenLite para este ejemplo, pondré la carpeta _**com**_ que contiene las clases y, además, crearé un .fla en mi escritorio. Veremos que ocurre lo siguiente:  
  

![](https://www.cristalab.com/images/tips/actionscript_3/autocodecs5/autocodecs502.jpg)

  
  
Y esto sucede BÁSICAMENTE porque nuestro amado Flash CS5 está reconociendo **no solo los archivos .as y .fla**, sino todo el contenido de mi escritorio, es por eso que no es capaz de mostrar porque resulta demasiada información para ser gestionada.  
  
Entonces ahora repitamos el mismo ejemplo en una carpeta nueva con estos mismos archivos...  
  

![](https://www.cristalab.com/images/tips/actionscript_3/autocodecs5/autocodecs503.png)

  
  
Vemos que si está funcionando, y eso es porque ahora en esta carpeta SOLO contiene archivos de "clase".  
  

![](https://www.cristalab.com/images/tips/actionscript_3/autocodecs5/autocodecs504.jpg)

  
  
Lo mismo estamos viendo en la imagen de arriba hacia un directorio de clases o source path.  
  

![](https://www.cristalab.com/images/tips/actionscript_3/autocodecs5/autocodecs505.jpg)

  
  
Entonces, para mi ejemplo estoy usando alrededor de 1500 clases propias, pero cuando agregué más librerías de terceros ya fue imposible cargar todas las clases, entonces ya dependerá de nosotros como usar esta herramienta adecuadamente, realmente si estás familiarizado con código y el uso del mismo usarás un editor, como podría ser Flash Builder o el insuperable FDT (recomendado al 100%).  
  
Espero que este tip le ayude un poco.