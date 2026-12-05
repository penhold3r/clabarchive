---
title: "Reemplazar y bloquear click derecho con Javascript"
author: joarobles
date: 2008-12-08
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 19791
originalUrl: https://www.cristalab.com/tutoriales/reemplazar-y-bloquear-click-derecho-con-javascript-c65420l/
---

Les presento un script muy sencillo mediante el cual pueden reemplazar el menú contextual predeterminado de su navegador por uno personalizado con opciones a su gusto, ideal para aplicaciones web o simplemente para complicar el "_Guardar imagen como.._.". Además les dejo un par de funciones extra para implementar. Por ejemplo, agregar el botón **copiar** y **pegar** accediendo al _ClipBoard_.  
  
Se implementa de la siguiente forma en cualquier parte del HTML donde cambiarás el menú del click derecho:  

**Código :**

```
<div id="menu" style="visibility:hidden; position:absolute;">
   <div class="opcion" onclick="javascript:funcion();">Mi funcion</div>
   <div class="opcion" onclick="javascript:funcion();">Mi funcion</div>
   <div class="opcion" onclick="javascript:funcion();">Mi funcion</div>
   <div><hr /></div>
   <div class="opcion" onclick="javascript:funcion();">Mi funcion</div>
</div>
```

  
  
Habiendo incluido los [archivos de estilo CSS](https://www.cristalab.com/images/tips/javascript/jscontextual/menu.css) y [menuContextual.js](https://www.cristalab.com/images/tips/javascript/jscontextual/menuContextual.js).  
  
**[Aquí pueden verlo funcionando.](http://labs.reweb.com.ar/menuContextual/)**  
  
Es sólo una base. Espero que les sirva para desarrollarlo un poco más.  
¡Saludos!