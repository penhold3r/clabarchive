---
title: "Usa cualquier fuente en CSS y HTML con el Font API de Google"
author: adrianengine
date: 2010-05-19
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 67159
originalUrl: https://www.cristalab.com/tutoriales/usa-cualquier-fuente-en-css-y-html-con-el-font-api-de-google-c87822l/
---

Los desarrolladores/diseñadores web siempre han tenido la limitación en cuanto al uso de tipografías en el diseño web, para lidiar con esto actualmente se utilizan varias alternativas mediante el uso de Javascript e inclusive Flash, [Cufón](http://cufon.shoqolate.com/) y [SIFR](http://www.mikeindustries.com/blog/sifr) por mencionar algunos, pero hoy Google [introdujo su Font API y Font Directory](https://googlecode.blogspot.com/2010/05/introducing-google-font-api-google-font.html) en el [Google I/O](https://www.cristalab.com/tags/googleio/), ofreciéndonos una excelente alternativa para usar nuevas tipografías en web de forma gratuita.  
  

## Tipografías en CSS y HTML ¿Cómo funciona?

  
Existen dos formas de utilizar el Font API:  
  

### Método 1:

  
Simplemente agregamos la siguiente línea en nuestro HTML entre las etiquetas <head>:  

**Código :**

```
<!-- embebemos la tipografía Tangerine -->
<link href="http://fonts.googleapis.com/css?family=Tangerine" rel="stylesheet" type="text/css" />
```

  
y en nuestro CSS le aplicamos la propiedad font al elemento que queramos:  

**Código :**

```
h1 { font-family: 'Tangerine', serif; }
```

  
En este caso estamos aplicando la tipografía **Tangerine** que llamamos en el 'link' del HTML a las etiquetas h1.  
  

### Método 2:

  
El otro método sin necesidad de modificar nuestro HTML es hacerlo directamente en nuestra hoja de estilos usando @import:  

**Código :**

```
@import url('http://fonts.googleapis.com/css?family=Droid+Sans');
```

  
Y luego en el elemento:  

**Código :**

```
h2 { font-family: 'Droid Sans', serif; }
```

  
En este caso estamos aplicando la tipografía **Droid Sans** que llamamos en el 'import' del CSS a las etiquetas h2.  
  

### Mas tipografías:

  
Para conocer que otras tipografías se pueden utilizar, visiten el [directorio de fuentes](https://code.google.com/webfonts) y elijan la tipografía que más les guste.  
  

## Google Web Fonts en acción

  
La API de Google Fonts esconde una gran complejidad. Por detrás, la infraestructura de Google se encarga de convertir la fuente en un formato compatible con cualquier navegador moderno (como Internet Explorer 6 en adelante) y enviar a nuestra web los caracteres exactos con los estilos que les hayamos definido.  
  
Estas fuentes también funcionan bien con CSS3 y HTML5, incluyendo sombras, rotación, etc. Funcionan de la misma manera que las fuentes locales, facilitando la separación de contenido y presentación.  
Si quieren ver esto en acción, [una reconocida web ya relanzó su sitio](http://www.smashingmagazine.com/) haciendo uso de la tipografía **Droid Sans**.  
  
Funciona en todos los navegadores, la diferencia es que en algunos se muestra anti-alias y en otros no, en cuanto a navegadores móviles al parecer no funciona por eso es una buena práctica definir una segunda fuente alternativa.  
  
Esto es un gran recurso gratuito para que desarrolladores podamos usar tipografías diferentes sin necesidad de javascript.  
  

## Más información

  
[Google Font API](https://code.google.com/intl/es-ES/apis/webfonts/docs/getting_started.html)  
[Google Font Directory](https://code.google.com/webfonts)