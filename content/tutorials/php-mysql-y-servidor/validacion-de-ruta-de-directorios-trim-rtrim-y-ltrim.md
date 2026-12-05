---
title: "Validación de ruta de directorios (trim, rtrim y ltrim)"
author: unknown
date: 2009-05-20
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 43339
originalUrl: https://www.cristalab.com/tutoriales/validacion-de-ruta-de-directorios-trim-rtrim-y-ltrim-c73254l/
---

Las funciones _**trim**_, _**rtrim**_ y _**ltrim**_ se usan para quitar de una cadena el carácter que reciben de segundo parámetro.  
  

*   **trim**: quita el carácter a ambos lados de la cadena.
*   **rtrim**: quita el caracter del lado derecho de la cadena
*   **ltrim**: quita el carácter del lado izquierdo.

  
  
Para todas las funciones el carácter por defecto es el espacio en blanco -y es como todos los conocen y usan-, pero puedes personalizarlo.  
  
**Demostración:**  

**Código :**

```
<?php
// obligar que la ruta tenga / al final de la cadena
$ruta = "un_directorio/directorio_hijo/";
echo trim($ruta, "/") . "/";
$ruta = "un_directorio/directorio_hijo";
echo trim($ruta, "/") . "/";
?>
```

  
  
**Salida:**  

**Código :**

```
un_directorio/directorio_hijo/
un_directorio/directorio_hijo/
```

  
  
Puedes presumir ante tu maestro de [php](https://www.cristalab.com/tags/php/), pues muy probablemente no sabía esto.  
  
**Más información:** [trim](http://www.php.net/trim), [rtrim](http://www.php.net/rtrim) y [ltrim](http://www.php.net/ltrim).