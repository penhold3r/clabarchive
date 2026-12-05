---
title: "Filtros para imágenes con CSS3"
author: pedro-vk
date: 2012-08-21
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 44630
originalUrl: https://www.cristalab.com/tutoriales/filtros-para-imagenes-con-css3-c107506l/
---

En este [tutorial](https://www.cristalab.com/tutoriales/) veremos cómo modificar el aspecto de una imagen usando la propiedad **filter** de [CSS3](https://www.cristalab.com/tags/css3/) y el prefijo -webkit, que es el único que cuenta con soporte para filtros, pero seguramente se sumen en próximas ediciones [Firefox](https://www.cristalab.com/tags/firefox/) y [Opera](https://www.cristalab.com/tags/opera/), por ese motivo usaré "provisionalmente" este prefijo para que se puedan testear los ejemplos.  
  

![](http://l4c.me/uploads/sepia-1345744417_full550.jpg)

  
  

El prefijo -webkit- y sólo funciona con [Chrome](https://www.cristalab.com/tags/chrome/), [Safari](https://www.cristalab.com/tags/safari/) y iOS (Safari).

  
  

### Los prefijos según el navegador

**Código :**

```
-webkit-filter:/* Chrome y Safari */
-moz-filter:/* Mozilla */
-ms-filter:/* Internet Explorer */
-o-filter:/* Opera */
```

  
  

## La propiedad filter en CSS3

  
Esta propiedad afecta a cualquier elemento, ya sea texto, imagen o video. Dentro de _filter_ podemos añadir uno o varios filtros que existen para esta propiedad, sin un máximo, simplemente separándolos por espacios.  
  

**Código :**

```
-webkit-filter: [Filtro] [Filtro];
```

  
  
Estos son los distintos tipos de filtros que podemos usar con nuestras imágenes o con cualquier elemento de nuestra página. Vale aclarar que podemos darle todo tipo de valores intermedios, por ejemplo: 0 / 0.5 / 1.  
  
  

### Blur (desenfoque)

**Código :**

```
-webkit-filter: blur(0px); /* Sin desenfoque */
-webkit-filter: blur(5px); /* 5px de desenfoque */
```

![](http://l4c.me/uploads/blur-1345744138_full550.jpg)

  
  

### Grayscale (escala de grises)

**Código :**

```
-webkit-filter: grayscale(0); /* Color */
-webkit-filter: grayscale(0.5); /* 50% color */
-webkit-filter: grayscale(1); /* Blanco y negro */
```

![](http://l4c.me/uploads/grayscale-1345744299_full550.jpg)

  
  

### Sepia (sepia)

**Código :**

```
-webkit-filter: sepia(0); /* Normal */
-webkit-filter: sepia(0.5); /* 50% sepia */
-webkit-filter: sepia(1); /* Sepia */
```

![](http://l4c.me/uploads/sepia-1345744417_full550.jpg)

  
  

### Brightness (brillo)

**Código :**

```
-webkit-filter: brightness(0); /* Normal */
-webkit-filter: brightness(0.5); /* Imagen clara */
-webkit-filter: brightness(1); /* Blanco */
```

**:**

![](http://l4c.me/uploads/brightness-1345744465_full550.jpg)

  
  

### Contrast (contraste)

**Código :**

```
-webkit-filter: contrast(0); /* Bajo contraste (gris) */
-webkit-filter: contrast(1); /* Normal */
-webkit-filter: contrast(10); /* Alto contraste */
```

![](http://l4c.me/uploads/contrast-1345744507_full550.jpg)

  
  

### Hue-rotate (rotar matriz de color)

**Código :**

```
-webkit-filter: hue-rotate(0deg); /* Normal */
-webkit-filter: hue-rotate(180deg); /* Rotar la matriz 180 grados */
-webkit-filter: hue-rotate(270deg); /* Rotar la matriz 270 grados */
```

![](http://l4c.me/uploads/hue-rotate-1345744552_full550.jpg)

  
  

### Invert (invertir)

**Código :**

```
-webkit-filter: invert(0); /* Normal */
-webkit-filter: invert(0.5); /* Gris */
-webkit-filter: invert(1); /* Color invertido */
```

![](http://l4c.me/uploads/invert-1345744597_full550.jpg)

  
  

### Saturate (saturación)

**Código :**

```
-webkit-filter: saturate(0); /* Sin color */
-webkit-filter: saturate(1); /* Normal */
-webkit-filter: saturate(10); /* Alta saturación */
```

![](http://l4c.me/uploads/saturate-1345744634_full550.jpg)

  
  

### Opacity (opacidad)

**Código :**

```
-webkit-filter: opacity(0); /* Transparente */
-webkit-filter: opacity(0.5); /* 50% transparente */
-webkit-filter: opacity(1); /* Normal */
```

![](http://l4c.me/uploads/opacity-1345744673_full550.jpg)

  
  
[Ver los ejemplos funcionando aquí](http://xitrus.es/utilidades/Filtros_para_imagenes), y también un ejemplo aplicado a textos.