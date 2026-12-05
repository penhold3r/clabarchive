---
title: "Textos estilo magazine usando Regiones en CSS3"
author: dxvtuts
date: 2012-08-12
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 44953
originalUrl: https://www.cristalab.com/tutoriales/textos-estilo-magazine-usando-regiones-en-css3-c107345l/
---

Las **regiones** en [CSS3](https://www.cristalab.com/tags/css3/) hoy en día requieren de [Chrome](https://www.cristalab.com/tags/chrome/) 20 o superior (únicamente), incluso en Chrome 20 hay que mover algunas cosas como te muestro en el [tutorial](https://www.cristalab.com/tutoriales/) para poder empezar a jugar con las regiones. Es interesante introducirnos en este tema puesto que pronto será un estándar más de CSS y nosotros ya estaremos listos para empezar a generar páginas al estilo de una revista.  
  
Las regiones es uno de de varios estándares que [Adobe](https://www.cristalab.com/tags/adobe/) está tratando de aportar a [HTML5](https://www.cristalab.com/tags/html5/), y que junto con las Exclusiones prometen grandes avances, y, ¿quién mejor que Adobe para traer el estilo Magazine a la web?.  
  
Colocar regiones requiere de dos partes, el contenido que fluirá sobre las regiones, y las regiones mismas; para definir el contenido usamos la siguiente instrucción:  
  

**Código :**

```
#contenido
{
       +flow-into:content;
}
```

  
  
La palabra content identifica a ese contenido y la llamaremos para indicarle a las regiones que ése contenido fluirá sobre ellas. Para definir pues las regiones podemos hacer lo siguiente:  
  

**Código :**

```
.regiones
{
      +flow-from:content;
}
```

  
  
Para más información, sigue [este enlace](http://www.html5rocks.com/en/tutorials/regions/adobe/) de HTML5Rocks  
  
Aquí el videotutorial: