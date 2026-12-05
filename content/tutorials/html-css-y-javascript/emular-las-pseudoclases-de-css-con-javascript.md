---
title: "Emular las pseudoclases de CSS con Javascript"
author: NEO_JP
date: 2006-06-07
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 21645
originalUrl: https://www.cristalab.com/tutoriales/emular-las-pseudoclases-de-css-con-javascript-c24324l/
---

A diferencia de la [técnica .htc](https://www.cristalab.com/foros/viewtopic.php?t=21950) que permite emular pseudo clases introduciendo javascript en CSS. Esta liviana, accesible, multinavegador, y estándar técnica conocida como [The Suckerfish Shoal](http://www.htmldog.com/articles/suckerfish/shoal/) es una libreria en Javascript de apenas 2Kb que te permite emular las siguientes pseudo clases:  

*   [:hover](http://www.htmldog.com/articles/suckerfish/hover/)  
    
*   [:focus](http://www.htmldog.com/articles/suckerfish/focus/)  
    
*   [:active](http://www.htmldog.com/articles/suckerfish/active/)  
    
*   [:target](http://www.htmldog.com/articles/suckerfish/target/)

  
  
Veamos [una muestra](http://www.htmldog.com/articles/suckerfish/shoal/example/) de lo que se puede lograr con el [Suckerfish Shoal](http://www.htmldog.com/articles/suckerfish/shoal/). Agregamos en nuestro javascript lo siguiente:  

**Código :**

```
suckerfish(sfHover, "LI", "nav");
suckerfish(sfHover, "div", "welcome");
```

  
Esto buscará la etiqueta con id #nav y le agregará una clase .sfhover a cada etiqueta <li> cuando el mouse esté encima de él (hover). Mientras que en el segundo ejemplo agregará una clase .sfhover a cada etiqueta div que esté dentro de #welcome.  
  
Por lo tanto, podemos escribir un código CSS asi.  

**Código :**

```
#nav li:hover, #nav li.sfhover { border:1px solid red; }
#welcome div:hover, #welcome div.sfhover { background-color:black; color:white; }
```

  
De la misma manera, se puede lograr con cada uno de las pseudo clases arriba mencionadas.  

**Código :**

```
suckerfish(pseudo_clase, "etiqueta_destinada", "etiqueta_padre");
```

  
Solo cambiemos la pseudo\_clase por la que sea necesaria: sfHover, sfFocus, sfActive, sfTarget.  
  
http://www.htmldog.com/articles/suckerfish/