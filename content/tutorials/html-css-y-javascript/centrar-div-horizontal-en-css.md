---
title: "Centrar DIV horizontal en CSS"
author: NEO_JP
date: 2005-09-28
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 863671
originalUrl: https://www.cristalab.com/tutoriales/centrar-div-horizontal-en-css-c125l/
---

Éste tutorial tiene como objetivo, explicar cómo centrar todo el diseño de una web horizontalmente.

**Nota:** Para éste tutorial necesitas tener previos conocimientos sobre [XHTML](http://cristalab.com/tutoriales/96/tutorial_de_introduccion_a_xhtml "Tutorial de introducción a XHTML") y [CSS](http://cristalab.com/tutoriales/94/tutorial_basico_de_css "Tutorial
básico de CSS").

### <div id="wrap">

Crearemos un _div_ con el id _wrap_ alrededor de todo el contenido de la página. Recuerde que puede cambiar el id por cualquier otro nombre que ústed desee, o le parezca conveniente.

![XHTML](/images/tutos/centrar_horizontal/xhtml.png)  
Tendriamos algo como ésto.

### CSS

Para que el _#wrap_ centre el contenido utilizaremos [CSS](http://cristalab.com/tutoriales/94/tutorial_basico_de_css "Tutorial
básico de CSS").

Utilizaremos margenes automáticos para centrar el div, y recuerde que éste **debe** tener un tamaño, ya sea en pixeles, em o porcentajes.

```
#wrap { margin:0 auto 0 auto; width:390px; }
```

Éste código deberá funcionar en los browsers actuales que sigan las recomendaciones estándar de la W3C. **Pero**, IE 6 y anteriores, no reconoce éste código, por lo que tendremos que recurrir a un _hack_, utilizaremos _text-align:center;_ para ésto. Éste _error_ será corregido en el IE7.

```
body { text-align:center; }
```

Por inercia, todo código de estilo CSS que se utilice en el _XHTML_, el contenido hijo hereda éstos estilos. **En otras palabras**, tódo el contenido será centrado, por lo que volveremos a utilizar _text-align_, pero ésta ves centrando todo el contenido de _#wrap_ hacia la izquierda (o también podria ser hacia la derecha, dependiendo mucho de su diseño).

```
#wrap { margin:0 auto 0 auto;
width:390px; text-align:left; }
```

![CSS](/images/tutos/centrar_horizontal/css.png)  
Tendriamos algo como ésto.

### Agregando pequeños detalles

Para mejor visualización de [éste ejemplo](/files/ejemplos/centrar_horizontal/horizontal.htm), agregué la fuente verdana, un poco de _padding_, y un borde rojo.

[![Visualización en Firefox](/images/tutos/centrar_horizontal/firefox.png)](/files/ejemplos/centrar_horizontal/horizontal.htm)  
[Al final, tendriamos ésto.](/files/ejemplos/centrar_horizontal/horizontal.htm)

[Descargar Archivo](https://www.cristalab.com/files/ejemplos/centrar_horizontal/archivos.zip)