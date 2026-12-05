---
title: "Limitar el número de post por página en Wordpress"
author: Werlisa
date: 2010-04-30
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 29773
originalUrl: https://www.cristalab.com/tutoriales/limitar-el-numero-de-post-por-pagina-en-wordpress-c87242l/
---

Este [tip](https://www.cristalab.com/tips/) es para [Wordpress](https://www.cristalab.com/tips/tags/wordpress). Con el siguiente código insertado en el archivo **functions.php de tu tema** puedes elegir el numero de post a visualizar en categorías y búsquedas.  
  
El siguiente código de ejemplo nos permite visualizar 5 post en el index, 7 en las categorías y 10 en los resultados de búsqueda:  
  

**Código :**

```
function limit_posts_per_archive_page() {
   if ( is_category() )
      $limit = 7;
   elseif ( is_search() )
      $limit = 10;
   else
      $limit = get_option('posts_per_page');

   set_query_var('posts_per_archive_page', $limit);
}
add_filter('pre_get_posts', 'limit_posts_per_archive_page');
```

  
  
Saludos!!