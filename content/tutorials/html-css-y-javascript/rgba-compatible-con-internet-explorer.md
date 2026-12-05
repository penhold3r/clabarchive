---
title: "rgba compatible con Internet Explorer"
author: Mariux
date: 2012-02-22
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 13302
originalUrl: https://www.cristalab.com/tutoriales/rgba-compatible-con-internet-explorer-c104036l/
---

En [CSS3](https://www.cristalab.com/tags/css3/) la propiedad rgba consiste en dar un [color](https://www.cristalab.com/tags/color/) RGB y una transparencia alpha.  
  
Su uso es el siguiente:  
  

**Código :**

```
#contenido{
background-color:rgba(236, 26, 105, 0.5);
}
```

  
  
Donde los 3 primeros valores corresponden a la formación del color RGB, y el último valor indica la transparencia.  
  
Esto es hermoso hasta ahora, pero qué sucede en Internet Explorer y sus distintas versiones? Si necesitas validar para IE, por suerte hay una solución muy sencilla y bonita de implementar, creada por [Lea Verou](http://lea.verou.me/). Sólo debes descargar el archivo [rgba.php desde github](https://github.com/LeaVerou/rgba.php). Ahora debemos crear un directorio llamado “colors”, donde allí se guardarán automáticamente los 3 png’s que forman el color con transparencia que queremos lograr, del resto se encargará el [PHP](https://www.cristalab.com/tags/php/).  
  

![](http://l4c.me/uploads/rgba-1-1329927291_full550.jpg)

  
  

## Implementación

  
  
en nuestro CSS debemos agregar:  
  

**Código :**

```
#contenido{
background-color:rgba(236, 26, 105, 0.5);
background: url('rgba.php/rgba(236, 26, 105, 0.5)');
}
```

  
  
Y listo!! podés [ver el demo aquí](http://www.sleepysky.com.ar/ejemplos/rgba-crossbrowser/rgba-crossbrowser.html). Ahora podés disfrutar de las transparencias y usarlas a discreción y con sabiduría! <3  
  
[más info en la página oficial](http://lea.verou.me/rgba.php/)  
  
Si deseas podés revisar esta guía: [Colores RGBA, HSL y HSLA en CSS3](https://www.cristalab.com/css3/color-rgba-hsl-hsla-css/) en el [curso de CSS3](https://www.cristalab.com/css3/) por [@ajnavajas](https://twitter.com/ajnavajas)