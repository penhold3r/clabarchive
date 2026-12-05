---
title: "Cambiar limite de posts en El Loop en templates de Wordpress"
author: Freddie
date: 2010-08-06
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 29271
originalUrl: https://www.cristalab.com/tutoriales/cambiar-limite-de-posts-en-el-loop-en-templates-de-wordpress-c89999l/
---

Todos los blogs muestran un número limitado de posts en su portada. En [Wordpress](https://www.cristalab.com/tags/wordpress/), esto se configura en el panel de admin y funciona automáticamente en los templates usando [El Loop](https://www.cristalab.com/tips/crear-una-plantilla-wordpress-2-el-loop-c84495l/).  
  
Pero esta configuración funciona en todas las secciones del blog. Por lo que si quieres mostrar 20 posts dentro de una sección, pero está configurado para mostrar 10 en portada, tendrás que cambiar El Loop en esa sección.  
  
Como en el tip de [mostrar todos los tags en WP](https://www.cristalab.com/tips/mostrar-todos-los-tags-de-tu-blog-en-wordpress-c89998l/), mi caso es con **Tia Xime**. En TiaXime tenemos dos secciones: [Relatos](http://tiaxime.com/relatos/) y [Consejos](http://tiaxime.com/consejos/). En cada vista de sección quería mostrar la lista entera de posts, sin restricciones.  
  

## Código normal de El Loop

  
En su versión más básica, la que encontrarás en la mayoría de templates de Wordpress:

**Código :**

```
<?php if (have_posts()) : ?>
   <?php while (have_posts()) : the_post(); ?>
   <!-- Código de cada post en la lista -->
   <?php endwhile; ?>
<?php endif; ?>
```

  
  

## Código modificado de El Loop para posts ilimitados

**Código :**

```
<?php
$args=array(
   'showposts' => -1,
);
$my_query = new WP_Query($args); 

if( $my_query->have_posts() ) : ?>
   <?php while ($my_query->have_posts()) : $my_query->the_post(); ?>
   <!-- Código de cada post en la lista -->
   <?php endwhile; ?>
<?php endif; ?>
```

  
  
Con este último código, vemos todos los posts sin limites. Lo que hicimos fue crear un "query" personalizado, una consulta especial donde podemos cambiar los parámetros que usa Wordpress para traer los datos al template.  
  
Lo importante es la variable **'showposts' => -1**. Ese -1, que significa ilimitado. Puedes cambiarla por la cantidad de posts que quieras mostrar.  
  
Otra variable en $args que te puede interesar es **'category\_\_in'**, que te permite sólo cargar posts de una categoría especifica.