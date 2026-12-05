---
title: "Eliminar contenido duplicado de Google con Canonical Link"
author: Freddie
date: 2009-02-26
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 14822
originalUrl: https://www.cristalab.com/tutoriales/eliminar-contenido-duplicado-de-google-con-canonical-link-c69379l/
---

En muchas ocasiones, una misma URL puede devolver el mismo contenido. Para Google y la gran mayoría de los buscadores, una URL diferente es un contenido diferente y resultados diferentes. Esto genera resultados repetidos y contenido duplicado, que a la larga es castigado por Google o se le da un ranking menor debido al exceso de URLs apuntando a lo mismo.  
  
La solución tradicional para evitar esto es redireccionar las otras URL a una sola URL canonica, que es la URL real que queremos posicionar. Sea haciendo [redirecciones 301](https://www.cristalab.com/tips/metodos-para-redireccionar-urls-html-php-y-javascript-c38527l/) con un lenguaje de servidor o con RewriteRule de .htaccess. Sin embargo, no siempre podemos, sea por razones técnicas o porque no nos conviene.  
  
Por ejemplo, un video de youtube puede tener esta URL como canonica:  
[http://www.youtube.com/watch?v=CMNry4PE93Y](https://www.youtube.com/watch?v=CMNry4PE93Y)  
  
Pero si el video es visto desde un sitio web referido, la URL se verá así:  
[http://www.youtube.com/watch?v=CMNry4PE93Y&url=http://cristalab.com/](https://www.youtube.com/watch?v=CMNry4PE93Y&url=http://cristalab.com/)  
  
Y si el video fue visto desde el panel lateral, es un video referido y la URL quedará  
[http://www.youtube.com/watch?v=CMNry4PE93Y&feature=related](https://www.youtube.com/watch?v=CMNry4PE93Y&feature=related)  
  
Esas tres direcciones generan el mismo contenido, pero sólo la primera es la "correcta" o canónica. Cuando tenemos muchas URLs, pero queremos especificar a Google cual es la URL que queremos que indexe o le de todo el ranking y no podemos hacer redirecciones, podemos usar este meta tag, a poner en el <head>  
  

**Código :**

```
<link rel="canonical" href="http://www.youtube.com/watch?v=CMNry4PE93Y"/>
```

  
  
Así, Google y otros buscadores sabrán que, aunque haya contenido duplicado, la URL original es esa.  
  
Más información en la [central de webmasters de Google](https://googlewebmastercentral.blogspot.com/2009/02/canonical-link-element-presentation.html) y el blog de [Matt Cutts](http://www.mattcutts.com/blog/canonical-link-tag/).