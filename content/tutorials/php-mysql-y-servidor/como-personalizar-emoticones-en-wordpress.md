---
title: "Cómo personalizar emoticones en Wordpress"
author: XKlibur
date: 2006-12-10
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 34952
originalUrl: https://www.cristalab.com/tutoriales/como-personalizar-emoticones-en-wordpress-c32158l/
---

Personalizar los emoticones en wordpress es una tarea muy sencilla, claro está, una vez que se conoce la ubicación de los archivos a modificar ![U\_U](/foros/images/smiles/icon_nah.gif).  
  
En la carpeta wp-includes se encuentra a su vez una carpeta llamada images que contiene todos los emoticones, usados por omisión en wordpress, agrupados en la carpeta smiles.  

![](https://www.cristalab.com/images/tips/emowp/carpetas.jpg)

  
Todo lo que debemos hacer es sustituir o agregar los emoticones que queramos en esta última carpeta y, posteriormente, modificar en el archivo ![](https://www.cristalab.com/images/tips/emowp/vars_php.jpg), a partir de la **línea 47**, el nombre del antiguo emoticon por el del nuevo, relacionándolo con una palabra o expresión.  
  
Por ejemplo, si deseamos incluir un emoticon de una estampilla con expresión feliz ![](https://www.cristalab.com/images/tips/emowp/icon_happy.gif), identificado con el nombre de **icon\_happy.gif**, subimos dicha imagen a la carpeta **smiles** y modificamos la línea 47 del archivo vars.php (por referenciar la expresión más acorde para el emoticon que deseamos cambiar) que muestra lo siguiente:  

![](https://www.cristalab.com/images/tips/emowp/icon_smile.jpg)

  
por esta línea que contiene el nombre del nuevo emoticon  

![](https://www.cristalab.com/images/tips/emowp/icon_happy.jpg)

  
Si deseamos asociar nuestro emoticon a una palabra, en lugar de expresiones construidas con caracteres ortográficos, escribimos dicha palabra entre dos puntos para evitar que siempre que se use aparezca el emoticon aún cuando se quiera emplear la palabra en lugar de éste. Por ejemplo, para incluir un emoticon de estampilla ninja ![](https://www.cristalab.com/images/tips/emowp/icon_ninja.gif) puedo utilizar la palabra **ninja** en lugar de un símbolo.  

![](https://www.cristalab.com/images/tips/emowp/ninja.jpg)

  
Así, cuando escribamos ![](https://www.cristalab.com/images/tips/emowp/smile.jpg) o ![](https://www.cristalab.com/images/tips/emowp/ninja_puntos.jpg), en nuestro blog, aparecerá, en lugar de la expresión o la palabra, el emoticon referenciado.  
  
Si utilizamos palabras inexistentes para referenciar los emoticones, como por ejemplo **eninja**, no es necesario utilizar los dos puntos.  
  
Como pueden apreciar es un proceso muy sencillo y rápido ![^^](/foros/images/smiles/icon_miau.gif)