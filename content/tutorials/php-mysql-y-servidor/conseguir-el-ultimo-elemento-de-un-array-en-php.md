---
title: "Conseguir el último elemento de un Array en PHP"
author: NEO_JP
date: 2010-04-05
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 40432
originalUrl: https://www.cristalab.com/tutoriales/conseguir-el-ultimo-elemento-de-un-array-en-php-c86340l/
---

La forma mas sencilla de **obtener el último elemento de un Array en [PHP](https://www.cristalab.com/tags/php/)** es usando la función [end()](http://php.net/manual/es/function.end.php). Muy pocos la conocen.  
  

**Código :**

```
$numeros = array( 'uno', 'dos', 'tres', 'cuatro', 'cinco' );
$ultimo = end( $numeros ); // cinco

$vacio = array();
$ultimo = end( $vacio ); // FALSE
```

  
  
Así de fácil. Saludos.