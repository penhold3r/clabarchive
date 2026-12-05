---
title: "Mejora la accesibilidad de elementos ocultos con Jquery/CSS"
author: ivanfc0o
date: 2009-04-09
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 19631
originalUrl: https://www.cristalab.com/tutoriales/mejora-la-accesibilidad-de-elementos-ocultos-con-jquery-css-c71325l/
---

Luego de ver el tip de [M@U](https://www.cristalab.com/usuario/29734-m@u) sobre [Limpiar desperfectos de \[url=http://www.cristalab.com/tips/tags/css\]css](https://www.cristalab.com/tips/limpiar-desperfectos-de-css-y-javascript-por-demora-de-carga-c70478l/) y [javascript](https://www.cristalab.com/tips/tags/javascript) por demora de carga\[/url\] recordé un tip que suele ser muy útil en el manejo de **jquery** y CSS para mejorar la accesibilidad.  
  
Agregarle una clase al elemento **<html>**:  
  

**Código :**

```
$("html").addClass("js");
```

  
  
Con este _pequeño detalle_ le sumamos una característica tipo "condicional" al trabajar con **CSS** para detectar si javascript está activado o no, abajo les explico mejor.  
  
Supongamos que tenemos un **div** oculto que aparecemos con [jquery](https://www.cristalab.com/tips/tags/jquery), algo parecido [al ejemplo de m@u](http://mau.cristalab.com/Tips/jQuery/001.html). Entonces naturalmente ocultamos el div mediante css:  
  

**Código :**

```
<style type="text/css">
.div_oculto{ display: none; }
</style>

<!-- boton que aparecerá el div -->
<a class="show" href="#">Mostrar div</a>
<!-- div que se ocultará al cargar la página -->
<div class="div_oculto">
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed eiusmod ipsum dolor sit amet et dolore magna aliqua. Ut enim ad ipsum dolor sit amet.
</div>
```

  
  
y lo mostraríamos con **jquery**:  
  

**Código :**

```
$(document).ready(function() {
$(".show").click(function(){ $(".div_oculto").show(); });
});
```

  
  
Todo está bien, funciona. [Aquí el ejemplo](http://www.famezstudios.com/tips/jshtml.html) para que me crean.  
  

### ¿Pero cuál es el problema de esto?

  
En caso de que el visitante sea parte del bajo porcentaje de usuarios que navegan sin javascript activado, ese usuario no tendría acceso al contenido del div oculto. Pueden probar desactivar javascript en su navegador y después [visitar de nuevo el ejemplo](http://www.famezstudios.com/tips/jshtml.html) para que entiendan de que hablo.  
  
Entonces, aquí viene la solución y la manera de usar el antes comentado **$("html").addClass("js");**  
  
**HTML Y CSS:**  

**Código :**

```
<style type="text/css">
.js .div_oculto{ display: none; }
</style>

<!-- boton que aparecerá el div -->
<a class="show" href="#">Mostrar div</a>
<!-- div que se ocultará al cargar la página -->
<div class="div_oculto">
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed eiusmod ipsum dolor sit amet et dolore magna aliqua. Ut enim ad ipsum dolor sit amet.
</div>
```

  
  
**Jquery:**  
  

**Código :**

```
$(document).ready(function() {
$("html").addClass("js");
$(".show").click(function(){ $(".div_oculto").show(); });
});
```

  
  
Despues de agregarle la clase **js** al elemento **HTML** del documento tendremos acceso a, como dije anteriormente, una especie de condicional para usar en la hoja de estilo:  
  

**Código :**

```
<style type="text/css">
.js .clase {
/* Estilo que se ejecutará SOLAMENTE si el navegador tiene javascript activado */
}
.clase {
/* Estilo que se ejecutará tenga o no javascript activado */
}
</style>
```

  
  
Y listo, ahora en el [ejemplo con esta técnica aplicada](http://www.famezstudios.com/tips/jshtml2.html) pueden ver el contenido del **div** sin importar si cuentas con javascript activado o no. Simple, pero útil.