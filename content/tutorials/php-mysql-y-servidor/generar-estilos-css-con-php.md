---
title: "Generar estilos CSS con PHP"
author: elfleat
date: 2008-04-26
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 63354
originalUrl: https://www.cristalab.com/tutoriales/generar-estilos-css-con-php-c55466l/
---

A veces queremos crear variaciones en nuestra hoja de estilos... Hacer cada página de un color diferente cuando queremos hacer algo original, ya no basta. Una solución práctica para hacer que cambien este tipo de detalles es generar un archivo [CSS](https://www.cristalab.com/tips/tags/css) con [PHP](https://www.cristalab.com/tips/tags/php), así no tenemos que ensuciar nuestro html.  
  
Podemos utilizar una hoja de estilos únicamente para estos datos que queramos cambiar. El truco está en crear el archivo en PHP y definimos el header, por ejemplo:  
  
**estilo.php:**  

**Código :**

```
<?php

$colors = 3; 
$random = rand(1,$color_txt);
$color_txt = array();
$color_txt[1] = "blue";
$color_txt[2] = "red";
$color_txt[3] = "black";
header('Content-Type: text/css');
echo 'body{margin:0;background:'.$color_txt[array_rand ( $color_txt)].';}';

?>
```

  
  
En el html solo linkamos en el header:  
  

**Código :**

```
<? echo '<link href="estilo.php" rel="stylesheet" type="text/css">'; ?>
```

  
  
También podríamos enviar variables por POST en el link del html y funcionaria perfecto. El truco está en la línea:  

**Código :**

```
header('Content-Type: text/css');
```

  
  
Espero que les sea útil ![^^](/foros/images/smiles/icon_miau.gif)