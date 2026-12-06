---
title: "Crear un reloj con Javascript y CSS"
author: danijazzero
date: 2012-12-04
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 30699
originalUrl: https://www.cristalab.com/tutoriales/crear-un-reloj-con-javascript-y-css-c108842l/
---

Hola! primero quiero presentarme: yo soy Daniel Barría, alias @danijazzero y este es mi primer aporte a la comunidad de Cristalab. Espero que les guste!, es un [reloj hecho en Javascript](https://www.cristalab.com/tags/javascript/), bastante sencillo pero a muchos les puede servir.  
  

![](http://clabie.com/uploads/50be170d0f0b86732c000004_o.jpg)

  
  
Estructura HTML:  

**Código :**

```
<!DOCTYPE html>
<html>
<head>
<script type="text/javascript" src="acciones.js"></script>
<link rel="stylesheet" type="text/css" href="estilos.css"/>
</head>


<body onload="Comenzar()">
<div id="txt">
</div>
</body>
</html>
```

  
  
El código de estilos.css:  

**Código :**

```
#txt{
    font-family:sans-serif;
    font-size: 23px;
    color:green;
    background-color: black;
    width: 200px;
    text-align: center;
    margin: 0 auto;
    border-width: 10px;
    border-color: green;
    border-radius: 25px;
    -moz-border-radius:25px;
}
```

  
  
Código de acciones.js con comentarios:  

**Código :**

```
function Comenzar()
{
var reloj=new Date();
var horas=reloj.getHours();
var minutos=reloj.getMinutes();
var segundos=reloj.getSeconds();
// Agrega un cero si .. minutos o segundos <10
minutos=revisarTiempo(minutos);
segundos=revisarTiempo(segundos);
document.getElementById('txt').innerHTML=horas+":"+minutos+":"+segundos;
tiempo=setTimeout(function(){Comenzar()},500); 
/*en tiempo creamos una funcion generica que cada 
500 milisegundos ejecuta la funcion Comenzar()*/
}

function revisarTiempo(i)
{
if (i<10)
  {
  i="0" + i;
  }
return i;
/*Esta funcion le agrega un 0 
a una variable i que sea menor a 10*/
}
```

  
  
Gracias por haber leído, saludos