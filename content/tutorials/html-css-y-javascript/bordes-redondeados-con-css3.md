---
title: "Bordes redondeados con CSS3"
author: M@U
date: 2009-02-27
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 30529
originalUrl: https://www.cristalab.com/tutoriales/bordes-redondeados-con-css3-c69441l/
---

Una vez más los _navegadores web modernos_ basados en motores como Gecko ([Firefox](https://www.cristalab.com/tags/firefox/)) y Webkit (Safari y [Google Chrome](https://www.cristalab.com/tags/chrome/)) se han vestido de gala. Vean el ejemplo  
  

![](https://www.cristalab.com/images/tips/css3/bordes-redondeados-css3/bordes-redondeados-css301.png)

  
  
Con las siguientes nuevas reglas de estilo incluídas en [CSS3](https://www.cristalab.com/tags/css/) podemos crear bordes redondeados para nuestros tags en XHTML. Todo sin usar algún tipo de ["truco" complejo](https://www.cristalab.com/tips/divs-con-bordes-redondeados-en-css-y-sin-javascript-c55623l/) o librería de Javascript dedicada exclusivamente a ello.  
  
Este es el código que deberá estar incluído en tu archivo CSS para que funcione apropiadamente en Firefox 3 y posteriores:

**Código :**

```
#ejemplo
{
-moz-border-radius-topleft: 10px;
-moz-border-radius-topright: 10px;
-moz-border-radius-bottomright: 10px;
-moz-border-radius-bottomleft: 10px;
}
```

  
  
Por otro lado, este es el encargado de lograr el mismo efecto en iPhone, Safari y Chrome:

**Código :**

```
#ejemplo
{
-webkit-border-top-left-radius: 10px;
-webkit-border-top-rightright-radius: 10px;
-webkit-border-bottom-left-radius: 10px;
-webkit-border-bottom-right-radius: 10px;
}
```

  
  
Sin duda es una de las características mas adorables al momento de diseñar, y que por si fuera poco es un estándar bien aceptado por la [W3C](https://es.wikipedia.org/wiki/W3C).  
  
Quizá también te pueda interesar revisar este [plugin](http://www.atblabs.com/jquery.corners.html) para jQuery que lograra el mismo efecto de arriba, solo que también para Internet Explorer 6 y posteriores. Así como también [este otro Tip](https://www.cristalab.com/tips/divs-con-bordes-redondeados-en-css-y-sin-javascript-c55623l/) de [Darel](https://www.cristalab.com/usuario/24371-darel) relacionado.