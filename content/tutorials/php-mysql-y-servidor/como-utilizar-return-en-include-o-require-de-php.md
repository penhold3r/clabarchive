---
title: "Cómo utilizar return en include o require de PHP"
author: unknown
date: 2009-05-20
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 15465
originalUrl: https://www.cristalab.com/tutoriales/como-utilizar-return-en-include-o-require-de-php-c73252l/
---

Las funciones [include](http://www.php.net/include), [include\_once](http://www.php.net/include_once), [require](http://www.php.net/require) y [require\_once](http://www.php.net/require_once) de [php](https://www.cristalab.com/tags/php/) por defecto retornan un valor si la operación fue exitosa o no, pero siempre y cuando esta no se encuentre dentro un _return_.  

## Demostración

**1.- configuracion.php**

**Código :**

```
<?php
   $conf["DB_NAME"] = "base_de_datos";
   $conf["DB_HOST"] = "localhost";
   $conf["DB_PASSWORD"] = "password";
   $conf["DB_USERNAME"] = "username";

   return $conf;
?>
```

**2.- archivo.php**

**Código :**

```
<?php
   $confDB = include_once($conf);

   print_r($confDB);
?>
```

Lo que devolverá como salida:

**Código :**

```
Array
(
    [DB_NAME] => base_de_datos
    [DB_HOST] => localhost
    [DB_PASSWORD] => password
    [DB_USERNAME] => username
)
```

Muchos programadores "_avanzados_" de [**php**](https://www.cristalab.com/tags/php/) ignoran esto, es ahora cuando puedes presumir ante ese programador que te hace sentir inferior y poca cosa porque dizque sabe más [PHP](https://www.cristalab.com/tags/php/) que tú, que él no sabía esto y que apesta.  
  
**Información Adicional:** [include](http://www.php.net/include) y [include\_once](http://www.php.net/include_once), [require](http://www.php.net/require) y [require\_once](http://www.php.net/require_once).