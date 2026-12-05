---
title: "Mostrar todos los tags de tu blog en Wordpress"
author: Freddie
date: 2010-08-06
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 19020
originalUrl: https://www.cristalab.com/tutoriales/mostrar-todos-los-tags-de-tu-blog-en-wordpress-c89998l/
---

Wordpress tiene la función **[wp\_tag\_cloud](http://codex.wordpress.org/Function_Reference/wp_tag_cloud)**, que muestra una nube gigante de todos los tags agregados a los posts de tu blog. Muy útil, sobre todo para [SEO](https://www.cristalab.com/tags/seo/), pero tiene la desventaja que por defecto, sólo muestra 45 tags.  
  
La restricción está bien si la usarás en un sidebar (ugh) u otros lugares.  
  
En mi caso, creé una sección de [Temas de Tia Xime](http://tiaxime.com/temas/) que usa los tags para indicar de qué hablamos. Similar a los [tags de Cristalab](https://www.cristalab.com/tags/). En una sección principal de temas, no me servía tener 45, los necesitaba todos. [Wordpress](https://www.cristalab.com/tags/wordpress/) tiene la (_oscura_) capacidad de configurar la función para mostrarlo todo, así:  

**Código :**

```
<?php $settings = array(
          'smallest' => 12, 
          'largest' => 12,
          'unit' => 'px', 
          'number' => 0,  
          'format' => 'flat',
          'orderby' => 'name', 
          'order' => 'ASC',
          'exclude' => , 
          'include' => , 
          'link' => 'view', 
          'echo' => true ); 

wp_tag_cloud($settings);
?>
```

  
Este código, colocado en cualquier .php del [template](https://www.cristalab.com/tips/plantillas-o-templates-en-wordpress-c53960l/) de tu blog, publicará TODOS los tags de tu blog. Sean 20, 50 o 1000. Todos los parámetros son descartables y algunos son ignorados. El importante es **number => 0**. Ese parámetro determina cuantos tags salen. Si es cero, salen todos.  
  
**Para ver la diferencia**: En el [home de Tia Xime](http://tiaxime.com/), abajo, salen tags invocados normalmente. En la sección "[Temas](http://tiaxime.com/temas/)" salen todos los tags.  
  
_**Aclaración:** Cristalab NO usa Wordpress, es un CMS de la casa. Tia Xime sí que usa Wordpress._