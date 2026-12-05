---
title: "Uso de empty en PHP"
author: unknown
date: 2009-05-20
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 44225
originalUrl: https://www.cristalab.com/tutoriales/uso-de-empty-en-php-c73258l/
---

**_Empty_** es una construcción de lenguaje (como isset) y por eso su respuesta es más rápida que otras implementaciones similares.  

**Código :**

```
<?php

$arreglo = array();

if (!empty($arreglo))
{
 // si no está vacío
}

if (count($array)>0)
{
 // si no está vacío
}

?>
```

  
  
El primer _**if**_ se ejecutará siempre más rápido que el segundo.  
  
  
**Más información:** [empty](http://www.php.net/empty).