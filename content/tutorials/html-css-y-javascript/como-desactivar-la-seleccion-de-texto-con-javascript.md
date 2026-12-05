---
title: "Cómo desactivar la selección de texto con JavaScript"
author: unknown
date: 2007-09-19
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 43632
originalUrl: https://www.cristalab.com/tutoriales/como-desactivar-la-seleccion-de-texto-con-javascript-c45885l/
---

Utilizando [Javascript](https://www.cristalab.com/tips/tags/javascript) es muy fácil desactivar la selección de texto en tu web. Para hacerlo usamos el siguiente código:  

**Código :**

```
// Internet Explorer
window.onload = function()
{
     document.onselectstart = function()
     {
          return false;
     } 
// Firefox
     document.onmousedown = function()
     {
          return false;
     }
}
```

  
  
Con esto, al mover el mouse sobre el texto aparecerá el [cursor de selección](https://www.cristalab.com/tips/45943/como-personalizar-el-cursor-con-javascript), pero no podrás seleccionarlo.  
  
Espero les sea útil. ![:)](/foros/images/smiles/icon_happy.gif)