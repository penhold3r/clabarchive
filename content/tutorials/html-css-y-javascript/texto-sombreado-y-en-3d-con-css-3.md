---
title: "Texto sombreado y en 3D con CSS 3"
author: viruscorp
date: 2011-09-19
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 33793
originalUrl: https://www.cristalab.com/tutoriales/texto-sombreado-y-en-3d-con-css-3-c100706l/
---

Si has intentado crear texto en [3D](https://www.cristalab.com/tags/3d/) utilizando [CSS3](https://www.cristalab.com/tags/css3/) y [HTML5](https://www.cristalab.com/tags/html5/) y no te ha acabado de salir bien, te traigo un ejemplo que te ayudará a conseguir un texto como este:  
  

![](http://l4c.me/uploads/texto-3d-1316435461_full550.PNG)

  
  
Escribiremos por una parte el siguiente código fuente en HTML, refiriéndose a un CSS que crearemos posteriormente (texto.css):  
  

**Código :**

```
<html> 
   <head> 
      <title> Texto 3D </title>
      <link rel="stylesheet" href="texto.css" type="text/css">
   </head>
   <body class="collage none-bg">
      <div id="header">
            <h1 class="name-title">
           Cristalab Foro
          </h1>
         </div>
    </body>
</html>
```

  
  
Y a continuación crearemos el texto.css (en este caso en la misma ruta, sino poned el directorio que queráis)  
  

**Código :**

```
@charset "utf-8";
/* CSS Document */

#header h1 {
  font-weight: bold;
  font-size: 68px;
  font-family: "Arial";
  text-shadow: 0 1px 0 #ccc, 
               0 2px 0 #c9c9c9,
               0 3px 0 #bbb,
               0 4px 0 #b9b9b9,
               0 5px 0 #aaa,
               0 6px 1px rgba(0,0,0,.1),
               0 0 5px rgba(0,0,0,.1),
               0 1px 3px rgba(0,0,0,.3),
               0 3px 5px rgba(0,0,0,.2),
               0 5px 10px rgba(0,0,0,.25),
               0 10px 10px rgba(0,0,0,.2),
               0 20px 20px rgba(0,0,0,.15);
  color: #FFF;
  text-align: center;
}
```

  
  
Y eso es todo. Ahora editáis el contenido de entre las etiquetas H1 y ya es suficiente. Podéis cambiar también colores, tamaños y fuentes en la hoja de estilo.  
  
Espero que os haya sido útil. ¡Un saludo!