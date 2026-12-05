---
title: "Reacciones y links a posts de tu blog con Technorati"
author: La100rra
date: 2006-11-24
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 17867
originalUrl: https://www.cristalab.com/tutoriales/reacciones-y-links-a-posts-de-tu-blog-con-technorati-c31410l/
---

Mediante un [widget](https://es.wikipedia.org/wiki/Widget), [Technorati](http://technorati.com/tools/linkcount/) nos brinda la opción de saber cuantos enlaces hay hacia cualquiera de nuestros post.  
  
Su uso es por demás sencillo, sólo copias un código y lo pegas al final (o al inicio o donde mejor te acomode) de tu post.  
  
Los usuarios de [WordPress](http://wordpress.org), [Movable Type](http://www.movabletype.org/), [Typepad](http://www.typepad.com/sitees/) y [Blogger](https://www.blogger.com/start?hl=es), tan sólo tienen que copiar el código que ven a continuación:  
  
**Wordpress**:  

**Código :**

```
<script src="http://embed.technorati.com/linkcount" type="text/javascript"></script> <a href="http://technorati.com/search/<?php the_permalink(); ?>" rel="linkcount">View blog reactions</a>
```

  
**Typepad**:  

**Código :**

```
<script src="http://embed.technorati.com/linkcount" type="text/javascript"></script><a href="http://technorati.com/search/<$MTEntryPermalink encode_url="1"$>?sub=nscosmos" rel="linkcount">View blog reactions</a>
```

  
**Movable Type**:  

**Código :**

```
<script src="http://embed.technorati.com/linkcount" type="text/javascript"></script><a href="http://technorati.com/search/<$MTEntryPermalink encode_url="1"$>?sub=nscosmos" rel="linkcount">View blog reactions</a>
```

  
**Blogger**:  

**Código :**

```
<script src="http://embed.technorati.com/linkcount" type="text/javascript"></script><a href="http://technorati.com/search/<$BlogItemPermalinkUrl$>" rel="linkcount">View blog reactions</a>
```