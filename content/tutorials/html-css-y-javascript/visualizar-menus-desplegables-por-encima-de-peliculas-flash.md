---
title: "Visualizar menús desplegables por encima de películas Flash"
author: Zguillez
date: 2009-07-31
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 26779
originalUrl: https://www.cristalab.com/tutoriales/visualizar-menus-desplegables-por-encima-de-peliculas-flash-c76860l/
---

Este es otro [tip](https://www.cristalab.com/tips/tags/php) "_only for dummies"_, que es muy sencillo pero que da dolores de cabeza a la gente que apenas se inicia en el mundo de [Ajax](https://www.cristalab.com/tips/tags/ajax) únicamente utilizando los códigos automáticos de [Spry](https://www.cristalab.com/tips/tags/spry) que trae [Dreamweaver](https://www.cristalab.com/tips/tags/dreamweaver).  
  
El problema que muchos se encuentran es que los menús desplegables les quedan por debajo de las peliculas [Flash](https://www.cristalab.com/tips/tags/flash), aun cuando está en un index inferior.  
  

![](https://www.cristalab.com/images/tips//html/divflash/cap_020.jpg)

  
  
Esto tiene una solución muy sencilla, y pasa por añadirle la propiedad **wmode** de la pelicula Flash a valor transparente.  
  
De manera que si estamos utilizando [SwfObject](https://www.cristalab.com/tips/tags/swfobject) para colocar el SWF, utilizariamos este código:  
  

**Código :**

```
<script type="text/javascript">      
       var flashvars = {};
       var params = {};
       var attributes = {};
       params.wmode = "transparent";
       swfobject.embedSWF("a.swf", "flash", "320", "240", "10.0.0", "expressInstall.swf", flashvars, params, attributes);
</script>
```

  
  
Esta línea de código es suficiente para resolver el problema.  
  

![](https://www.cristalab.com/images/tips//html/divflash/cap_021.jpg)

  
  
[Aqui el ejemplo](https://www.cristalab.com/images/tips//html/divflash/#), por si alguien lo quiere ver ![;)](/foros/images/smiles/icon_wink.gif)