---
title: "Sombras con CSS"
author: unknown
date: 2006-04-26
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 75554
originalUrl: https://www.cristalab.com/tutoriales/sombras-con-css-c22147l/
---

Bueno, he revisado varios tutoriales acerca de sombras con [CSS](https://www.cristalab.com/tips/tags/css) y ninguno me ha resultado sencillo. Es decir, soy principiante en esto del [CSS](https://www.cristalab.com/tips/tags/css) y veía muchos atributos raros y esas cosas. Ninguno me resultaba fácil de asimilar.  
Ya cansado, decidí hacerlo a mi manera. Es muy simple y no está nada mal. Sé que puede mejorarse y mucho. La idea es que puedan hacerlo los principiantes como yo. Vamos al grano:  
  
La idea es tener un recuadro con texto y la sombra del mismo. Para ello, utilicé tres etiquetas DIV.  
  

![](https://www.cristalab.com/images/tips/css/sombras-css/1.jpg)

  
  
Como verán, dentro del contenedor tenemos la div del texto y la sombra. La div del texto se encuentra dentro de la div sombra. Ahora, al darle márgenes negativos al texto, se logra "desfazarlo" y lograr el efecto.  
  
Veamos el código:  
  

**Código :**

```
<style type="text/css">
body{
   margin:0;
   padding:0;
   text-align:center;
   font-family:"Trebuchet MS", Arial, Verdana;
   font-size:12px;
}
/* Aquí modificamos el Contenedor*/
#cont{
   text-align:center;
   padding: 5px;
   margin: 0 auto;
   width:500px; 
}
/* Ahora la sombra */
#sombra{
   margin:10px;
   background:#CCCCCC; /* Color de la sombra */
   border: solid 1px #CCCCCC; /* Color del borde */
   width: 500px;
}
/* Veamos el texto */
#text{
   border:solid 1px #CCCCCC;
   margin:-10px 2px 2px -10px; /* Aqui están los famosos márgenes negativos*/
   padding:2px;
   background:#FFFFFF; /* Le damos un color de fondo */
}
</style>
```

  
  
**¿Cómo lo aplicamos?**  
  

**Código :**

```
<div id="cont">
   <div id="sombra">
      <div id="text">Aquí colocas tu texto.</div>
   </div>
</div>
```

  
  
El resultado.  
  

![](https://www.cristalab.com/images/tips/css/sombras-css/2.jpg)

  
  
**¿Y que hay de las imágenes?**  
  
Pues, es lo mismo. Sólo cambio un atributo en el contenedor:  
  

**Código :**

```
#cont{
   text-align:center;
   padding: 5px;
   margin: 0 auto;
   /* width:500px; */ float: left; 
}
```

  
  
Ahora lo aplicamos:  
  

**Código :**

```
<div id="cont">
   <div id="sombra">
      <div id="text"><img src="imagen.jpg" /></div>
   </div>
</div>
```

  
  
El resultado.  
  

![](https://www.cristalab.com/images/tips/css/sombras-css/3.jpg)

  
  
¿Qué les parece? ![:D](/foros/images/smiles/icon_sunrise.gif)