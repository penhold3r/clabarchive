---
title: "Recargar pagina al cerrar colorbox o nyroModal"
author: bucle_infinito
date: 2010-02-22
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 18481
originalUrl: https://www.cristalab.com/tutoriales/recargar-pagina-al-cerrar-colorbox-o-nyromodal-c84855l/
---

Para todos aquellos que tuvieron problemas al intentar recargar la pagina al cerrar las ventanas generadas por estos plugins de [jQuery](https://www.cristalab.com/tips/tags/jquery) acá les dejo unos métodos que les podrían resultar útiles:  
  
Para [colorbox](http://colorpowered.com/colorbox/):  

**Código :**

```
$(document).ready(function() {
   $().bind('cbox_closed',function() {  
      location.reload(true); 
   }); 
}
```

  
Para [nyroModal](http://nyromodal.nyrodev.com/)  

**Código :**

```
//Esto recargará la pagina cada vez que se cierra cada nyroModal
$(function() {
  $.nyroModalSettings({
    endRemove: function() {
      window.location.reload();
    }
  });
});

//para permitir que solo algunas ventnas tengan este comportamiento
//realizamos lo siguiente:
$(function() {
  $('.myNyroModal').nyroModal({
    endRemove: function() {
      window.location.reload();
    }
  });
});
//En este caso cada ventana con atributo class="myNyroModal" recargará
//la pagina en cuestion
```

  
Espero les sirva, a mi me costó mucho tiempo dar con la solucion pero al fin la encontre y la queria compartir con ustedes.  
Saludos a todos