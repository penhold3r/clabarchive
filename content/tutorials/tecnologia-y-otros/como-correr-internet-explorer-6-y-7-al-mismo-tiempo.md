---
title: "Cómo correr Internet Explorer 6 y 7 al mismo tiempo"
author: NEO_JP
date: 2006-11-09
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 188222
originalUrl: https://www.cristalab.com/tutoriales/como-correr-internet-explorer-6-y-7-al-mismo-tiempo-c30716l/
---

Hace varios días logré correr simultáneamente Internet Explorer 7 e Internet Explorer 6 en mi trabajo. Después de una larga sesión de pruebas creo que es hora de enseñarles como.  
  

[![](http://static.flickr.com/84/277359576_7f79930c22_m.jpg)](http://www.flickr.com/photos/neojp/277359576/)

  
  

**Advertencia:** Este artículo sólo es útil para ese tipo de gente rara y masoquista, que se hacen llamar _Desarrolladores web de frontend_. Si no eres uno de ellos, entonces no necesitas leer esto, no necesitas estar aquí. Seamos _más claros_, **vete**.

  
¿Aún sigues aquí? Bueno.. el motivo principal por el que un desarrollador web tenga la necesidad de correr 2 clientes diferentes de Internet Explorer quizás sea sencilla. Soporte, compatibilidad y beta testing (pruebas).  
  
IE7 solucionó varios problemas de CSS/JS que tenía IE6, y eso es muy bueno; pero no todo es perfecto. ¿Qué pasaría si nos contratan para trabajar un sitio que deba ser compatible con los navegadores actuales e IE6? ¿Cómo estamos seguros que ese grandioso y mega script 2.0 que mezcla css avanzado, con javascript, ajax y muchas esquinas redondeadas realmente funciona en todos los navegadores?  
  
Entonces es aquí cuando [Multiple IE](http://tredosoft.com/Multiple_IE) llega al rescate (si si, "IE to the rescue" ...). El proceso de instalación es muy sencillo (Si [Reyner](http://www.reynersibaja.com/), tú también podrás hacerlo ![;-)](/foros/images/smiles/icon_wink.gif) ), y se puede resumir en en 3 pasos.  

*   Descargar e Instalar [Internet Explorer 7](http://www.microsoft.com/windows/ie/).  
    
*   Descargar e Instalar [Multiple IE](http://tredosoft.com/files/multi-ie/multiple-ie-setup.exe) creado por [Yousif Al Saif](http://tredosoft.com/user/1).  
    
*   En el proceso de instalación de Multiple IE, [Seleccionar las versiones](http://tredosoft.com/files/multi-ie/setup1.png) de IE deseadas.

  

![](http://tredosoft.com/files/multi-ie/setup1.png)

  
Y así tenemos versiones diferentes de IE que pueden correr simultáneamente sin problemas entre uno y otro\*  
  
Hey! hasta reconocen las condicionales de IE! Que más podemos pedir? Ah si, que Microsoft esté de bueno humor y haga mejores implementaciones de las specs. de la [w3c](http://www.w3.org/).  
  
\* este es un proyecto experimental, nadie asegura que vaya a funcionar al 100% y IE4 tiene algunos pequeños problemas, Yousif comenta más sobre esto en [su web](http://tredosoft.com/Multiple_IE).