---
title: "Primeros pasos en Dart"
author: juanda95
date: 2014-04-04
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 17257
originalUrl: https://www.cristalab.com/tutoriales/primeros-pasos-en-dart-c113128l/
---

[Dart](https://www.dartlang.org) es una plataforma, un conjunto de herramientas y un ecosistema alrededor de la creación de aplicaciones web. Fue creado por Google en el 2011 pero apenas llegó a su versión estable el 14 de Noviembre del 2013.  
  
[Dartlang es un lenguaje open-source y su principal objetivo es ser una alternativa a JavaScript](https://www.cristalab.com/tags/javascript/), es por eso que desde su creación se enfocó en arreglar los problemas que JavaScript tiene.  
  
Es importante saber qué nos incluye Dart:  

  
*   **Un lenguaje de programación:** el cual es llamado Dartlang.  
    
*   **Unas librerías:** nos incluye unas librerías para comenzar a trabajar, unas de estas son: dart:io, dart:html, dart:json, dart:async, etc.  
    
*   **Una máquina virtual:** para interpretar el código de Dart.  
    
*   **Un administrador de paquetes:** es llamado Pub, se encarga de manejar las dependencias de nuestro proyecto. Es similar a NPM de Node.JS.  
    

  
  
**Dartlang es un lenguaje puramente orientado a objetos y basado en clases.** Dartlang también cuenta con tipado estático opcional, lo cual significa que si el desarrollador lo desea, puede agregarle tipos a las variables.  
  
**Dartlang puede ser compilado a JavaScript,** gracias a la herramienta [Dart2JS](https://www.dartlang.org/tools/dart2js/), para así lograr que nuestro código funcione en los navegadores que no incluyan la máquina virtual de Dart. Se ha hecho mucho incapié en el gran rendimiento que tiene el código resultado de esta herramienta, ya que es más rápido que el equivalente idiomático en JavaScript.  
  

## Cómo instalar nuestro entorno de desarrollo

  
Ya tenemos una idea básica de qué es Dart. Ahora lo que sigue es comenzar a utilizarlo, para esto tenemos 2 formas:  

  
2.  Descargar el Dart Editor que es un IDE basado en Eclipse y nos incluye el SDK de Dart.  
    
3.  Descargar un plugin para nuestro IDE o editor de texto favorito.  
    

  
En este tutorial vamos a hacerlo de la primer forma, para ahorrarnos tiempo de configuración del SDK.  
  
Entraremos a la [página oficial de Dart](https://www.dartlang.org/) y lo primero que nos encontraremos será un botón que dice **Descargar Dart** seguido del nombre de la plataforma donde nos encontremos entre paréntesis. Obviamente haremos click allí y esperamos mientras nos descarga el Dart Editor.  
  
Cuando nuestro IDE se haya terminado de descargar, solamente debemos descomprimir la carpeta .zip y hacer click en el fichero "Dart Editor". **¡Eso es todo! No hay necesidad de instalar nada.**  
  
Si se desea, se puede mover el folder al escritorio o al directorio donde se tengan las aplicaciones. En mi caso, utilizo OS X y moví el folder al directorio /Aplicaciones/.  
Al abrirlo nos debería aparecer algo así:  
  

![](http://clabie.com/uploads/533ecf083991802577000002_o.png)

  
  
Mostrándonos a la izquierda los proyectos que hemos creado (en mi caso To-Do List), las librerías que incluye el Dart SDK y por último las librerías instaladas en nuestra máquina gracias a Pub.  
  
**Ya tenemos nuestro IDE funcionando.** En los próximos tutoriales comenzaremos a programar en Dartlang.