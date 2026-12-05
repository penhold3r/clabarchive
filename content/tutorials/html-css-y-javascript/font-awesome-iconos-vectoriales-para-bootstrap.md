---
title: "Font Awesome, iconos vectoriales para Bootstrap"
author: unknown
date: 2013-10-11
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 28321
originalUrl: https://www.cristalab.com/tutoriales/font-awesome-iconos-vectoriales-para-bootstrap-c111670l/
---

[Font Awesome](http://fortawesome.github.io/Font-Awesome/3.2.1/) es una colección de [iconos vectoriales compatible con Bootstrap](https://www.cristalab.com/tags/bootstrap/), de código abierto y uno de los más populares de Github. Al ser vectores estos no se pixelan, lo que lo hace ideal para usarlos en diseños con Responsive Design.  
  

![](http://clabie.com/uploads/528fcc23363ad73e46000006_l.jpg)  
![](http://clabie.com/uploads/528fcf99363ad73e46000007_m.jpg)  

  
  
Además de usarlo con Bootstrap puedes descargar el paquete de iconos desde Github.  
  

## Usar Font Awesome con Bootstrap

  
Para usarlo en un proyecto con Bootstrap, una manera de proceder es llamar los iconos a través de una etiqueta _**i**_ y una clase. Veamos un ejemplo:  

**Código :**

```
<html>
      <head>
         <title>font awesome</title>
         <link rel="stylesheet" href="css/bootstrap.css">
      </head>
      <body>
         <button type="button" class="btn btn-primary "><i class="icon-music icon-white"></i>music</button>
      </body>
   </html>
```

  

![](http://clabie.com/uploads/528e9fc8363ad73e46000003_o.png)

  
  
Ahora bien, esta no es la manera más adecuada ya que Bootstrap usa un sprite que está en PNG y por ende los iconos se pixelan.  
  
**La mejor forma de usarlo es descargando el paquete y enlazando nuestro CSS**. Debemos pegar la carpeta font-awesome dentro de nuestro proyecto. Por ejemplo:  

**Código :**

```
<html>
      <head>
         <title>font awesome</title>
         <link rel="stylesheet" href="font-awesome/css/font-awesome.css">
      </head>
      <body>
         <i class="icon-facebook-sign icon-2x"></i>
         <i class="icon-twitter-sign  icon-2x"></i>
         <i class="icon-google-plus   icon-2x"></i>
   </html>
```

  
  

![](http://clabie.com/uploads/528ea71e363ad73e46000004_l.png)

  
  

## Personalizar los iconos con CSS

  
Podemos personalizar nuestros iconos a través de CSS mediante clases:  

**Código :**

```
.icon-facebook-sign{
         color:#3b5998;
         }
         .icon-twitter-sign{
         color:#00aced;
         }
         .icon-google-plus-sign{
         color:#dd4b39;
         }
```

  
  

![](http://clabie.com/uploads/528eb4d5363ad73e46000005_l.png)

  
  
Para saber más de Font Awesome y cómo utilizar los iconos ls dejo el proyecto en [github](http://fortawesome.github.io/Font-Awesome/3.2.1/icons/).