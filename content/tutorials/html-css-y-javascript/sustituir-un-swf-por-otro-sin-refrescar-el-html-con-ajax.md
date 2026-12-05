---
title: "Sustituir un SWF por otro sin refrescar el HTML con Ajax"
author: Zguillez
date: 2009-07-30
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 19120
originalUrl: https://www.cristalab.com/tutoriales/sustituir-un-swf-por-otro-sin-refrescar-el-html-con-ajax-c76818l/
---

En este sencillo [Tip](https://www.cristalab.com/tips/) mostraré un ejemplo de como **sustituir un archivo SWF** de una página HTML por otro **sin necesidad de refrescar la página**. ([ejemplo](https://www.cristalab.com/zguillez/ajax/putswf/index.html))  
  
Para ello utilizaremos [SwfObject](https://www.cristalab.com/tips/tags/swfobject) y JQuery. En realidad [JQuery](https://www.cristalab.com/tips/tags/jquery) no haria falta utilizarlo ya que quien sustituirá el SWF será SwfObject y podriamos hacer la llamada con una simple funcion [Javascript](https://www.cristalab.com/tips/tags/javascript). Pero nunca está de más ver un poco de [Ajax](https://www.cristalab.com/tips/tags/ajax) ![:P](/foros/images/smiles/icon_razz.gif)  
  
Para empezar nos descargaremos las librerias:  

*   [http://code.google.com/p/swfobject/downloads/list](https://code.google.com/p/swfobject/downloads/list)  
    
*   [http://docs.jquery.com/Downloading\_jQuery#Download\_jQuery](http://docs.jquery.com/Downloading_jQuery#Download_jQuery)

  
Lo primero será colocar nuestra pelicula SWF dentro de la página HTML con SwfObject de la forma típica. Creando una DIV y asignandole ahí la pelicula SWF. Lo haremos creando una función que reciba el parámetro de la URL del SWF para poder volver a llamar esa función más adelante:  
  

**Código :**

```
<html>
    <head>
        <script type="text/javascript" src="swfobject.js"></script>
        <script>
            function putSWF(swf){
                swfobject.embedSWF(swf, "flash", "320", "240", "10.0.0", "expressInstall.swf");
            };
         putSWF("a.swf");
        </script>
    </head>
    <body>
        <div id="flash"></div>
    </body>
</html>
```

  
  
Ahora crearemos unos cuantos links con los que queremos cambiar de pelicula SWF pero sin cambiar de página HTML. Los colocaremos en otro DIV y asignaremos a cada enlace un ID diferente:  
  

**Código :**

```
<body>
        <div id="botonera">
            <p>
                <a id="a" href="#">a.swf</a>
                - <a id="b" href="#">b.swf</a>
                - <a id="c" href="#">c.swf</a>
            </p>
        </div>
        <div id="flash"></div>
    </body>
```

  
  
Podríamos hacer que cada enlace volviera a ejecutar la función Javascript y listo, pero haremos el ejemplo más c00l utilizando JQuery.  
  
Primero definiremos un objeto en el que guardaremos una relación entre los ID de los enlaces y la pelicula SWF que han de abrir.  
  

**Código :**

```
var swfRef = {
     a: "a.swf",
     b: "b.swf",
     c: "c.swf"
};
```

  
  
Y por último crearemos una función de JQuery que asignará a cada enlace la llamada a la función Javascript pasandole el parámetro que toca. Tambien sustituiremos la primera llamada.  
  

**Código :**

```
$(function(){
       $.each(swfRef, function(i, val){
              $("#" + i).click(function(){
                     putSWF(val);
              });
       });
       $("#a").click();
});
```

  
  
Y listo, ahora cada enlace sustituye el SWF por otro dentro de la misma página.  
  
Aqui se puede ver el ejemplo: [http://www.cristalab.com/zguillez/ajax/putswf/index.html](https://www.cristalab.com/zguillez/ajax/putswf/index.html)  
  
Y el código completo:  
  

**Código :**

```
<html>
    <head>
        <script type="text/javascript" src="swfobject.js"></script>
        <script src="lib/jquery/jquery-1.3.2.js"></script>
        <script>
            function putSWF(swf){
                swfobject.embedSWF(swf, "flash", "320", "240", "10.0.0", "expressInstall.swf");
            };
            var swfRef = {
                a: "a.swf",
                b: "b.swf",
                c: "c.swf"
            };
            $(function(){
                $.each(swfRef, function(i, val){
                    $("#" + i).click(function(){
                        putSWF(val);
                    });
                });
                $("#a").click();
            });
        </script>
    </head>
    <body>
        <div id="botonera">
            <p>
                <a id="a" href="#">a.swf</a>
                - <a id="b" href="#">b.swf</a>
                - <a id="c" href="#">c.swf</a>
            </p>
        </div>
        <div id="flash"></div>
    </body>
</html>
```