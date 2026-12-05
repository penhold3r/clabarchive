---
title: "Cómo instalar Wordpress, guía de instalación"
author: elav
date: 2006-01-21
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 462864
originalUrl: https://www.cristalab.com/tutoriales/como-instalar-wordpress-guia-de-instalacion-c149l/
---

Lo primero que necesitamos para instalar [Wordpress](http://wordpress.org/) es:

*   Debe tener soporte para base de datos.
*   Soporte para PHP.
*   Que tenga acceso FTP externo (los FTP basados en web son excesivamente engorrosos).

Con estas características y en español nos encontramos [Lycos](http://www.lycos.es) y [miarroba](http://www.miarroba.com)

Escoger el hosting es importante ya que:

*   Debe ser estable.
*   Rápido.
*   Gran ancho de banda.
*   Espacio.
*   La publicidad no debe ser demasiado intrusiva.

Una vez elegido el sitio debes de percatarte _sí tienes el soporte de la base de datos activa_, en mi arroba solamente hay que marcar 2 casillas, y en lycos, está escondido, y se activa pinchando _PHP4U_.

En cualquier caso _debes saber cual es el nombre de tu base de datos, el nombre del usuario, contraseña y el nombre del servidor de bases de datos_. Esto te lo puede facilitar el administrador o webmaster de tu host.

Si tienes acceso a el panel de control de [phpMyAdmin](https://www.phpmyadmin.net/) mucho mejor (esto te sirve para hacer tus pruebas locales), ya que tienes que crear una base de datos.

Otra cosa si no dispones de un cliente FTP puedes descargar este [Filezilla](http://filezilla.sourceforge.net) para Window o [Krusader](http://www.krusader.org) para Linux.

### Primeros pasos para la instalación de Wordpress:

*   Descomprimir los archivos de Wordpress.
*   Edición del archivo wp-config.php.
*   Configuración del cliente FTP y subida de los archivos descomprimidos de Wordpress al servidor.
*   Instalación de Wordpress.
*   Configuración del idioma.

### Editar del archivo wp-config.php:

Renombrar el archivo _up wp-config-sample.php a wp-config.php_**,** abrirlo y fijarse en esto:

define('DB\_NAME', ‘wordpress');  
define('DB\_USER', ‘username');  
define('DB\_USER', ‘password');  
define('DB\_HOST', ‘localhost');

**DB\_NAME** = nombre de la base de datos.  
**DB\_USER** = usuario que accede a la base de datos.  
**DB\_PASSWORD** = contraseña para acceder a la base de datos.  
**DB\_HOST** = donde está la base de datos (suele ser localhost).

Estos datos se facilitan a la hora de registrarse en cualquier servidor. Por ejemplo, el archivo de configuración de Wordpress quedaría así en lycos:

define('DB\_NAME', ‘NombreDeMiBlog\_es\_db');  
define('DB\_USER', ‘NombreDeMiBlog');  
define('DB\_PASSWORD', ‘');  
define('DB\_HOST', ‘localhost');

En Lycos no hay contraseña para acceder a la base de datos, así que se deja en blanco en _DB\_PASSWORD_, y _NombreDeMiBlog_ es el nombre que se ha elegido para el blog.

Por ejemplo:

Supongamos que tu blog se llama TutorialBlog, tu nombre de usuario es admin., tu password (ese sólo lo conoces tú) y el nombre de tu host MyHost, quedaría algo como esto:

define('DB\_NAME', ‘TutorialBlog');  
define('DB\_USER', ‘admin');  
define('DB\_USER', ‘tu password');  
define('DB\_HOST', ‘MyHost');

### Configuración del cliente FTP y subida de los archivos descomprimidos de Wordpress al servidor:

*   Se necesitan 3 cosas_: nombre del servidor de ftp, login y contraseña._
*   Cuando te registraste en el servidor te dieron estos datos, te enviaron un email con ellos o si no están fácilemente accesibles en alguna pestaña.
*   En lycos sería:
    *   servidor **= [ftp.usuarios.lycos.es.](http://ftp.usuarios.lycos.es,)**
    *   login **=** NombreDeMiBlog.
    *   password **=** contraseña\_que\_pusiste**.**
*   El cliente FTP deberá estar en modo _pasivo (_hay sitios que no hace falta, pero en Lycos es necesario para que funcione_)._
*   No queda más que copiar los archivos de Worpress de tu ordenador al servidor utilizando el cliente FTP, en una ventana saldrá el servidor, y no hay más que ir arrastrando archivos desde tu ordenador al servidor.

### Instalación de Wordpress en el servidor:

*   Localiza el archivo _install.php_**,** debería estar dentro del directorio en _wp-admin_.
*   Para realizar la instalación hay que ejecutar install.php, para ello hay que escribir la dirección completa en el navegador así: [http://usuarios.lycos.es/NombreDeMiBlog/wp-admin/install.php](http://usuarios.lycos.es/NombreDeMiBlog/wp-admin/install.php).
*   Si todo va bien, sale esto:

![Primer Paso WordPress](/images/tutos/instalacionwordpress/WP1.jpg)

Haces clic donde dice _Primer Paso_ y te sale esto:

![Registro WordPress](/images/tutos/instalacionwordpress/WP2.jpg)

Aquí llenas los datos que te piden y haces clic en _Continuar al segundo paso_ y sale esto:

![Segundo Paso WordPress](/images/tutos/instalacionwordpress/WP3.jpg)

Aquí te crea las tablas de la base de datos y se genera un password (admin) y una contraseña para tu blog _¡NO LA PIERDAS!_ y lo primero que debes hacer es cambiarla por una que te sea fácil recordar (para ello teclea el nombre de tu sitio en el navegador [http://usuarios.lycos.es/NombreDeMiBlog/,](http://usuarios.lycos.es/NombreDeMiBlog/,) te identificas como admin con la contraseña que acabas de apuntar, y buscas la pestaña que pone perfil, ahí está la opción de cambiar contraseña).  
Por último haces clic en _wp-login.php_ y sale esto:

![Login WordPress](/images/tutos/instalacionwordpress/WP4.jpg)

No olvides borrar el fichero _install.php_**,** por cuestiones de seguridad.

### Configuración del idioma:

*   Lo primero es descomprimir el archivo que hemos bajado antes, por ejemplo, el es\_ES.zip para obtener el es\_ES.mo_._
*   Después se crea un directorio /languages dentro del directorio /wp-includes/ de la instalación de WordPress.
*   Se sube el archivo es\_ES.mo a ese directorio recién creado.
*   Y finalmente en la línea 19 del archivo _wp-config.php_, hay que cambiar:

define (’WPLANG’, ‘’);

por:

define (’WPLANG’, ‘es\_ES’);

Por último borra el archivo _install.php_ y cambia los permisos del _wp-config.php_ al mínimo (dependiendo del servidor necesitará más o menos permisos activados), por ejemplo prueba poniendo 600 (sólo el propietario tiene permiso de lectura y escritura) con el cliente [FTP.](http://FTP.)

Si tienes problemas con la ñ y las tildes prueba a cambiar la codificación de **UTF-8** a **ISO-8859-1**. Para ello te identificas como admin y buscas la pestaña Opciones -> Lectura.