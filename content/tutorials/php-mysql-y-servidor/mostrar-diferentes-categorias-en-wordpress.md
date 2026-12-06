---
title: "Mostrar diferentes categorías en WordPress"
author: Zarzamora
date: 2008-03-28
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 43857
originalUrl: https://www.cristalab.com/tutoriales/mostrar-diferentes-categorias-en-wordpress-c54220l/
---

Cuando tenemos blogs especializados y queremos que la portada sea personalizada y se adecue a nuestras necesidades, podemos optar por mostrar por ejemplo el último post de cada categoría por separado y podemos además darle a cada uno un aspecto diferente. Para ello necesitamos definir cuál será la categoría principal que mostraremos.  
  
Con éste sencillo código lo que hacemos es mostrar únicamente los post de ésta categoría en la portada, para ello se escribe el número de la categoría y adicionalmente podemos decidir cuántos post se verán. Éste número será independiente del número que coloquemos en nuestro Panel de Control de WordPress en el apartado de Lectura (**Options > Reading > Blog Pages**)  
  

**Código :**

```
<?php query_posts('cat=5&showposts=1'); ?>
```

  
  
Éste código se tiene que poner antes de todo el [Loop](http://codex.wordpress.org/es:The_Loop_in_Action) que genera [WordPress](https://www.cristalab.com/tips/tags/wordpress) y su aspecto estará definido por el aspecto general que exista para los post.  
  
Ahora que tenemos ésto podemos adicionalmente mostrar con otro estilo diferente el último post de las categorías que escojamos o necesitemos. Para ello primero mostramos la categoría elegida y el número de post con el siguiente código.  
  

**Código :**

```
<?php $my_query = new WP_Query('category_name=nombre&showposts=1'); ?>
<?php while ($my_query->have_posts()) : $my_query->the_post(); $do_not_duplicate = $post->ID; ?>
```

  
  
Luego hacemos que se muestre el título y se haga el link al post.  
  

**Código :**

```
<a href="<?php the_permalink() ?>" rel="bookmark" title="Permanent Link to <?php the_title(); ?>">
<?php the_title(); ?></a>
```

  
  
Después mostramos sólo una fracción del post con el _excerpt_ que genera [WordPress](https://www.cristalab.com/tips/tags/wordpress) y finalizamos todo el llamado.  
  

**Código :**

```
<?php the_excerpt(''); ?>
<?php endwhile; ?>
```

  
  
Lo que daría como resultado algo así.  
  

**Código :**

```
<?php $my_query = new WP_Query('category_name=nombre&showposts=1'); ?>
<?php while ($my_query->have_posts()) : $my_query->the_post(); $do_not_duplicate = $post->ID; ?>
<a href="<?php the_permalink() ?>" rel="bookmark" title="Permanent Link to <?php the_title(); ?>">
<?php the_title(); ?></a>
<?php the_excerpt(''); ?>
<?php endwhile; ?>
```

  
  
Ésta forma de llamar a los post por categoría puede ser muy útil porque nos permite darle el aspecto que queramos el cual será independiente de la forma que mostremos los post generales. Se podría generar gráficamente algo así.  
  

![](https://www.cristalab.com/images/tips/wordpress/categorias/1.jpg)

  
  
Para finalizar hay algo muy importante a tener en cuenta y es que si usamos ésta forma de llamar los post en el **index.php**, necesitaremos utilizar [plantillas](https://www.cristalab.com/tips/53960/plantillas-o-templates-en-wordpress) para los post sencillos, las páginas, las categorías, los tags y demás utilidades de WordPress.