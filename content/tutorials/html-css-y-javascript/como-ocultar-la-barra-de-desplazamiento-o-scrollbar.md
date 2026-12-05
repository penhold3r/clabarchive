---
title: "Cómo ocultar la barra de desplazamiento o scrollbar"
author: NEO_JP
date: 2006-07-16
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 213340
originalUrl: https://www.cristalab.com/tutoriales/como-ocultar-la-barra-de-desplazamiento-o-scrollbar-c26005l/
---

Cuando uno trabaja con ciertos proyectos "especiales" (como una aplicación web para una intranet o similares) o cuando simplemente el diseño lo requiere, hay veces que es necesario ocultar las barras de desplazamiento del navegador, ya sea horizontal, vertical o ambas.  
  
Para esto se utiliza solo CSS, con la propiedad overflow. Por ejemplo, para **ocultar ambas barras** se hace lo siguiente.  
  

**Código :**

```
html { overflow:hidden; }
```

  
  
**Barra vertical.**  

**Código :**

```
html { overflow-y:hidden; }
```

  
  
**Barra horizontal.**  

**Código :**

```
html { overflow-x:hidden; }
```

  
  
**Actualización:**  
Hasta donde he probado, ésta técnica funciona en IE 6/win, Opera 9, y Firefox 1.5. Agradeceria que alguien lo pruebe en otros navegadores y plataformas como Mac y Linux.  
  
Algunos han pedido un ejemplo de como implementarlo, asi que aqui les dejo [uno muy sencillo.](https://www.cristalab.com/files/ejemplos/noscrolls/noscrolls.htm)