---
title: "Input con comandos de voz en HTML5"
author: Kinduff
date: 2012-01-11
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 24269
originalUrl: https://www.cristalab.com/tutoriales/input-con-comandos-de-voz-en-html5-c103177l/
---

Desde la versión de **Google [Chrome](https://www.cristalab.com/tags/chrome/) 11** se implementó un servicio de análisis de voz. Con esto es posible hablarle a un campo de texto y este mismo escribirá lo que nosotros decimos. Todo esto gracias a [HTML5](https://www.cristalab.com/tags/html5/).  
  
Si no me explico bien abre el siguiente demo con [Google Chrome](https://www.google.com/chrome) y haz clic en el ícono del micrófono ![](http://l4c.me/uploads/microfono-1326262170_full550.png) para activar este servicio.  
  

[![](http://l4c.me/fullsize/speech-demo-1326262796.png)  
Ir a demo](http://abarcarodriguez.com/webkitspeach/)

  
  
¿Impresionado? Yo también. Para agregar este campo simplemente tendremos que agregar el siguiente valor a nuestro input: **x-webkit-speech**.  

**Código :**

```
<input type="text" x-webkit-speech />
```

  
Para detectar cuando alguien dejó de hablar lo hacemos con **onwebkitspeechchange**, como muestra el ejemplo.  

**Código :**

```
<input id="hablame" type="text" x-webkit-speech speech error onwebkitspeechchange="funcionGenial();"/>
```

  
Si quieremos obtener la variable, el método más simple es con [jQuery](https://www.cristalab.com/tags/jquery/), de la siguiente manera.  

**Código :**

```
var variable = $("#hablame").val();
```

  
Para detectar incapacidad de navegador de ejecutar esta utilidad, lo podemos hacer con la siguiente línea.  

**Código :**

```
if (document.createElement("input").webkitSpeech === undefined) {
   document.write("<p>Lo siento, tu navegador no soporta esta función.</p>");
}
```

  
Aún está desarrollándose, existen errores al momento de detectar lo que dices pero para eso nos dieron mandíbulas, para vocalizar.  
  
Cualquier duda, comentario o sugerencia, sígueme en twitter ([@kinduff](https://twitter.com/kinduff)), o bien, dejame un comentario aquí.