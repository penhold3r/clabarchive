---
title: "Manejar strings de tamaño variable en PHP con str_pad"
author: Hernán
date: 2010-07-08
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 14561
originalUrl: https://www.cristalab.com/tutoriales/manejar-strings-de-tamano-variable-en-php-con-str-pad-c89193l/
---

Hace un tiempo me vi en el problema de crear con PHP uno de esos archivos de reporte, en texto, que tienen "n cantidad de caracteres" para cada registro. Ya saben, esos del estilo:  
  
_xxxxxx|yyyyy|mmmmm_  
  
Ese tipo de reportes o archivos son muy usados por esquemas bancarios, sistemas de reportes, etc. Lo molesto es tener un string de 3 caracteres y que deba ocupar 15, los caracteres en blanco deben ser \*. Algo que resulte en:  
  
_\*\*\*\*\*\*\*\*\*\*\*\*xxx_  
  
Eso es molesto de hacer, por suerte encontré una función de PHP, muy útil y simple que ya lo hace:  
  

**Código :**

```
$str = "xxx";
$char = "*";
echo str_pad($str, 15,$char);
// Produce:   xxx************
```

  
  
Casi con eso, pero además nos permite controlar el reemplazo, en este caso hacia el otro lado:  
  

**Código :**

```
$str = "xxx";
$char = "*";
echo str_pad($str, 15,$char,STR_PAD_LEFT);
// Produce:   ************xxx
```

  
  
Tenemos entonces la función:  
  

**Código :**

```
str_pad(cadena_texto,cantidad_caracteres,default_blank,default_right)
```

  
  
Finalmente debemos saber que podemos alinear a la izquierda (STR\_PAD\_LEFT) o ambos lados (STR\_PAD\_BOTH).  
  
¡Espero les sea de utilidad!