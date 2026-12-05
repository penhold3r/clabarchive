---
title: "Tutorial de instalación de FlashBlog"
author: Freddie
date: 2004-11-23
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 76645
originalUrl: https://www.cristalab.com/tutoriales/tutorial-de-instalacion-de-flashblog-c74l/
---

![](/images/tutos/flashblog/1.jpg)

### Manual de Instalación FlashBlog

Una vez descargado el archivo ZIP, descomprímelo ;-) , dentro de la carpeta padre verás tres  
carpetas:

**Carpeta FLA**: En esta carpeta está incluido el archivo fuente Macromedia Flash, 'flasgblog.fla'.  
(Solo compatible con Flash MX 2004).

**Carpeta Flashblog**: En ella están todos los archivos que hay que subir con tu programa FTP al  
servidor.

**Carpeta DDBB**: En ella se encuentra el archivo flashblog.sql, que contiene toda la base de  
datos.

* * *

### Configuración de la base de datos MySQL

Accede a tu administrador de base de datos MySQL, por ejemplo, PhpMyAdmin y crea una  
nueva base de datos.

![](/images/tutos/flashblog/2.jpg)

Una vez creada accede a ' O Localización del archivo de texto:' y en el campo de búsqueda  
selecciona el archivo flashblog.sql de tu ordenador y haz clic en el botón 'Siga'.

![](/images/tutos/flashblog/3.jpg)

En ese momento ya tienes la base de datos de tu FlashBlog creada :-)

Ahora en los archivos descargados, en la carpeta 'flashblog' existe otra llamada 'Connections' y  
dentro de ella el archivo 'connFlashblog.php'.

Abre este archivo con el bloc de notas, cualquier editor de texto o editor Html y cambia los datos  
de 'nombre\_base\_datos', 'usuario' y 'password' por los tuyos.

![](/images/tutos/flashblog/4.jpg)

Guarda salvando los cambios y sube al servidor vía FTP todos los archivos de la carpeta  
'flasgblog' en el directorio que desees de tu Web.

### Cambiar permisos de escritura en la carpeta de imágenes.

Mediante tu programa de FTP (Cute FTP, Nico FTP, etc…) debes cambiar los atributos de la  
carpeta que contendrán los archivos que subas al servidor mediante el panel de control.

La carpeta se llama ‘tus\_imagenes’ (mira la imagen siguiente):

![](/images/tutos/flashblog/5.jpg)

Cambia los atributos de CHMOD a 777 y aceptas…. Ya está ¡¡¡¡¡¡

### Acceso al Panel de control de FlashBlog.org:

Para acceder al panel que gestiona todo los datos del FlashBlog, accede mediante tu navegador  
favorito al directorio 'admin'. O sea, http://www.mi\_sitio.com/flashblog/admin (por ejemplo),  
te pedirá un e-mail y password, introduce en el campo 'e-mail': **admin** y el campo 'password':  
**admin**.

![](/images/tutos/flashblog/6.jpg)

Acuérdate de cambiar estas contraseñas en el apartado **'GESTION DE MIEMBROS**' una vez  
hayas entrado.

**Que disfrutes ¡¡¡¡**

[Descargar Archivo](http://www.flashblog.org/)