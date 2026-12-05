---
title: "PNG con transparencia alpha (PNG32) en internet explorer"
author: Alan
date: 2006-04-15
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 136038
originalUrl: https://www.cristalab.com/tutoriales/png-con-transparencia-alpha-png32-en-internet-explorer-c21618l/
---

Mediante un pequeño ajuste en tu CSS, puedes ver imágenes PNG con transparencia Alpha en IE... ¡Es cierto! ![:o](/foros/images/smiles/icon_surprised.gif)  

**Código :**

```
filter:progid:DXImageTransform.Microsoft.AlphaImageLoader»
(src='imagen.png',sizingMethod='scale');
```

  
Por ejemplo, si ponemos:  

**Código :**

```
<img src="imagen.png" style="filter:progid:DXImageTransform.Microsoft.AlphaImageLoader (src='imagen.png',sizingMethod='scale');" alt="" />
```

  
Donde cambiamos **imagen.png** por la url de tu imagen.  
  
Claro, no es válido por la W3C, pero, ¿Quién dijo que IE cumple con los estándares?![:P](/foros/images/smiles/icon_razz.gif)