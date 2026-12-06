---
title: "Cómo poner el fondo transparente de un iframe"
author: El Oso Amoroso
date: 2008-06-10
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 116259
originalUrl: https://www.cristalab.com/tutoriales/como-poner-el-fondo-transparente-de-un-iframe-c57188l/
---

Los [**iframe**s](http://www.w3c.es/Divulgacion/GuiasReferencia/XHTML1/#elem-iframe) no son una técnica recomendada en [Cristalab](https://www.cristalab.com/foros/), pues muchas veces, es preferible, para cumplir el mismo cometido, usar [AJAX](https://www.cristalab.com/tutoriales/162/tutorial-de-ajax) ([más aquí](https://www.cristalab.com/tutoriales/4-css-y-javascript/)).  
  
Dicho esto, hay que reconocer que los **Iframe**s cumplen muy adecuadamente para ciertos requisitos, y en ocasiones son necesarios.  
Discernir cuándo hay que usar uno, y cuándo otro, no es objeto de este [tip](https://www.cristalab.com/tips/).  
  
Esta vez hablaremos sobre:  

### Cómo poner fondo transparente a un IFRAME.

  
**Para Firefox:**  

iframe {background-color:transparent;}

(en la página que contiene el IFRAME:)  
  
**Para Ópera:**  

body {background-color:transparent;}

(en la página a la que refiere el IFRAME:)  
  
**Para IE:**  
No tiene solución (como siempre) mediante CSS con código W3C, sino que, además de emplear la solución de "Opera", hay que usar código propietario:  

<iframe _allowtransparency="allowtransparency"_ src="..." ></iframe>

(en el código del IFRAME:)  

body {background-color:transparent;}

(en la página a la que refiere el IFRAME:)  
  
**Para FireFox + Opera + Internet Explorer**  
Tan fácil como juntar las tres acciones.  
Abajo, un ejemplo:

Código página **CONTENEDOR.html**  

<html>  
<head>  
<style>  
body {background-color:#DDD; background-image:url('http://url.ie/fiv');}  
iframe {background-color:transparent;} /\* fondo transparente Opera \*/  
</style>  
</head>  
<body>  
<iframe _allowtransparency="allowtransparency"_ src="INTERIOR.html" ></iframe>  
<!-- fondo transparente IExplorer //-->  
</body>  
</html>

  
Código página **INTERIOR.html**  

<html>  
<head>  
<style>  
body {background-color:transparent;} /\* fondo transparente FireFox \*/  
</style>  
</head>  
<body>  
<!-- interior del Iframe //-->  
</body>  
</html>