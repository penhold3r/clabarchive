---
title: "Dibujar un paisaje con CSS3"
author: Mariux
date: 2012-02-17
category: diseno-grafico
categoryName: "Diseño gráfico"
views: 27446
originalUrl: https://www.cristalab.com/tutoriales/dibujar-un-paisaje-con-css3-c103955l/
---

En esta ocasión veremos cómo [dibujar](https://www.cristalab.com/tags/dibujo/) un paisaje sencillo y colorido usando solamente [CSS3](https://www.cristalab.com/tags/css3/).  
  
Veamos el resultado final:  
  

![](http://l4c.me/uploads/paisaje-5-1329500398_full550.png)  
[Ver demo](http://www.sleepysky.com.ar/ejemplos/paisaje-css3/paisaje-css3.html)

  
  

## Crear formas irregulares usando Bordes

  
Comenzaremos con la técnica para hacer el edificio, puerta, ventana y troncos. Veamos qué pasa si formamos un cuadrado o rectángulo y desde el CSS3 le damos bordes bien anchos y, a cada borde, le damos un color diferente. Nos quedaría este resultado:  
  

![](http://l4c.me/uploads/bordes-1329500524_full550.png)

  
**css**  

**Código :**

```
<style type="text/css">
   .recuadro1{
   width:0px;
      border-top:50px solid violet;
      border-right:50px solid pink;
      border-bottom:50px solid yellow;
      border-left:50px solid limegreen;
      }
   </style>
```

  
  
**html5**  

**Código :**

```
<div id="ejemplo"></div>
```

  
  
Si le damos un ancho y ponemos en color transparente a 3 lados podemos obtener la siguiente forma:  
  

![](http://l4c.me/uploads/plano-1329500673_full550.png)

  
  

**Código :**

```
.recuadro1{             
   width:100px;
   height:100px;
   border-top: 0px solid transparent;
   border-left: 50px solid transparent;
   border-right: 50px solid transparent;      
   border-bottom: 50px solid hotpink;
   }
```

  
  
**Fíjense que el border-top está en 0 px.**  
  
De esos resultados nos valdremos para crear formas, en este caso haremos un edificio en una extraña perspectiva, tipo cartoon encimando 2 capas, una con borde inferior y la otra con borde superior:  
  

![](http://l4c.me/uploads/paisaje3-1329500846_full550.jpg)

  
  

**Código :**

```
.recuadro{
   position:relative;       
   width:100px;
   height:50px;
   border-top: 120px solid deeppink;
   border-left: 50px solid transparent;
   border-right: 50px solid transparent;
   border-bottom: 0px solid transparent;
   transform:rotate(-2deg); /*esto es para dejar mas cute al dibujo*/      
   z-index:3;         
   }
         
.recuadro1{
   position:relative;       
   width:100px;
   height:100px;
   border-top: 0px solid transparent;
   border-left: 50px solid transparent;
   border-right: 50px solid transparent;      
   border-bottom: 50px solid hotpink;
   transform:rotate(-2deg);
   margin:-270px 0 0 -5px;
   z-index:2;
   }
```

  
  
Con esta sola premisa podemos encimar diferentes capas con estas propiedades y así vamos formando nuestras figuras. también podemos en vez de encimar capas, usar :after y :before con posiciones absolutas.  
  

## Dibujar el edificio con css3

  

  
Como ya lo básico está explicado contaré como ir formando los elementos y al final pongo el codigo completo y el demo.  

  
Ya con esta premisa y aplicando solamente esta técnica podemos formar el dibujo del edificio, la ventana y la puerta. Para incentivar la perspectiva rotaremos un poco los elementos.  
  

## Márgenes

  
Debemos usar mucho margen negativo porque no olvidemos que para ir generando las formas estamos trabajando con rectángulos pero **sólo estamos visualizando uno de sus lados**. Veamoslo:  
  

![](http://l4c.me/uploads/paisaje4-1329501114_full550.png)

  
Agregamos la ventana y la puerta, todo esto con positiones relativas y usando z-index.  
  

## Dibujar los árboles

  
Se acuerdan del tutorial de [Animación de nubes con CSS3](https://www.cristalab.com/tutoriales/animacion-de-nubes-con-css3-c103135l/)? Usaremos la misma técnica para hacer los árboles.  
  
Tendremos 3 capas y las encimaremos. Luego les daremos forma redondeada con border-radius:  
  

![](http://l4c.me/uploads/paisaje5-1329501190_full550.png)

  
  

### El tronco

  
Se hace igual que con el edificio, sólo que lo haremos más alto y fino. A estos también les daremos una leve rotación para darle más perspectiva al dibujo.  
  

### Dibujar un camino

  
La calle que está al lado de la casa es una capa con border-radius ovalado y bastante grosor.  

**Código :**

```
.calle{
   width:1700px;
   height:500px;
   border-radius: 800px / 500px;
   behavior: url(pie.htc);
   border:100px solid white;
   position:relative;
   z-index:22;
   }
```

  
  
Luego sólo queda reacomodar los elementos con los valores relativos y márgenes para ir ubicándolos dentro de la composición.  
  

## Hacerlo crossbrowser

  
Se visualiza BIEN en chrome, safari, IE9 y 8.  
  

### border transparent

  
Ovbiamente esta es la peor parte ![:D](/foros/images/smiles/icon_sunrise.gif). La propiedad “transparent” se visualiza mal en Ópera, IE6 (WTF!) y Firefox.  
  

### El render en Firefox y Ópera

  
  
La superposición de los elementos y las transparencias no se ven muy bien en estos navegadores.  
  

![](http://l4c.me/uploads/opera-2-1329501372_full550.png)

  
  

![](http://l4c.me/uploads/ffx-1-1329501439_full550.png)

  
  
El render no sale bien en estos navegadores. Si alguien tiene algun hack oscuro que lo postee acá ![:)](/foros/images/smiles/icon_happy.gif)  
  
  

### border transparent en IE-6

  
Si todavía validas para IE6 aquí esta tu solución si deseas usar esta técnica con bordes transparentes.  
En IE6 los bordes que deberían estar transparentes se ven negros.  
  

![](http://l4c.me/uploads/ie6-1329501525_full550.png)

  
  
Esto lo solucionamos con un exótico y antiguo hack. Sólo debemos asignarle un color cualquiera a los bordes transparentes y aplicarle **filter: chroma** a ese color:  
  

**Código :**

```
/*----------------hack transparencia ie6 WTF!! >o< ----------*/
      
      *html .recuadro, *html .tronco, *html .ventana, *html .puerta
         {
         border-left: pink;
         border-right: pink;          
         border-bottom: pink;
         filter: chroma(color=pink);
         }
         
      *html .recuadro1
         {
         border-left: pink;
         border-right: pink;          
         border-right: pink;
         filter: chroma(color=pink);
         }
```

  
  
y la magia negra ocurre ![XD](/foros/images/smiles/icon_lol.gif)  
  

## Y qué pasa con los elementos rotados en IE?

  
Lamentablemente, IE tiene filtro para rotar, pero sólo hay 4 grados de rotación. Se puede usar también algún [javascript](https://www.cristalab.com/tags/javascript/), pero estas rotaciones utilizadas en el tutorial son muy sutiles, por lo que si no están no es una gran pérdida. No vale la pena recurrir a tanta magia negra por sólo 2 grados, no creen?  
  

![](http://l4c.me/uploads/ie8-1329501648_full550.png)

  
  
En la imagen solo habría que modificar un poco el margen y listo, pero la verdad... qué pereza no?? lo mismo para IE7, pero quién usa IE7?? ![:cool:](/foros/images/smiles/icon_cool.gif)  
  
Para los prefijos automáticos y los bordes redondeados utilicé [prefix-free](https://www.cristalab.com/tutoriales/prefijos-automaticos-en-css3-con-prefix-free-c103046l/) y [css-pie.htc](http://css3pie.com/).  
  
  
Y aquí el código final y el demo.  
  
HTML5  

**Código :**

```
<!DOCTYPE HTML>
<html lang="en-US">
   <head>
      <meta charset="UTF-8">
      <title>Ejemplo::Paisaje en CSS3</title>
      <link rel="stylesheet" type="text/css" href="style.css" media="all" />
      <script src="prefixfree.min.js"></script>
   </head>
   <body>      
      <div id="cuadro">
         <div class="sol"></div>
         <div class="tree1">
            <div class="arbol1"></div>
            <div class="arbol2"></div>
            <div class="arbol3"></div>
            <div class="tronco"></div>
         </div>
         <div class="edificio-todo">
            <div class="puerta"></div>
            <div class="ventana"></div>
            <div class="recuadro1"></div>
            <div class="recuadro"></div>
         </div>
         <div id="calle-cont">
            <div class="calle"></div>
         </div>
         <div class="tree">
            <div class="arbol1"></div>
            <div class="arbol2"></div>
            <div class="arbol3"></div>
            <div class="tronco"></div>
         </div>
      </div>
   </body>
</html>
```

  
  
CSS3  

**Código :**

```
body{
   background:deepskyblue;
   border-bottom: 400px solid orchid;    
   font-family: "Trebuchet MS", Arial, sans-serif;
   }
   
*{
   margin:0;
   }
/*------------------ejemplo  ------------*/
      .recuadro{
         position:relative;       
         width:100px;
         height:50px;
         border-top: 120px solid deeppink;
         border-left: 50px solid transparent;
         border-right: 50px solid transparent;
         border-bottom: 0px solid transparent;
         transform:rotate(-2deg);      
         z-index:3;
         
         }
         
      .recuadro1{
         position:relative;       
         width:100px;
         height:100px;
         border-top: 0px solid transparent;
         border-left: 50px solid transparent;
         border-right: 50px solid transparent;      
         border-bottom: 50px solid hotpink;
         transform:rotate(-2deg);
         margin:-270px 0 0 -5px;
         z-index:2;
         }
         
      .ventana{
         position:relative;
         margin:-200px 0 0 -5px;
         right:-30px;
         width:50px;
         height:70px;         
         border-top: 30px solid white;
         border-left: 5px solid transparent;
         border-right: 5px solid transparent;
         border-bottom: 0px solid transparent;
         transform:rotate(-4deg);
         z-index:4;
         }
         
         .puerta{
         position:relative;
         margin:130px 0 0 -5px;
         right:-70px;
         width:50px;
         height:100px;         
         border-top: 50px solid white;
         border-left: 10px solid transparent;
         border-right: 10px solid transparent;
         border-bottom: 0px solid transparent;
         transform:rotate(-2deg);
         z-index:5;
         }
         
      #cuadro{
         width:80%;
         height:200px;
         padding:50px;         
         margin:0 auto;
         }
         
      .sol{
         width:100px;
         height:100px;
         border-radius:100px;
         behavior: url(pie.htc);
         background:yellow;
         }
         
      .tree1{
         width:200px;
         height:180px;
         margin:50px 0 0 230px;      
         position:relative;
         z-index:20;
         transform: scale(0.8) rotate(-15deg);
         }
         
      .edificio-todo{
         width:300px;
         height:200px;         
         margin:-190px 0 0 300px;
         position:relative;
         z-index:21;
         }
      
      #calle-cont{
         width:93%;
         height:380px;
         overflow:hidden;
         position:relative;
         margin:-200px 0 0 200px;
         }
      
      .calle{
         width:1700px;
         height:500px;
         border-radius: 800px / 500px;
         behavior: url(pie.htc);
         border:100px solid white;
         position:relative;
         z-index:22;
         }
      
      .tree{
         width:200px;
         margin:-380px 0 0 500px;         
         position:relative;
         z-index:23;
         transform: scale(1.2) rotate(8deg);
         }
                        
      .arbol1{
         width:100px;
         height:80px;
         border-radius:100px /80px;
         behavior: url(pie.htc);
         background:yellowgreen;
         position:relative;
         z-index:9;
         }
         
      .arbol2{
         width:120px;
         height:100px;
         border-radius:120px /100px;
         behavior: url(pie.htc);
         background:yellowgreen;
         transform:rotate(-2deg);
         margin:-50px 0 0 30px;
         position:relative;
         z-index:8;
         }
         
      .arbol3{
         width:120px;
         height:100px;
         border-radius:100px /80px;
         behavior: url(pie.htc);
         background:yellowgreen;         
         transform:rotate(5deg);
         margin:-100px 0 0 -30px;
         position:relative;
         z-index:7;
         }
         
      .tronco{
         width:20px;
         height:200px;         
         border-top: 50px solid brown;
         border-left: 10px solid transparent;
         border-right: 10px solid transparent;
         border-bottom: 0px solid transparent;
         transform:rotate(-2deg);
         z-index:6;
         margin:-20px 0 0 30px;
         position:relative;
         }
         
      /*----------------hack transparencia ie6 WTF!! >o< ----------*/
      
      *html .recuadro, *html .tronco, *html .ventana, *html .puerta
         {
         border-left: pink;
         border-right: pink;          
         border-bottom: pink;
         filter: chroma(color=pink);
         }
         
      *html .recuadro1
         {
         border-left: pink;
         border-right: pink;          
         border-right: pink;
         filter: chroma(color=pink);
         }
```

  
  
[Ver demo](http://www.sleepysky.com.ar/ejemplos/paisaje-css3/paisaje-css3.html)  
  
Espero les sirva y se haya entendido la técnica. Si tienen dudas, consejos, hack, filtros o algún screenshot los postean por acá.