---
title: "Cambiar la URL sin recargar con HTML5 / PushState();"
author: ivanfc0o
date: 2011-02-03
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 81335
originalUrl: https://www.cristalab.com/tutoriales/cambiar-la-url-sin-recargar-con-html5-pushstate-c94749l/
---

Hace tiempo el [hash de la url](https://www.cristalab.com/tutoriales/utilizando-el-hash-con-javascript-y-ajax-c70657l/) era el único método para que las aplicaciones AJAX y [Flash](https://www.cristalab.com/tutoriales/usar-atras-y-adelante-del-browser-en-swf-de-flash-c25458l/) soportaran la interacción de historial, tu sabes, el botón "Atras" y "Adelante" del navegador. Personalmente utilizo mucho el hash en mis aplicaciones, por eso hace tiempo cree un [tip sobre el uso del hash](https://www.cristalab.com/tutoriales/utilizando-el-hash-con-javascript-y-ajax-c70657l/) aquí en cristalab. Es tiempo de actualizar..  
  

## El hash es historia. ¡Hola pushState!

  
**[HTML5](https://www.cristalab.com/tags/html5/)** incluyó _[pushState();](http://dev.w3.org/html5/spec/history.html#dom-history-pushstate)_ un método del objecto _window.history_ de **javascript** que se encarga de cambiar directamente la url actual del navegador sin necesidad de refrescar la página. Por razones de seguridad sólo podrás cambiar el PATH del dominio y no la URL completa. La manera de usar este método es el siguiente..  
  

**Código :**

```
window.history.pushState(data, "Titulo", "nueva_url.html");
```

  
  

*   **Primer argumento (Object o String):** Datos almacenados que podrán ser recogidos con el evento [window.onpopstate](http://dev.w3.org/html5/spec-author-view/history.html); activado cuando se usa un _pushState()_ o _replaceState()_.  
    
*   **Segundo argumento (String):** Asigna un título a la nueva URL. El título (_ó <title>_) del documento no cambiará. Es más una descripción para el manejo de historial que otra cosa.  
    
*   **Tercer argumento (String):** La nueva ruta a mostrár en el documento.

  

## Usos, ventajas e información

  
Con este método se puede mejorar la usabilidad, seo y entre otras cosas el manejo de historial en las aplicaciones web. Ese famoso problema de la URL al utilizar ajax, ese que te impedía compartir la página ó agregar a favoritos puede términar.  
  
Por otro lado, este método **aún no** es soportado por **todos** los navegadores. Actualmente es soportado por la última versión de Chrome y Safari. En la versión 4 de Firefox ya vendrá [implementado](https://developer.mozilla.org/en/DOM/Manipulating_the_browser_history).  
  
¿Entonces aún no lo puedo útilizar? Tú decides. Actualmente **Facebook** y **Flickr** ya utilizan esta característica, aunque en los navegadores no soportados utilizan una versión alternativa con Hash.  
  
Muy pronto dejaremos de necesitar [librerías alternativas](http://www.asual.com/swfaddress/) para lograr este detalle.  
  

[Ejemplo aquí](http://pastehtml.com/view/1d1z03x.html)

  
**Recuerda probarlo con un navegador que soporte la característica**. Si no, simplemente verás un hash aparecer.