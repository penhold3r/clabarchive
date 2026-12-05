---
title: "Links automáticos en post de Wordpress"
author: Werlisa
date: 2011-09-27
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 9756
originalUrl: https://www.cristalab.com/tutoriales/links-automaticos-en-post-de-wordpress-c100958l/
---

El título lo dice todo, inserta esta función en el archivo **functions.php** de tu theme de [Wordpress](https://www.cristalab.com/tags/wordpress/) y cada vez que escribas una **palabra clave** en alguno de tus posts, el link aparecerá automáticamente.  
  
El único problema con esta función de [PHP](https://www.cristalab.com/tags/php/) es que no acepta más de 2 palabras, si insertas más de 2, tu sitio puede volverse muy inestable.  
  

**Código :**

```
function replace_text_wps($text){
    $replace = array(
        // 'WORD TO REPLACE' => 'REPLACE WORD WITH THIS'
        'palabra_clave' => '<a href="URL_AFILIADO">palabra_clave</a>',
        'palabra_clave' => '<a href="URL_AFILIADO">palabra_clave</a>'
    );
    $text = str_replace(array_keys($replace), $replace, $text);
    return $text;
}

add_filter('the_content', 'replace_text_wps');
add_filter('the_excerpt', 'replace_text_wps');
```

  
  
Saludos