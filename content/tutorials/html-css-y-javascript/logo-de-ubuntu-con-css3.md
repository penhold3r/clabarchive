---
title: "Logo de Ubuntu con CSS3"
author: carlosssasd
date: 2011-12-28
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 13910
originalUrl: https://www.cristalab.com/tutoriales/logo-de-ubuntu-con-css3-c102953l/
---

En mi búsqueda de nuevas tecnologías me he encontrado con [CSS3](https://www.cristalab.com/tags/css3/), y específicamente con la creación de logos. Los logos con CSS3 son muy fáciles de hacer, con un poquito de razonamiento se les va dando forma hasta encontramos con un logo perfectamente elaborado, y que al agrandarlo no se pixela.  
  
En esta ocasión les enseñaré a hacer el logo de [Ubuntu](https://www.cristalab.com/tags/ubuntu/) con sólo unas cuantas líneas de código.  
  
El [diseño](https://www.cristalab.com/tags/diseno/) del logo es la siguiente:  
  

![](http://l4c.me/uploads/logo-ubuntu-1325043132_full550.jpg)

  
  
El maquetado [HTML](https://www.cristalab.com/tags/html/):  
  

**Código :**

```
<!DOCTYPE html>
<html lang="es">
<head>
   <meta charset="utf-8" />
   <title>Logo Ubuntu CSS3</title>
</head>
<body>
   <div id="circuloanaranjado">
   <div id="circuloconborde">
   </div>
   <div class="circulito1">
   </div>
   <div class="circulito2">
   </div>
   <div class="circulito3">
   </div>
   <div id="franja1">
   </div>
   <div id="franja2">
   </div>
   <div id="franja3">
   </div>
   </div>
</body>
</html>
```

  
  
Con [CSS3](https://www.cristalab.com/tags/css3/) vamos a comenzar a darle estilo.  
  
Primero con el **"circuloanaranjado"**:  
  

**Código :**

```
#circuloanaranjado {
   width: 300px;
   height: 300px;
   border-radius: 300px;
   background: #ff6900;
   margin-top: 20px;
   box-shadow: 0 1px 0 #fff;
}
```

  
  
Nos quedaría así:  
  

![](http://l4c.me/uploads/paso-uno-1325044928_full550.jpg)

  
  
Ahora con el **"circuloconborde"**:  
  

**Código :**

```
#circuloconborde {
   display: block;
   position: absolute;
   width: 120px;
   height: 120px;
   border-radius: 120px;
   background: transparent;
   border: 28px solid #fff;
   margin: 62px;
}
```

  
  
Nos va quedando así:  
  

![](http://l4c.me/uploads/paso-dos-1325045166_full550.jpg)

  
  
Ahora con el **"circulito1"**:  
  

**Código :**

```
.circulito1 {
   display: block;
   position: absolute;
   background: #fff;
   border: 7px solid #ff6900;
   width: 46px;
   height: 46px;
   margin-top: 27px;
   margin-left: 171px;
   border-radius: 46px;
}
```

  
  
Nos va quedando así:  
  

![](http://l4c.me/uploads/paso-tres-1325046563_full550.jpg)

  
  
Ahora con el **"circulito2"**:  
  

**Código :**

```
.circulito2 {
   display: block;
   position: absolute;
   background: #fff;
   border: 7px solid #ff6900;
   width: 46px;
   height: 46px;
   margin-top: 214px;
   margin-left: 173px;
   border-radius: 46px;
}
```

  
  
Va quedando así:  
  

![](http://l4c.me/uploads/paso-cuatro-1325046777_full550.jpg)

  
  
Ahora con **"circulito3"**:  
  

**Código :**

```
.circulito3 {
   display: block;
   position: absolute;
   background: #fff;
   border: 7px solid #ff6900;
   width: 46px;
   height: 46px;
   margin-top: 120px;
   margin-left: 14px;
   border-radius: 46px;
}
```

  
  
Nos queda así:  
  

![](http://l4c.me/uploads/paso-cinco-1325046999_full550.jpg)

  
  
Ahora con **"franja1"**:  
  

**Código :**

```
#franja1 {
   display: block;
   position: absolute;
   background: #ff6900;
   width: 32px;
   height: 10px;
   -webkit-transform: rotate(60deg);
   -moz-transform: rotate(60deg);
   -o-transform: rotate(60deg);
   margin-top: 81px;
   margin-left: 98px;
}
```

  
  
Nos va quedando así:  
  

![](http://l4c.me/uploads/paso-seis-1325047183_full550.jpg)

  
  
Ahora con **"franja2"**:  
  

**Código :**

```
#franja2 {
   display: block;
   position: absolute;
   background: #ff6900;
   width: 32px;
   height: 10px;
   margin-top: 144px;
   margin-left: 208px;
}
```

  
  
Nos queda así:  
  

![](http://l4c.me/uploads/paso-siete-1325047325_full550.jpg)

  
  
Y finalmente con **"franja3"**:  
  

**Código :**

```
#franja3 {
   display: block;
   position: absolute;
   background: #ff6900;
   width: 32px;
   height: 10px;
   -webkit-transform: rotate(120deg);
   -moz-transform: rotate(120deg);
   -o-transform: rotate(120deg);
   margin-top: 209px;
   margin-left: 98px;
}
```

  
  
Y el resultado sería el siguiente:  
  

![](http://l4c.me/uploads/paso-ocho-1325047473_full550.jpg)

  
  
Y listo tenemos nuestro logo de [Ubuntu](https://www.cristalab.com/tags/ubuntu/) hecho solo con código.  
  
Podemos ver la demostración aquí: [Logo Ubuntu](http://experimentoshtml5.hostzi.com/logoubuntu/) (Funciona en [Chrome](https://www.cristalab.com/tags/chrome/), [Safari](https://www.cristalab.com/tags/safari/), [Opera](https://www.cristalab.com/tags/opera/) y [Firefox](https://www.cristalab.com/tags/firefox/))  
  
Gracias por visitar el tutorial.