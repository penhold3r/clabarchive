---
title: "Centrar un div horizontal y verticalmente con CSS"
author: The Fricky!
date: 2007-09-25
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 264659
originalUrl: https://www.cristalab.com/tutoriales/centrar-un-div-horizontal-y-verticalmente-con-css-c46147l/
---

Sabemos que es muy sencillo centrar verticalmente una imagen, o incluso toda la nuestra página, en el navegador, haciendo uso de margin:0 auto (si no sabes de qué estamos hablando es mejor que veas antes [este tutorial](https://www.cristalab.com/tutoriales/125/centrar-div-horizontal-en-css); ¿pero qué pasa si nuestro site es una película flash o queremos colocar una imagen anunciando mantenimiento o la fecha de inauguración de nuestro site y queremos que esté **centrado horizontal y verticalmente**?  
  
Bien, este es un sencillo [tip](https://www.cristalab.com/tips/) que nos permitirá hacerlo sin importar el tamaño del navegador, pero con una salvedad, sólo funciona con elementos de tamaño fijo. Dicho esto, comencemos.  
  
Lo primero que haremos es insertar el elemento que queremos centrar, una imagen por ejemplo, y colocarle un identificador.  
  

**Código :**

```
<img src="img/central.jpg" id="central" height=200px width=200px/>
```

  
  
Hecho esto, colocamos en nuestro css:  
  

**Código :**

```
#central{
    position:absolute;
    top:50%;
    left: 50%;
    margin-top: -100px;
    margin-left: -100px;
}
```

  
  
¡Y eso es todo! Expliquemos el código:  

**Código :**

```
position:absolute;
```

  
Al colocar la propiedad **position** en **absolute** hacemos que se rija por las coordenadas absolutas de la página, sin importar si se encuentra o no en algún contenedor.  

**Código :**

```
top:50%;
left:50%;
```

  
Empuja nuestro elemento colocando su **esquina superior izquierda** en el centro de la página.  

**Código :**

```
margin-top: -100px;
margin-left: -100px;
```

  
Colocamos un **margen negativo** al **tope** (la mitad del alto) y a la **izquierda** (la mitad del ancho), para colocarlo al centro del elemento. ¡Y ya! ![:lol:](/foros/images/smiles/icon_lol.gif)  
  
Espero que les sea útil. Un [tip](https://www.cristalab.com/tips/) sencillo pero con un resultado elegante. ![;)](/foros/images/smiles/icon_wink.gif)