---
title: "Cómo crear bases de datos MySQL desde el Cpanel"
author: NEO_JP
date: 2005-06-09
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 194287
originalUrl: https://www.cristalab.com/tutoriales/como-crear-bases-de-datos-mysql-desde-el-cpanel-c103l/
---

Antes, mantener una web no era una tarea muy sencilla, uno tenia que saber a la perfección HTML para poder crear y actualizar páginas. Ahora, el internet nos brinda sencillas y muy utiles herramientas para crear, actualizar y mantener sitios web, ya sean portales, weblogs (también conocidos como Blogs), sitios personales, entre otros.

Éstas herramientas son conocidas como Sistemas de [Administración de Contenido, o CMS](https://es.wikipedia.org/wiki/CMS). Muchos de estos CMS usan almacenan la información de las páginas dentro de [Bases de Datos](https://es.wikipedia.org/wiki/Base_de_datos), siendo la más popular [MySQL](http://dev.mysql.com/).

**NOTA**: Este tutorial es sobre cómo crear una Base de Datos MySQL desde el Cpanel, si quieres más información sobre Bases de Datos, puedes encontrarlo en el [Tutorial Básico de Bases de Datos](http://cristalab.com/tutoriales/75/tutorial_basico_de_bases_de_datos) escrito por hernan, y/o puedes encontrar más información en [Wikipedia](https://es.wikipedia.org/wiki/Base_de_datos).

### Paso 1, Entrando al Cpanel

Primero entramos al Cpanel de nuestro espacio, normalmente se suele escribir la carpeta cpanel/ después de nuestro dominio, por ejemplo [http://www.cristalab.com/cpanel/](https://www.cristalab.com/cpanel/) , y/o también se puede entrar de la siguiente forma [https://www.cristalab.com:2083/](https://www.cristalab.com:2083/) .

![](/images/tutos/cpanel/01.png)

### Paso 2, Bases de Datos MySQL

Ahora, debemos entrar a sección de Bases de Datos MySQL.  
Para esto, damos clic en el hipervínculo MySQL Databases.

![](/images/tutos/cpanel/02.png)

### Paso 3, Creamos una Base de Datos

En la sub-sección Databases, encontramos el campo de texto Db: , alli introducimos el nombre de nuestra futura base de datos, y damos clic en el boton Add Db.

![](/images/tutos/cpanel/03.png)

### Paso 4, Creamos un Usuario y una Contraseña

Es normal que las bases de datos tengan usuarios y contraseñas, normalmente se usa un solo usuario con todos los permisos como escribir, actualizar, borrar, etc. Pero hay proyectos grandes, donde se usan varias bases de datos, y varios usuarios tienen que escribir en ellas, normalmente se usan diferentes usuarios con permisos en el CMS, pero hay veces que uno puede hacerlo directamente desde usuarios en las bases de datos.

Para crearlos, debemos escribir el nombre del usuario, y la contraseña en los siguientes campos.

![](/images/tutos/cpanel/04.png)

### Paso 5, Vinculamos al usuario con la BD

Una ves creado el usuario es necesario vincularlo a la base de datos, incluso un solo usuario, puede ser vinculado a varias bases de datos.

Primer elegimos el usuario del campo User:, y la base de datos del campo Db: , seleccionamos ALL, y damos clic en Add User to Db.

![](/images/tutos/cpanel/05.png)

### Conclusión

Las bases de datos son sencillas de crear, hay distintas formas de hacerlo, pero es cuestión de comodidad y hábito diria yo, por ejemplo, se pueden crear desde el lenguaje SQL, también desde el popular [phpMyAdmin](https://www.phpmyadmin.net/home_page/index.php), y claro mediante el Cpanel. Existen varias formas, pero éstas aquí mencionadas son las más usadas.