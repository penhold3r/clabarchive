---
title: "Cómo aumentar la velocidad de carga de tu blog en WordPress"
author: "[Ray]"
date: 2009-03-30
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 24313
originalUrl: https://www.cristalab.com/tutoriales/como-aumentar-la-velocidad-de-carga-de-tu-blog-en-wordpress-c70880l/
---

Una de las desventajas de usar [WordPress](http://wordpress.org/) para gestionar nuestro sitio web o [blog](https://www.cristalab.com/tips/tags/wordpress) es el hecho de que la velocidad de carga se afecta severamente debido a la solicitud de varios parámetros vía [PHP](https://www.cristalab.com/tips/tags/php) al servidor para mostrarlos en el navegador.  
  
Estas "etiquetas" deben de pedirle información a tu página para poder definirla como lo que es, lo cual lleva tiempo y banda ancha.  
  
Una de las técnicas que yo recomiendo para aumentar la velocidad de carga del blog es remover estas "etiquetas" y reemplazarlas por texto plano.  
  
No todos los parámetros pueden ser removidos debido a que algunos varían dependiendo de la sección que se visita.  
  
Es por eso que aquí les traigo un nuevo [tip](https://www.cristalab.com/tips/) sobre WordPress para que puedan eliminar ciertas etiquetas en el archivo _header.php_ de su tema.  
  

## <?php bloginfo('html\_type'); ?>

  
Esta etiqueta es la que solicita el tipo de contenido del documento, algo demasiado inútil, porque siempre será _text/html_ y la etiqueta esta en el archivo _header.php_ en la línea:  

**Código :**

```
<meta http-equiv="Content-Type" content="<?php bloginfo('html_type'); ?>"; charset="<?php bloginfo('charset'); ?>" />
```

  
Asi que al reemplazarla tendríamos esta línea:  

**Código :**

```
<meta http-equiv="Content-Type" content="text/html"; charset="UTF-8" />
```

  

## <?php wp\_title('&laquo;', true, 'right'); ?> <?php bloginfo('name'); ?>

  
Aqui podemos ver que la línea esta compuesta de 2 etiquetas.  
Es la línea encargada de pedir el título para el blog (lo que va en las etiquetas HTML <title> y </title>) y aunque algunas cosas cambian, no esta de más remplazar la parte que solicita el nombre del sitio: _<?php bloginfo('name'); ?>_  
Esta etiqueta esta en el archivo _header.php_ en la línea:  

**Código :**

```
<title><?php wp_title('&laquo;', true, 'right'); ?> <?php bloginfo('name'); ?></title>
```

  
Y lo único que debemos de hacer es cambiar la etiqueta por el nombre de tu blog, en mi caso \[Ray\] Page, y tendremos una línea así:  

**Código :**

```
<title><?php wp_title('&laquo;', true, 'right'); ?> [Ray] Page</title>
```

  
Si te preguntas de que se encarga la otra etiqueta, te explico:  
Solo es la que se activa si estas viendo un artículo, ejemplo: _Artículo 1« \[Ray\] Page_  
Pero la otra solo es la del título del sitio.  
  

## <?php bloginfo('charset'); ?>

  
Esta etiqueta es la que pide la codificación o juego de caractéres del documento HTML ó XHTML, que normalmente solemos usar el UTF-8  
Esta también esta en el archivo _header.php_  
En la línea:  

**Código :**

```
<meta http-equiv="Content-Type" content="<?php bloginfo('html_type'); ?>"; charset="<?php bloginfo('charset'); ?>" />
```

  
Asi que la reemplazamos para tener esto:  

**Código :**

```
<meta http-equiv="Content-Type" content="<?php bloginfo('html_type'); ?>"; charset="UTF-8" />
```

  

## <?php bloginfo('stylesheet\_url'); ?>

  
Esta etiqueta esta en el archivo header.php y esta en la línea que define la CSS del blog:  

**Código :**

```
<link rel="stylesheet" href="<?php bloginfo('stylesheet_url'); ?>" type="text/css" media="screen" />
```

  
Y simplemente la remplazamos por la URL de nuestra CSS, que en mi caso sería:  
  
_http://www.ray-page.site40.net/wp-content/theme/default/style.css_  
  
Asi que remplazo la línea por esta:  

**Código :**

```
<link rel="stylesheet" href="http://www.ray-page.site40.net/wp-content/theme/default/style.css" type="text/css" media="screen" />
```

  

## <?php printf(\_\_('%s RSS Feed', '_kubrick_'), get\_bloginfo('name')); ?>

  
Esta etiqueta que se encuentra en el archivo header.php sirve para darle el nombre al canal RSS de tu blog.  
  
Esta en la línea:  

**Código :**

```
<link rel="alternate" type="application/rss+xml" title="<?php printf(__('%s RSS Feed', 'kubrick'), get_bloginfo('name')); ?>" href="<?php bloginfo('rss2_url'); ?>" />
```

  
Asi que la reemplazamos por esta:  

**Código :**

```
<link rel="alternate" type="application/rss+xml" title="Canal RSS de [Ray] Page" href="<?php bloginfo('rss2_url'); ?>" />
```

  
Obviamente cambiamos "\[Ray\] Page" por el nombre de nuestro sitio.  
  

## <?php bloginfo('rss2\_url'); ?>

  
Esta etiqueta se encuentra en misma línea anterior, en el archivo header.php, y se encarga de detectar la URL del canal RSS de tu blog, el cual lo remplazaremos por una URL de este tipo:  
  
_http://tusitio.com/?feed=rss2_  
  
Con lo que tendremos una línea así:  

**Código :**

```
<link rel="alternate" type="application/rss+xml" title="Canal RSS de [Ray] Page" href="http://www.ray-page.site40.net/?feed=rss2" />
```

  

## <?php printf(\_\_('%s Atom Feed', '_kubrick_'), get\_bloginfo('name')); ?>

  
Es lo mismo que con la línea del canal anterior, solo que esta es del canal Atom, solo cambiamos la etiqueta para tener esta línea:  

**Código :**

```
<link rel="alternate" type="application/rss+xml" title="Canal Atom de [Ray] Page" href="<?php bloginfo('atom_url'); ?>" />
```

  

## <?php bloginfo ('atom\_url'); ?>

  
Esta etiqueta solo sirve para detectar la URL del canal Atom de tu blog, esta en el archivo header.php y solo se remplaza por la URL del canal Atom, asi que tendríamos esta línea:  

**Código :**

```
<link rel="alternate" type="application/rss+xml" title="Canal Atom de [Ray] Page" href="http://www.ray-page.site40.net/?feed=atom" />
```

  

## <?php bloginfo('pingback\_url'); ?>

  
En esta etiqueta que se encuentra en el archivo header.php en la línea:  

**Código :**

```
<link rel="pingback" href="<?php bloginfo('pingback_url'); ?>" />
```

  
Se encarga de detectar la URL para pingback, y solo hay que remplazar la línea por la respectiva URL de nuestro blog para hacer pingback, que suele ser algo así:  
  
_http://www.tusitio.com/xmlrpc.php_  
  
De tal forma que tengamos esta línea:  

**Código :**

```
<link rel="pingback" href="http://www.ray-page.site40.net/xmlrpc.php" />
```

  
Les recomiendo también que editen el archivo _footer.php_ de forma manual, para eliminar tanto código que contiene y solo dejar HTML que cargue _de corrido  
_  
Espero que el tip les sirva ![:wink:](/foros/images/smiles/icon_wink.gif)