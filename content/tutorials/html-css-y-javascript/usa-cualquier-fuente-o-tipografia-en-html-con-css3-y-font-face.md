---
title: "Usa cualquier fuente o tipografía en HTML con CSS3 y font-face"
author: Freddie
date: 2011-12-13
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 156808
originalUrl: https://www.cristalab.com/tutoriales/usa-cualquier-fuente-o-tipografia-en-html-con-css3-y-font-face-c102677l/
---

**@font-face es un atributo de [CSS3](https://www.cristalab.com/css3/) bastante oscuro que permite usar cualquier fuente en tus diseños. Lo mejor: funciona en Internet Explorer 6, por ende en todos los navegadores. Y nadie lo usa.**  
  
Implementarlo no es dificil. Y con este artículo eliminarás la necesidad de cosas odiosas como fuentes en imágenes PNG, SiFR o Cufón (sí, cufón es malisimo).  
  
Podrás diseñar todo lo que quieras para la web sin restricciones tipográficas.  
  

![](http://l4c.me/uploads/moon-font-face-example-1323816026_full550.png)

  

## Fuentes @font-face: ttf, woff, eot, svg

  
Todos conocen True Type (.ttf) y en menor medida Open Type (.otf), pero pocos conocen la amplia cantidad de formatos que existen en la web actual y esa es la principal razón para que nadie implemente (bien) **@font-face**.  
  
**TTF** es muy estándar pero no tiene protección ninguna. Es un formato abierto y reusable, por lo que fuentes privadas o propietarias (como Helvetica o Myriad Pro) al ponerlas en la web, son distribuidas. Esto está prohibido por la licencia del creador de la fuente ([historia larga](https://en.wikipedia.org/wiki/Intellectual_property_protection_of_typefaces)) y para ello, varios navegadores crearon estas opciones:  
  
**EOT:** El formato Embedded Open Type (.eot) fue creado por Microsoft como pionero en Internet Explorer 6 para agregar fuentes a través de font-face. Es bastante oscuro pero es la **única forma** de hacer que las fuentes funcionen en IE6, 7 y 8.  
  
**WOFF:** Web Open Font Format es el formato oficial de la W3C, creado por Mozilla y ahora apoyado por Chrome, Opera e IE9 y 10. También oscuro, pero también necesario.  
  
**SVG:** Scalable Vector Graphics es un formato de dibujo vectorial soportado por todos los navegadores y por herramientas como [Adobe Illustrator](https://www.cristalab.com/tags/illustrator/). SVG también puede contener fuentes por dentro, porque una fuente a fin de cuentas es un vector. SVG es obligatorio para darle soporte a Safari Mobile (iPhone, iPad).  
  

## Implementación de @font-face en CSS3 compatible con TODOS los navegadores

  
Para implementar una fuente en @font-face para todos los navegadores de escritorio o móviles, hay que convertirla a todos los formatos anteriores. Pero usando herramientas como [FontSquirrel @font-face generator](http://www.fontsquirrel.com/fontface/generator).  
  
La sintaxis de font-face es muy sencilla. Sólo colocas esto en las primeras lineas de tu CSS:  

**Código :**

```
@font-face
{
   font-family: "Cristalab";
   src: url("fuentefancy.eot");
   src: url("fuentefancy.eot?#amocristalab") format("embedded-opentype"),
        url("fuentefancy.woff") format("woff"),
        url("fuentefancy.ttf") format("truetype"),
        url("fuentefancy.svg#IDdelafuente") format("svg");
}
```

  

.eot siempre debe ir de primeras y siempre debe ir dos veces. Porque Internet Explorer 6, 7 y 8 son como un ex psicopata. Siempre quiere que le pongas de primeras ante el resto.

  

También recuerda que puedes agregar tantos @font-face como quieras. Simplemente declaras otro bloque @font-face y le pones otro font-family. Ya está.

  

Las fuentes SVG tienen un ID que debe ir frente a ellas con el signo #. Lo consigues abriendo el .svg con cualquier editor de texto y buscando el atributo "id".

  
  
Luego, simplemente usas la fuente con el nombre arbitrario que le diste. Por ejemplo, si quieres cambiar la fuente de todos los h1, sólo haces  

**Código :**

```
h1
{
   font-family: "Cristalab";
}
```

  
Así de fácil.  
  

## Google Fonts API

  
Google tiene una base de datos bastante interesante de tipografías abiertas donde, con una linea de código, ellos se encargan del CSS, detectan el navegador y envían, desde sus servidores, la fuente correcta. Es una forma fácil y sin dolor de implementar font-face, aunque estás limitado a las fuentes de Google.  
  
En Cristalab tenemos dos artículos detallados en el uso de Google Fonts:  
[Usa cualquier fuente en CSS y HTML con el Font API de Google  
](https://www.cristalab.com/tutoriales/usa-cualquier-fuente-en-css-y-html-con-el-font-api-de-google-c87822l/)[Google Fonts v2: Usa cualquier tipografía en HTML, mejorado](https://www.cristalab.com/tutoriales/google-fonts-v2-usa-cualquier-tipografia-en-html-mejorado-c97622l/)  
  

## Dos grandes ejemplos de @font-face ya implementados

  
Curiosamente, fue Microsoft, en el lanzamiento de Internet Explorer 9, quien hizo un sitio llamado **[Lost Worlds Fair](http://lostworldsfairs.com/)**, donde muestra dos muy impactantes ejemplos de uso de fuentes. El primero es [Moon](http://lostworldsfairs.com/moon/) (visto en la primera imagen de este artículo) y otro bastante poderoso es [El Dorado](http://lostworldsfairs.com/eldorado/).  
  

![](http://l4c.me/uploads/el-dorado-font-face-example-1323816073_full550.png)

  
  
Muchas fuentes gratuitas al 100% pueden ser encontradas en Fontsquirrel [@font-face kits](http://www.fontsquirrel.com/fontface) o en [Google Web Fonts](https://www.google.com/webfonts). O puedes convertir la que quieras mientras tengas la licencia.  
  
Ahora ya puedes crear diseños con **cualquier** tipografía. Hora de abandonar Arial, Times y Helvetica.  
  
_Lee los comentarios para dejar preguntas y quizás ya respondieron tu pregunta._