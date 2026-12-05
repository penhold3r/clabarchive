---
title: "Crear URLs amigables en PHP con Symfony2 y el componente Routing"
author: Duilio
date: 2012-03-12
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 30256
originalUrl: https://www.cristalab.com/tutoriales/crear-urls-amigables-en-php-con-symfony2-y-el-componente-routing-c104486l/
---

¿Tienes algún sitio web hecho sin ningún [framework](https://www.cristalab.com/tags/framework/) y quieres optimizar las URLs sin rehacer todo el sitio desde cero? Este [tutorial](https://www.cristalab.com/tutoriales/) puede ayudarte.  
  
Cuando usamos un framework obtenemos muchas herramientas de desarrollo que hacen nuestro sitio web más usable y poderoso, una de ellas es la posibilidad de manipular las **URLs para [SEO](https://www.cristalab.com/tags/seo/)**, es decir:  
  

  
*   De esto: _noticias.php?id=52_  
    
*   pasamos a algo como esto: _noticias/52/titulo-relevante-para-seo_  
    

  
  
Lo cual permite que el usuario sepa de qué se trata la noticia aún antes de abrir la URL y nos ayuda a obtener más visitas de [Google](https://www.cristalab.com/tags/google/). Pero si no usaste ningún framework, aún así puedes aprovecharte de las ventajas de los nuevos componentes de [Symfony2](http://symfony.com).  
  
La nueva versión de Symfony sigue siendo un poderoso framework listo para usar, sin embargo, sus [componentes](https://www.cristalab.com/tags/componentes/) también pueden ser usados independientemente del framework, y esto es lo que haremos acá.  
  
Usaremos el componente de [Routing](http://symfony.com/doc/current/components/routing.html) por sí solo. Para descargarlo vamos a usar [Composer](http://getcomposer.org/doc/00-intro.md) como nos recomienda la misma gente de Symfony.  
  

**Tip :**

Composer es una herramienta que permite manejar las dependencias de los proyectos en PHP, descargando e instalando las bibliotecas por ti, además provee de una clase para hacer el autoload de dichas bibliotecas, etc.

  
  

Este tutorial requiere cierto conocimiento de [PHP](https://www.cristalab.com/tags/php/) y ganas de aprender. y es sólo un punto de partida para aprender a usar los componentes de Symfony2, en concreto el componente de Routing.

  
  
Creamos un archivo composer.json en un directorio de nuestro proyecto:  
  

**Código :**

```
{
    "name": "framework",
    "version": "1.0.0",
    "require": {
        "symfony/routing": "2.1.*"
    }
}
```

  
  
Luego descargamos la biblioteca de composer usando la consola:  
  

**Código :**

```
curl -s http://getcomposer.org/installer | php
```

  
  
O también podemos [descargar el archivo de acá](http://getcomposer.org/composer.phar).  
  
Una vez hecho esto tipeamos esto en la consola para instalar nuestras dependencias:  
  

**Código :**

```
php composer.phar install
```

  
  
Ya con esto podremos ver cómo se ha creado un directorio "vendor" con el componente de Symfony que necesitamos.  
  

También se ha creado un directorio oculto .composer que contiene, entre otras cosas, nuestro autoload.php

  
  
Una vez hecho esto vamos a crear un archivo .htaccess para usar Mod Rewrite de [Apache](https://www.cristalab.com/tags/apache/) (es bastante común este módulo, de todas formas asegurense de que esté instalado en su servidor).  
  

**Código :**

```
<IfModule mod_rewrite.c>
    RewriteEngine on
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteRule ^(.*)$ routing.php?url=/$1 [QSA,L]
</IfModule>
```

  
  
Básicamente todo lo que no sean archivos válidos será reenviado a nuestro routing.php que se encargará del resto. Fíjense que junto con él se envía una variable GET "url".  
  
Acá tenemos routing.php:  
  

**Código :**

```
<?php

// Las clases de Symfony que vamos a usar:
use Symfony\Component\Routing\Matcher\UrlMatcher;
use Symfony\Component\Routing\RequestContext;
use Symfony\Component\Routing\RouteCollection;
use Symfony\Component\Routing\Route;

/**
 *  Edita esta variable para colocar la ruta y la extension de tus controladores
 *  "%s" sera reemplazado por el parametro _file de las rutas
 * Ejemplo:
 *   $filePattern = ./misarchivos/%s.php5
 *   _file = 'mipagina'
 *   Resultado: ./misarchivos/mipagina.php5
 */
$filePattern = './controllers/%s.php';

$parameters = array ();

try
{
   // Cargamos el autoloader que viene con Composer
   require_once __DIR__.'/vendor/.composer/autoload.php';

   //Creamos nuestra coleccion de rutas
   $routes = new RouteCollection();
   
   /**
    * Configuramos todas nuestras rutas:
    * El primer parametro es el ID de la ruta
    * El segundo es una clase Ruta donde configuraremos nuestra expresion regular
    * En el caso del ej: '/portafolio/{id}'
    * {id} se convertira en una variable GET al final del ejemplo
    * Y el tercer parametro corresponde a un array donde asignaremos parametros adicionales
    * En este caso es muy importante que cada ruta tenga su parametro _file
    * Que sera quien indicara al script que archivo cargar
    * Mas documentacion: http://symfony.com/doc/current/components/routing.html
    */
   $routes->add('portafolio', new Route('/portafolio/{id}', array('_file' => 'portafolio')));

   // Symfony stuff:
   $context = new RequestContext($_SERVER['REQUEST_URI']);

   $matcher = new UrlMatcher($routes, $context);
   
   // GET[url] es enviado por el htaccess
   // Esta linea es la que se encarga de comparar las rutas y devolvernos los parametros necesarios
   $parameters = $matcher->match($_GET['url']);

} catch (Symfony\Component\Routing\Exception\ResourceNotFoundException $exc)
{
   // En caso de no encontrar la ruta,se cargara un archivo 404
   $parameters['_file'] = '404';
} catch (Exception $exc)
{
   // En caso de ocurrir otro error cargaremos un archivo 501
   $parameters['_file'] = '501';
}

// Mezclamos los parametros de la ruta con parametros get
// Dado que cuando no se usan estos sistemas de rutas generalmente se trabaja con GET
$_GET = array_merge($_GET, $parameters);

// Armamos la ruta a nuestro archivo
$file = sprintf($filePattern, $parameters['_file']);

if ( ! file_exists($file))
{
   exit ('No existe el archivo: ' . $file);
}

// y finalmente cargamos el archivo
include_once $file;
```

  
  
Los "controladores" como quise llamarlos se guardan en una carpeta controllers/ (pueden dejarlos en la misma carpeta pública, de manera que las antiguas URLs sigan funcionando, lo ideal sería luego crear redirects 301 a las nuevas rutas.  
  
Tu archivo portafolio.php así como los demás archivos que ya tenías deberían seguir funcionando de la misma manera.  
  
Para probar yo sólo hice algo así en controllers/portafolio.php:  
  

**Código :**

```
<?php

echo $_GET['id'];
```

  
  
Recuerden agregar archivos para los errores 404 y 501.  
  
Por último, todo esto habría quedado mejor en una clase más que en programación estructurada. Symfony tiene clases que se encargan de manejar las rutas de manera poderosa con caché, YAML para la configuración y demás. Yo sólo quise proporcionar una manera rápida de acomodar las URLs de sus sitios antes que se decidan o tengan tiempo de reprogramarlos en un nuevo framework o lenguaje.  
  
¡Saludos a todos!