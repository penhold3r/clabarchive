---
title: "Cómo controlar la indexación de páginas web en Google"
author: Mania
date: 2007-06-13
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 23027
originalUrl: https://www.cristalab.com/tutoriales/como-controlar-la-indexacion-de-paginas-web-en-google-c40848l/
---

Vía [carrero.es](http://carrero.es/) he visto algo muy curioso y posiblemente muy útil para los webmasters.  

**Código :**

```
<!--googleoff: all --> text <!--googleon: all -->
```

  
Con las etiquetas **googleoff** y **googleon** podemos impedir que determinadas partes de nuestro sitio web queden indexadas por Google, con lo que podremos optimizar su indexación potenciando las palabras clave que queremos que sean encontradas y excluyendo determinadas partes que pueden estar repetidas o que puedan dar pié a penalizaciones de Google.  
  
Disponemos de diferentes valores con diferentes propiedades:  
  
**index**  

**Código :**

```
<!--googleoff: index--> texto sin indexar <!--googleon: index-->
```

Evitará que se indexe todo el texto que se encuentre entre las etiquetas.  
  
**anchor**  

**Código :**

```
<!--googleoff: anchor--> <a href=pagina.html> link</a> <!--googleon: anchor-->
```

Evitará que se indexen los enlaces.  
  
**snippet**  

**Código :**

```
<!--googleoff: snippet--> Snippet <!--googleon: snippet-->
```

Para evitar que sea indexados tus snippets.  
  
**All**  

**Código :**

```
<!--googleoff: all --> text <!--googleon: all -->
```

Todo el contenido que se encuentre entre estas etiquetas será obviado por Google.  
  
De paso os invito a visitar este magnífico blog que es [carrero.es](http://carrero.es/) ![^^](/foros/images/smiles/icon_miau.gif)