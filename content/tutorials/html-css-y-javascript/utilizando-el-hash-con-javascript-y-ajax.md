---
title: "Utilizando el hash con javascript y ajax"
author: ivanfc0o
date: 2009-03-25
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 62753
originalUrl: https://www.cristalab.com/tutoriales/utilizando-el-hash-con-javascript-y-ajax-c70657l/
---

Hace tiempo vimos gracias a _[dano](https://www.cristalab.com/usuario/306-dano)_ que el [hash puede ser útil para flash](https://www.cristalab.com/tips/usar-atras-y-adelante-del-browser-en-swf-de-flash-c25458l/). Sin embargo, ahora que están tan de moda las aplicaciones **RIA**, grandes como facebook y [gmail](https://www.cristalab.com/tips/ver-solo-los-correos-sin-leer-al-abrir-gmail-c55646l/) dan unos excelentes usos para el **hash** útilizando javascript y ajax para dar mejor experiencia al usuario.  
  

## Primero que nada.. ¿Qué es el hash?

  
El hash es el contenido de una url que parte desde el signo de numero(#). Ej:  
  

**Código :**

```
Url: http://www.example.com/index.html#algo-aqui
Hash: #algo-aqui
```

  
  
La forma más común de utilizarse y que quizás mucho ya conocen es la de hacer un scroll en la pantalla a la etiqueta HTML con esa ID asignada.  
  
Si en la url el hash indica, por ejemplo.. #4 (http://www.dominio.com/pagina.html**#4**); el navegador desplazará la pantalla hasta el elemento qué posea ese ID. [Aquí tienen un ejemplo](http://www.famezstudios.com/hash_tip/hash_basico.htm) para que quede claro.  
  

## Hash con javascript

  
  
La forma de obtener el hash con javascript es la siguiente:  

**Código :**

```
window.location.hash;
```

  
Sería práctico almacenarlo en una variable si lo vas a utilizar.  

**Código :**

```
var jash = window.location.hash;
```

  
Ahora para empezar a trabajar con él haremos un pequeño script, quizás inútil pero servirá de referencia. Lo que haremos será mostrar una alerta con el contenido del hash que se tenga en la barra de direcciones.  
  

**Código :**

```
// obtenemos el hash
var jash = window.location.hash;
// lo imprimimos
alert("Tu hash es: "+jash);
```

  
  
**Ejemplos:**  
[Enlace con hash 1](http://www.famezstudios.com/hash_tip/hash_mensaje.htm#1)  
[Enlace con hash 2](http://www.famezstudios.com/hash_tip/hash_mensaje.htm#2)  
[Enlace con hash 3](http://www.famezstudios.com/hash_tip/hash_mensaje.htm#3)  
_(Todos los enlaces envian al mismo archivo pero con diferente hash)_  
  

## Jquery y ajax

  
Primero que nada aclaro, usaré jquery para evitar adentrarnos en ajax directamente, es un tip para manejar el hash y si sabes utilizar ajax, facilmente podrás adaptarlo a tus necesidades.  
  
Una de las _GRANDES_ desventajas de hacer cargas asycronas(ajax) es que lo hacen sin mover nada en la url y al intentar compartir la url con un amigo o por email es muy probable que el destinario no vea exactamente lo que tú estás viendo; pero por supuesto, esto puede cambiar con **hash**. Hagamos un experimento..  
  
Vamos a hacer una pequeña modificación del tutorial de [ryuz](https://www.cristalab.com/usuario/13629-ryuz) en el que hace [cargas de archivos html con jquery](https://www.cristalab.com/tips/cargar-html-externo-con-jquery-c42442l/).  
[Este es el archivo modificado](http://www.famezstudios.com/hash_tip/external_load.htm) y el código está a continuación:  
  
  

**Código :**

```
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<title>Tabs con hash y ajax</title>
<script type="text/javascript" src="/jquery.js" ></script>
<script type="text/javascript">
$(document).ready(function(){
   //###### Código agregado para detectar si hay hash
    //obtener hash
   var jash = window.location.hash;
    // comprobamos si existe un hash valido
   if(jash.length > 1){
      // si existe buscamos el enlace que contiene ese hash en el href y cojemos su atributo "title"
      var href = $("a[@href="+jash+"]").attr("title");
      // cargamos la página que se solicita vía hash
      $("#show").load(href);
   }
   //######
   
   
   //código del menu, nada nuevo aquí
   $("#nav a").click(function(){
      var href = $(this).attr("title");
      $("#show").load(href);
   });
});
</script>
</head>
<body>
<!-- menu -->
<ul id="nav">
   <li><a href="#default" title="e1.html">Inicio</a></li>
   <li><a href="#enlace2" title="e2.html">Enlace 2</a></li>
   <li><a href="#enlace3" title="e3.html">Enlace 3</a></li>
   <li><a href="#enlace4" title="e4.html">Enlace 4</a></li>
   <li><a href="#enlace5" title="e5.html" >Enlace 5</a></li>
</ul>
<!-- contenedor donde cargaremos el html externo -->
<div id="show"></div>
</body>
</html>
```

  
  
  
No entraré en detalles respecto a la modificación, si ya leíste y entendiste el tip de [cómo crear cargas html externas con jquery](https://www.cristalab.com/tips/cargar-html-externo-con-jquery-c42442l/) supongo que entenderás la modificación que hice con sólo ver el código.  
  
Está bien, explico un poco.. Con esta modificación que hice agregamos/cambiamos el hash de la url haciendo que la url sea diferente en cada sección, y lo más importante, detectamos si existe un hash válido y mostramos la sección que se solicita. Si no lo vieron arriba [aquí tienen de nuevo el enlace](http://www.famezstudios.com/hash_tip/external_load.htm). De esta manera te puedo enviar [directamente a la sección numero 4](http://www.famezstudios.com/hash_tip/external_load.htm#enlace4).  
  
Tengo que aclarar que aunque el **hash** puede tener un uso muy potente para seo, como podrán ver en [este enlace](https://vimeo.com/3193850) (vídeo en ingles); no debería ser el remplazo de las [urls amigables y permalinks básicos](https://www.cristalab.com/blog/optimizacion-de-urls-y-posicionamiento-en-buscadores-c21093l/) que ya todos conocemos. Google **NO** toma en cuenta el hash al momento de indexar, por lo que estas urls..  
  

**Código :**

```
http://www.example.com/seccion/#ds
http://www.example.com/seccion/
http://www.example.com/seccion/#Com45
http://www.example.com/seccion/#445532q
http://www.example.com/seccion/#file.html
http://www.example.com/seccion/#6
```

  
  
Son exactamente la misma sección para google y demás motores de búsqueda. Sólo aclaro.  
  
Bueno, es todo.. Espero les haya sido útil, estos sólo fueron unos ejemplos básicos pero se pueden hacer [cosas muy interesantes](http://www.famezstudios.com/fotohash/) con el hash para dar interactividad y usabilidad a tus aplicaciones.  
  
Les toca experimentar. ![:wink:](/foros/images/smiles/icon_wink.gif)