---
title: "Diseño de layout fluído y Responsive Design con media queries CSS"
author: LeonidasEsteban
date: 2012-04-25
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 56928
originalUrl: https://www.cristalab.com/tutoriales/diseno-de-layout-fluido-y-responsive-design-con-media-queries-css-c105349l/
---

Hoy vamos a enfrentar con código la base de una web pensada en Responsive Design estilo **Mostly fluid**. Para este [tutorial](https://www.cristalab.com/tutoriales/) te recomiendo leer [Responsive Design: Diseño receptivo y adaptivo en la Web](https://www.cristalab.com/tutoriales/responsive-design-diseno-receptivo-y-adaptivo-en-la-web-c105160l/).  
  

![](http://www.l4c.me/uploads/mas-o-menos-fluido-1-1335355461_full550.jpg)

  
  
Es importante definir bien el [HTML5](https://www.cristalab.com/tags/html5/) a nivel de contenedores para tener la mayor libertad al momento de manipularlas con "media queries" en el [CSS3](https://www.cristalab.com/tags/css3/). Este diseño está basado en 2 secciones principales que manejarán los demás contenedores hijos que se ven de color rojo y azul en nuestro mockup. Además, incluye una etiqueta de metadatos interesante: el **"viewport"**.  
  

## Viewport

  
El viewport es el área visible de nuestro navegador, de tal forma que podemos manipularla como se ve, haciendo que ese área visible sea igual al ancho de dispositivo, esto es súper importante para los dispositivos [móviles](https://www.cristalab.com/tags/moviles/). Veámoslo en el ejemplo:  
  
Código HTML5:  

**Código :**

```
<!doctype html>
<html lang="es">
<head>
   <meta charset="utf-8"/>
   <meta name="viewport" content="width=device-width"/>
   <title>Mayormente fluido</title>
   <link rel="stylesheet" href="patron1.css"/>
</head>
<body>
   <section>
      <h2>fila1 columna1</h2>
      <p>trolololol</p>
   </section>
   <section>
      <article class="fila1">
         <h2>fila2 columna1</h2>
         <p>trolololol</p>
      </article>
      <article class="fila2">
         <h2>fila2 columna2</h2>
         <p>trolololol</p>
      </article>
   </section>
</body>
</html>
```

  
  
  
Código CSS3:  

**Código :**

```
*{margin:0;}
article{
   float:left;
   width:50%;
}
body{
   background:#C3E5F9;
   color:white;
   font-size:16px;
   font-family:Arial;
   text-shadow:1px 1px 0 black;
}
section{
   background:#12A89D;
   margin:10px auto;
   overflow:hidden;
   padding:10px 0;
   text-align:center;
   width:1000px;
}
.fila1{
   background:#B30F2A;
}
.fila2{
   background:#1C4583;
}

@media screen and (max-width:1000px){
   section{
      width:100%;
   }
}

@media screen and (max-width:700px){
   article{
      width:100%;
   }
}
```

  
  
Es aquí en el CSS3 donde ocurre parte de la magia del Responsive Design, pero sin nuestro hermoso HTML5 esto no sería tan fácil. En un principio maquetamos todo de una forma estática, como si no existiera Responsive Design.  
  
De tal manera que nos queda así:  
  

![](http://l4c.me/uploads/r1-1335356366_full550.jpg)

  
  
Ahora en las últimas líneas de este CSS3 ocurren cosas nuevas. Nos encontramos con un **@media**, esto es lo que llamamos **media queries**.  
  

## Media Queries

  
Las media queries son consultas condicionales al estado del medio (medio es todo lo que pueda estar reproduciendo la web). En este caso, me interesa detectar el ancho del navegador, que obviamente se visualiza por pantalla, de tal forma que usamos **@media screen** y luego debemos darle la consulta que necesitamos. En este caso, un ancho máximo, quedando:  
  

**Código :**

```
@media screen and (max-width:1000px)
```

  
  
De esta forma podemos modificar estilos para resoluciones menores a 1000px de ancho.  
  

Dentro de los media queries se conserva toda la herencia de CSS, así que sólo debemos modificar lo necesario.

  
  
Ahora ha ocurrido algo que en nuestro navegador desktop a fullscreen no vemos, pero sí cuando redimensionamos hasta llegar a menos de 1000px de ancho.  
  

![](http://l4c.me/uploads/mostly-fluid-1335357842_full550.jpg)

  
  
Sí, sólo con cambiar el ancho de las etiquetas _seccion_ de un tamaño fijo de 1000px a un tamaño dinámico de 100% hacemos magia. De igual manera hacemos una segunda consulta a los medios para resoluciones aún más pequeñas, aplicando la misma regla de los _seccion_, pero esta vez para las etiquetas _articles_, obteniendo como resultado una web hermosa a una sola columna ![:)](/foros/images/smiles/icon_happy.gif)  
  

![](http://l4c.me/uploads/responsive-mostly-fluid-1335359259_full550.jpg)

  
  
**Y así es como logramos enfrentar el primer patrón de responsive design.**  
  
Todo el código de este ejercicio esta en [github](https://github.com/LeonidasEsteban/curso-responsive-design), puedes clonarlo y experimentar en base al ejemplo inicial ![:)](/foros/images/smiles/icon_happy.gif)  
  
Manda todo tu feedback (preguntas, comentarios etc) a este milo hilo o también en forma de tweet a [@LeonidasEsteban](https://twitter.com/leonidasesteban).