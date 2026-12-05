---
title: "Cargar imágenes de otros dominios con PHP y Actionscript 3"
author: Keith_NT
date: 2010-01-12
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 16399
originalUrl: https://www.cristalab.com/tutoriales/cargar-imagenes-de-otros-dominios-con-php-y-actionscript-3-c83162l/
---

Al crear un visor de imágenes (con la clase [URLLoader](https://www.cristalab.com/tips/sustituir-loadvars-por-flash.net-en-actionscript-3-c34178l/)) me tope con que las imágenes que se cargaban de otros dominios no se les podia aplicar suavizado. Revisando los tips de esta pagina encontré algunas soluciones, pero ahora yo les propongo una mas.  
  
Para esto necesitamos la ayuda de [PHP](https://www.cristalab.com/tags/php/), el código seria el siguiente lo guardamos en un archivo y le damos un nombre **imagen.php**:  

**Código :**

```
<?php 
header("Content-Type: image/jpeg"); 
@readfile($_GET['imagen']);  
//@readfile($_POST['imagen']);  
//tambien exite un readImage o algo asi.
?>
```

  
Sólo le mandamos la dirección de la imagen (la URL que viene de un servidor distinto al nuestro), ya sea por POST o por GET, y esto sera así en [AS3](https://www.cristalab.com/tags/actionscript_3/):  

**Código :**

```
var loader:URLLoader = new URLLoader();
var urlimagen:String=”direccion imagen”;
var request:URLRequest = new URLRequest("imagen.php?imagen="+urlimagen);
loader.load(request);
```

  
Y con esto podemos aplicar suavizado a las imágenes de otros dominios. Lamentablemente de esta forma no podemos crear una precarga para la imagen, pero de cualquier forma espero les sirva ![:)](/foros/images/smiles/icon_happy.gif)  
  

![](http://l4c.me/uploads/smoothing-example-of-actionscript-3-1263279529_full550.jpg)