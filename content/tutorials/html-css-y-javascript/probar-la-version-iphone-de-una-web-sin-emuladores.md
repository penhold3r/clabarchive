---
title: "Probar la version iPhone de una web, sin emuladores"
author: siddharta
date: 2010-02-11
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 22489
originalUrl: https://www.cristalab.com/tutoriales/probar-la-version-iphone-de-una-web-sin-emuladores-c84410l/
---

En este mundo de [iPhones](https://www.cristalab.com/tips/tags/iphone) y [Androids](https://www.cristalab.com/tips/tags/android) que devoran ancho de banda sin misericordia se hace cada vez mas necesario optimizar nuestros sitios para dispositivos móviles, pero probar una web para móviles es realmente incomodo si no tienes una [Mac](https://www.cristalab.com/tips/tags/macintosh) con iPhone SDK o si sencillamente solo tienes una PC.  
  
Afortunadamente el buen Steve Jobs piensa en todos los mortales que no tenemos iPhone y puso un pequeño regalito en Safari (Mac o PC) para que engañes a los servidores, les hagas pensar que estas usando un iphone y te muestren la versión que hasta ahora solo la élite podía ver; para lograr esto solo debes ir a la barra de herramientas de Safari y seleccionar :  
  
**Develop> User Agent > mobile safari 3.1.2**  
  

![](http://l4c.me/fullsize/amazon-para-moviles-1265918020.png)  
( asi se ve ahora amazon.com en mi browser usando este simple truco )

  
  
Este sencillo paso te permite probar un sitio web para iPhone ( e indirectamente para Android que también usa [Webkit](https://es.wikipedia.org/wiki/Webkit)) sin necesidad de emuladores y obtener una versión bastante cercana a la real.  
  
Para mejores resultados te recomiendo usar [Webkit](http://nightly.webkit.org/) en vez de Safari porque incluye un debugger muy similar al Firebug de Firefox, con estas dos herramientas juntas ya tienes lo básico para comenzar el largo camino del desarrollo web móvil.