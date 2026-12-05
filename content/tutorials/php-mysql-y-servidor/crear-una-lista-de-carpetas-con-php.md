---
title: "Crear una lista de carpetas con PHP"
author: RattaMono
date: 2006-12-15
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 80086
originalUrl: https://www.cristalab.com/tutoriales/crear-una-lista-de-carpetas-con-php-c32436l/
---

Tienes una carpeta llena de fotos... quieres poner un enlace a todas. Una opción seria dejar el index predeterminado que hace apache (O el server que uses) de tu carpeta. Esa opción es horrible, porque no te da control, pero es sencilla porque no tienes que cambiar nada a mano. Con PHP, en cambio, tienes la posibilidad de ver todos los archivos de una carpeta y listarlos. Esa opción es la que les voy a mostrar ahora.  
  
PHP tiene la capacidad de crear un array con todos los archivos de una carpeta en nuestro servidor. En este script analizaremos el contenido de una carpeta y crearemos una tabla con la lista de los archivos que la componen.  
  

**Código :**

```
<?php
echo "<h3>Index</h3>\n";
echo "<table>\n";
$directorio = opendir(".");
while ($archivo = readdir($directorio))
   {
   $nombreArch = ucwords($archivo);
   $nombreArch = str_replace("..", "Atras", $nombreArch);
   echo "<tr>\n<td>\n<a href='$archivo'>\n";
   echo "<img src='./imagenes/carpeta.png' alt='Ver $nombreArch'";
   echo " border=0>\n";
   echo "<b>&nbsp;$nombreArch</b></a></td>\n";
   echo "\n</tr>\n";
   }
closedir($directorio); 
echo "</table>\n";
?>
```

  
  
Explico brevemente:  
  
**$directorio = opendir(".");** Abrimos el directorio raíz  
**while ($archivo = readdir($directorio))** La var archivo es igual a lo leido en el direcorio  
**echo "<tr>\\n<td>\\n<a href='$archivo'>\\n";** Link al archivo  
  
Lógicamente después le agregas estilos para que quede mas presentable ![;)](/foros/images/smiles/icon_wink.gif)