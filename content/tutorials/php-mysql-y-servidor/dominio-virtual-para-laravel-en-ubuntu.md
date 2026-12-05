---
title: "Dominio virtual para Laravel en Ubuntu"
author: unknown
date: 2014-01-14
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 20956
originalUrl: https://www.cristalab.com/tutoriales/dominio-virtual-para-laravel-en-ubuntu-c112358l/
---

Vamos a ver cómo hacer un [dominio virtual para Laravel](https://www.cristalab.com/tags/laravel/), aunque en realidad no está restringido al uso del mismo, pero le puse ese titulo ya que me he encontrado con algunas personas que se topan con este problema cuando quieren poner en producción un sitio hecho con Laravel.  
  
Ok, manos a la obra.  
  
Lo primero que vamos a hacer es abrir nuestra terminal y nos dirigiremos a la siguiente ruta:  
  

**Código :**

```
cd /etc/apache2/sites-available/
```

  
  
Nos encontraremos con un archivo default con el nombre **000-default.conf**  
  
Para tener un mayor orden vamos a copiar el dicho archivo y le pondremos un nombre que haga referencia al dominio que van a crear, por ejemplo “**miproyecto.conf**”, para eso ejecutamos el siguiente código:  

**Código :**

```
sudo cp 000-default.conf miproyecto.conf
```

  
  
Ahora vamos a editar el archivo, ejecutando el siguiente comando:  

**Código :**

```
sudo gedit miproyecto.conf
```

  
  
Nuestro archivo tendrá un contenido similar al siguiente:  

**Código :**

```
<VirtualHost *:80>
    # The ServerName directive sets the request scheme, hostname and port that
    # the server uses to identify itself. This is used when creating
    # redirection URLs. In the context of virtual hosts, the ServerName
    # specifies what hostname must appear in the request's Host: header to
    # match this virtual host. For the default virtual host (this file) this
    # value is not decisive as it is used as a last resort host regardless.
    # However, you must set it for any further virtual host explicitly.
    #ServerName www.example.com

    ServerAdmin webmaster@localhost
    DocumentRoot /var/www

    # Available loglevels: trace8, ..., trace1, debug, info, notice, warn,
    # error, crit, alert, emerg.
    # It is also possible to configure the loglevel for particular
    # modules, e.g.
    #LogLevel info ssl:warn

    ErrorLog ${APACHE_LOG_DIR}/error.log
    CustomLog ${APACHE_LOG_DIR}/access.log combined

    # For most configuration files from conf-available/, which are
    # enabled or disabled at a global level, it is possible to
    # include a line for only one particular virtual host. For example the
    # following line enables the CGI configuration for this host only
    # after it has been globally disabled with "a2disconf".
    #Include conf-available/serve-cgi-bin.conf
</VirtualHost>
# vim: syntax=apache ts=4 sw=4 sts=4 sr noet
```

  
  
Las líneas que inician con el símbolo de gato (# sharp) son comentarios, vamos a modificar este archivo de tal forma que quede así:  

**Código :**

```
<VirtualHost *:80>
    #Aquí ponemos el nombre de nuestro dominio, en nuestro caso será miproyecto.dev
    ServerName miproyecto.dev

    ServerAdmin webmaster@localhost

    #Aquí colocamos la ruta a la que apunta nuestro dominio.
    #Si estamos usando Laravel, nosotros queremos que apunte a la carpeta /public
    DocumentRoot /var/www/miproyecto/public/


    ErrorLog ${APACHE_LOG_DIR}/error.log
    CustomLog ${APACHE_LOG_DIR}/access.log combined

</VirtualHost>
# vim: syntax=apache ts=4 sw=4 sts=4 sr noet
```

  
  
He comentado las líneas más importantes.  
  
Ahora para que Apache reconozca el documento con la configuración hay que usar el siguiente comando:  

**Código :**

```
sudo a2ensite miproyecto.conf
```

  
  
Bueno ahora solo nos falta activar el host, para eso vamos a editar el archivo /etc/hosts para eso ejecutamos el siguiente comando:  

**Código :**

```
sudo gedit /etc/hosts
```

  
  
Agregamos al final del documento la siguiente línea:  

**Código :**

```
127.0.0.1    miproyecto.dev
```

  
  
y guardamos los cambios.  
  
Ahora ejecutamos el siguiente comando para reiniciar el servicio de apache.  

**Código :**

```
sudo service apache2 restart
```

  
  
Ahora ya podemos abrir cualquier navegador y colocar nuestro dominio y deberá mostrarnos la clásica bienvenida de Laravel.  
  

![](http://l4c.me/uploads/laravel-arrived-1377731715_full550.png)